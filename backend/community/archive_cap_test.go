package community

import (
	"bytes"
	"context"
	"encoding/base64"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"simultrans/core"
	"strings"
	"testing"
	"time"

	"github.com/gorilla/websocket"
)

// chunkPCM returns a chunk of the given size filled with a byte unique to idx,
// so archived and live payloads can be compared exactly.
func chunkPCM(idx, size int) []byte {
	return bytes.Repeat([]byte{byte(idx + 1)}, size)
}

// burstProvider emits output audio chunks of the given sizes after the first
// input chunk, and emits audio_done once it receives a second input chunk.
type burstProvider struct{ sizes []int }

func (burstProvider) Name() string { return "demo" }
func (burstProvider) Ready() bool  { return true }
func (p burstProvider) Run(ctx context.Context, _ core.SessionConfig, audio <-chan []byte, events chan<- core.Event) error {
	send := func(e core.Event) {
		select {
		case events <- e:
		case <-ctx.Done():
		}
	}
	inputs := 0
	for {
		select {
		case <-ctx.Done():
			return ctx.Err()
		case _, ok := <-audio:
			if !ok {
				return nil
			}
			inputs++
			switch inputs {
			case 1:
				send(core.Event{Type: "audio_config", SampleRate: 24000})
				for i, size := range p.sizes {
					send(core.Event{Type: "audio", Audio: base64.StdEncoding.EncodeToString(chunkPCM(i, size))})
				}
			case 2:
				send(core.Event{Type: "audio_done"})
			}
		}
	}
}

func TestOutputArchiveCapStopsArchivingWithoutEndingSession(t *testing.T) {
	tests := []struct {
		name     string
		cap      int
		sizes    []int
		wantKept int // leading whole chunks expected in the archive
	}{
		{"exact fit on the cap then next chunk dropped", 2000, []int{1000, 1000, 1000, 1000}, 2},
		{"under the cap", 10000, []int{1000, 1000}, 2},
		{"crossing the cap", 2500, []int{1000, 1000, 1000, 1000}, 2},
		// The 500-byte chunk would fit in the room left, but archiving
		// does not resume once a chunk has been dropped.
		{"no resume after the cap", 2500, []int{1000, 1000, 1000, 500}, 2},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			old := maxArchiveBytes
			maxArchiveBytes = tc.cap
			defer func() { maxArchiveBytes = old }()
			runArchiveCapCase(t, tc.sizes, tc.wantKept)
		})
	}
}

func runArchiveCapCase(t *testing.T, sizes []int, wantKept int) {
	app := testApp(t, t.TempDir())
	app.providers["demo"] = burstProvider{sizes: sizes}
	server := httptest.NewServer(app)
	defer server.Close()

	status, ticket := request(t, app, "POST", "/api/consumer/ws/session", app.issueToken(), map[string]string{"provider": "demo"})
	if status != http.StatusOK {
		t.Fatalf("preflight: %d %+v", status, ticket)
	}
	ws, _, err := websocket.DefaultDialer.Dial("ws"+strings.TrimPrefix(server.URL, "http")+"/ws/translate", nil)
	if err != nil {
		t.Fatal(err)
	}
	defer ws.Close()
	_ = ws.SetReadDeadline(time.Now().Add(5 * time.Second))
	if err := ws.WriteJSON(map[string]any{
		"type": "start", "provider": "demo", "sessionId": ticket["sessionId"], "ticket": ticket["ticket"],
		"sourceLanguage": "en", "targetLanguages": []string{"zh"},
	}); err != nil {
		t.Fatal(err)
	}
	if err := ws.WriteMessage(websocket.BinaryMessage, make([]byte, 3200)); err != nil {
		t.Fatal(err)
	}

	// Every output chunk must reach the client complete and unmodified,
	// including those past the archive cap.
	var live [][]byte
	readUntil := func(done func(core.Event) bool) {
		t.Helper()
		for {
			var event core.Event
			if err := ws.ReadJSON(&event); err != nil {
				t.Fatalf("stream ended early after %d audio events: %v", len(live), err)
			}
			if event.Type == "error" {
				t.Fatalf("unexpected error: %+v", event)
			}
			if event.Type == "audio" {
				pcm, err := base64.StdEncoding.DecodeString(event.Audio)
				if err != nil {
					t.Fatal(err)
				}
				live = append(live, pcm)
			}
			if done(event) {
				return
			}
		}
	}
	readUntil(func(core.Event) bool { return len(live) == len(sizes) })
	for i, size := range sizes {
		if !bytes.Equal(live[i], chunkPCM(i, size)) {
			t.Fatalf("live audio chunk %d was altered", i)
		}
	}

	// The relay must still accept microphone input after the cap was crossed.
	if err := ws.WriteMessage(websocket.BinaryMessage, make([]byte, 3200)); err != nil {
		t.Fatal(err)
	}
	readUntil(func(e core.Event) bool { return e.Type == "audio_done" })
	if len(live) != len(sizes) {
		t.Fatalf("got %d live audio events, want %d", len(live), len(sizes))
	}

	if err := ws.WriteJSON(map[string]string{"type": "stop"}); err != nil {
		t.Fatal(err)
	}
	readUntil(func(e core.Event) bool { return e.Type == "state" && e.State == "finished" })

	// The terminal "finished" state is sent only after persistAudio returns,
	// so the file is complete and can be read without polling.
	path := filepath.Join(app.cfg.DataDir, "audio", ticket["sessionId"].(string), "output-zh.wav")
	data, err := os.ReadFile(path)
	if err != nil {
		t.Fatal(err)
	}
	var want []byte
	for i := 0; i < wantKept; i++ {
		want = append(want, chunkPCM(i, sizes[i])...)
	}
	if got := data[44:]; !bytes.Equal(got, want) {
		t.Fatalf("archived %d PCM bytes, want exact %d-byte prefix of whole chunks", len(got), len(want))
	}
}
