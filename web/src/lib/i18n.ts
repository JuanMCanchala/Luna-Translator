export type AppLanguage = 'zh-CN' | 'en' | 'de';

const messages: Record<string, [string, string]> = {
  // ── Marka / Genel ──────────────────────────────────────────────
  'Luna 同传': ['Luna Translator', 'Luna Dolmetscher'],
  '产品介绍': ['About Luna', 'Über Luna'],
  '社区版': ['Community Edition', 'Community-Edition'],
  '社区版设置': ['Community settings', 'Community-Einstellungen'],
  '设置': ['Settings', 'Einstellungen'],
  '语言': ['Language', 'Sprache'],
  '加载中…': ['Loading…', 'Wird geladen…'],
  '生成中…': ['Generating…', 'Wird erstellt…'],
  '保存中…': ['Saving…', 'Wird gespeichert…'],
  '正在保存…': ['Saving…', 'Wird gespeichert…'],
  '保存中，请稍等几秒钟': ['Saving. Please wait a few seconds.', 'Wird gespeichert. Bitte warte einige Sekunden.'],
  '重试': ['Retry', 'Erneut versuchen'],
  '确定': ['OK', 'OK'],
  '确认': ['Confirm', 'Bestätigen'],
  '取消': ['Cancel', 'Abbrechen'],
  '完成': ['Done', 'Fertig'],
  '返回': ['Back', 'Zurück'],
  '返回主页': ['Back to home', 'Zur Startseite'],
  '继续': ['Resume', 'Fortsetzen'],
  '暂停': ['Pause', 'Pausieren'],
  '关闭': ['Off', 'Aus'],
  '自定义': ['Custom', 'Benutzerdefiniert'],
  '复制': ['Copy', 'Kopieren'],
  '已复制': ['Copied', 'Kopiert'],
  '下载': ['Download', 'Herunterladen'],
  '删除': ['Delete', 'Löschen'],
  '分享': ['Share', 'Teilen'],
  '点击分享': ['Click to share', 'Zum Teilen klicken'],
  '分钟': ['min', 'Min.'],
  '秒': ['s', 'Sek.'],
  '小时': ['h', 'Std.'],

  // ── Giriş / Çalışma alanı ─────────────────────────────────────
  '登录您自己部署的社区版工作区': ['Sign in to your self-hosted workspace', 'Melde dich bei deinem selbst gehosteten Arbeitsbereich an'],
  '部署密码': ['Workspace password', 'Arbeitsbereich-Passwort'],
  '部署密码不正确': ['Incorrect workspace password', 'Falsches Arbeitsbereich-Passwort'],
  '无法连接后端，请稍后重试': ['Unable to connect to the backend. Try again later.', 'Verbindung zum Backend nicht möglich. Bitte versuche es später erneut.'],
  '正在登录…': ['Signing in…', 'Anmeldung läuft…'],
  '进入工作区': ['Open workspace', 'Arbeitsbereich öffnen'],
  '首次启动后运行': ['After the first launch, run', 'Führe nach dem ersten Start folgenden Befehl aus'],
  '工作区': ['Workspace', 'Arbeitsbereich'],
  '同一部署密码的使用者共享会话历史和模型额度。不同用户可创建独立部署。': ['Users with the same workspace password share session history and model quota. Separate deployments can be created for different users.', 'Nutzer mit demselben Arbeitsbereich-Passwort teilen Sitzungsverlauf und Modellkontingent. Für verschiedene Nutzer können getrennte Installationen eingerichtet werden.'],
  '退出工作区': ['Sign out', 'Abmelden'],

  // ── Demo / Model / Veri ───────────────────────────────────────
  '模拟体验：固定示例字幕与提示音，不识别或翻译实际语音': ['Demo mode: fixed sample captions and tones; live speech is not recognized or translated', 'Demomodus: feste Beispieluntertitel und Signaltöne; gesprochene Sprache wird nicht erkannt oder übersetzt'],
  '模型由此部署配置的外部服务提供': ['Models are provided by external services configured in this deployment', 'Modelle werden von externen Diensten bereitgestellt, die für diese Installation konfiguriert sind'],
  '未配置独立 ASR 时，Luna 原文字幕不可用': ['Luna source captions are unavailable without a separately configured ASR service', 'Luna-Originaluntertitel sind ohne separat konfigurierten ASR-Dienst nicht verfügbar'],
  '模型与数据': ['Models and data', 'Modelle und Daten'],
  '通过后端环境变量配置模型服务。会话记录和音频存储在 Docker 数据卷。分享链接持有者可查看相应记录及音频。': ['Configure model providers with backend environment variables. Session records and audio are stored in the Docker data volume. Anyone with a share link can view the corresponding record and audio.', 'Modellanbieter werden über Backend-Umgebungsvariablen konfiguriert. Sitzungsdaten und Audio werden im Docker-Datenvolume gespeichert. Personen mit einem Freigabelink können die zugehörigen Daten und Audiodateien ansehen.'],
  'AI 数据授权': ['AI data consent', 'KI-Dateneinwilligung'],
  '所选模型服务尚未配置。': ['The selected model provider is not configured.', 'Der ausgewählte Modelldienst ist nicht konfiguriert.'],
  '所选模型服务尚未就绪。': ['The selected model provider is not ready.', 'Der ausgewählte Modelldienst ist noch nicht bereit.'],
  'S2ST 服务暂时不可用。': ['The speech-to-speech service is temporarily unavailable.', 'Der Speech-to-Speech-Dienst ist vorübergehend nicht verfügbar.'],
  '无法读取服务配置，请稍后刷新。': ['Unable to load service configuration. Refresh later.', 'Dienstkonfiguration kann nicht geladen werden. Bitte später aktualisieren.'],
  '生成失败，请重试': ['Generation failed. Try again.', 'Erstellung fehlgeschlagen. Bitte erneut versuchen.'],
  '没有收到译文，请重试': ['No translation was received. Try again.', 'Es wurde keine Übersetzung empfangen. Bitte erneut versuchen.'],
  '无法保存同传历史记录。': ['Unable to save interpreting history.', 'Dolmetschverlauf kann nicht gespeichert werden.'],
  '设置已应用，但未能保存。请重试。': ['Settings were applied but could not be saved. Try again.', 'Einstellungen wurden angewendet, konnten aber nicht gespeichert werden. Bitte erneut versuchen.'],

  // ── Geçmiş / Paylaşım ────────────────────────────────────────
  '历史记录': ['History', 'Verlauf'],
  '历史记录（登录后查看）': ['History (sign in to view)', 'Verlauf (nach der Anmeldung verfügbar)'],
  '查看历史记录': ['View history', 'Verlauf anzeigen'],
  '无法生成分享链接。': ['Unable to create a share link.', 'Freigabelink kann nicht erstellt werden.'],
  '记录还在保存中，请稍等几秒钟再试': ['The record is still being saved. Wait a few seconds and try again.', 'Der Eintrag wird noch gespeichert. Bitte warte einige Sekunden und versuche es erneut.'],
  '没有可回放的录音': ['No recording is available for playback', 'Keine Aufnahme zur Wiedergabe verfügbar'],
  '本次会话没有留下原文录音，无法生成': ['No original-language recording was saved for this session.', 'Für diese Sitzung wurde keine Originalaufnahme gespeichert.'],
  '原文录音为空，无法生成': ['The original-language recording is empty.', 'Die Originalaufnahme ist leer.'],

  // ── Oturum akışı ─────────────────────────────────────────────
  '开始同传': ['Start interpreting', 'Dolmetschen starten'],
  '快速开始': ['Quick start', 'Schnellstart'],
  '快速开始模式设置': ['Quick start settings', 'Schnellstart-Einstellungen'],
  '对话模式设置': ['Conversation settings', 'Gesprächseinstellungen'],
  '同传控制': ['Interpreting controls', 'Dolmetschsteuerung'],
  '更多设置': ['More settings', 'Weitere Einstellungen'],
  '模式设置': ['Mode settings', 'Moduseinstellungen'],
  '正在结束同传…': ['Ending interpreting session…', 'Dolmetschsitzung wird beendet…'],
  '结束并返回': ['End and return', 'Beenden und zurück'],
  '直接返回': ['Return now', 'Jetzt zurückkehren'],
  '结束同传并返回主页？': ['End the session and return home?', 'Sitzung beenden und zur Startseite zurückkehren?'],
  '返回主页将结束当前会话并停止麦克风采集。': ['Returning home will end the current session and stop microphone capture.', 'Beim Zurückkehren zur Startseite wird die aktuelle Sitzung beendet und die Mikrofonaufnahme gestoppt.'],
  '仍未确认会话结束。可以继续等待，或直接返回；尚未上传的内容可能无法恢复。': ['Session completion is not yet confirmed. You can keep waiting or return; content not yet uploaded may not be recoverable.', 'Der Sitzungsabschluss ist noch nicht bestätigt. Du kannst weiter warten oder zurückkehren; noch nicht hochgeladene Inhalte sind möglicherweise nicht wiederherstellbar.'],
  '无法确认会话结束。可以重试或直接返回；尚未上传的内容可能无法恢复。': ['Unable to confirm that the session has ended. Retry or return; content not yet uploaded may not be recoverable.', 'Der Sitzungsabschluss konnte nicht bestätigt werden. Versuche es erneut oder kehre zurück; noch nicht hochgeladene Inhalte sind möglicherweise nicht wiederherstellbar.'],
  '多语与双人竖屏同传': ['Multilingual and two-person portrait interpreting', 'Mehrsprachiges Dolmetschen im Hochformat für zwei Personen'],
  '开始后可邀请听众，分别收听各自语言的译文。': ['After starting, invite listeners to hear the translation in their own language.', 'Nach dem Start kannst du Zuhörer einladen, die Übersetzung jeweils in ihrer eigenen Sprache anzuhören.'],
  '共用一支麦克风，上下两侧分别查看自己的语言。': ['Share one microphone and view each language on the upper and lower halves of the screen.', 'Ein Mikrofon gemeinsam nutzen und die jeweilige Sprache oben und unten auf dem Bildschirm anzeigen.'],
  '持续收声，显示你选择的语言。': ['Continuously capture audio and display your selected language.', 'Audio kontinuierlich aufnehmen und die ausgewählte Sprache anzeigen.'],
  '本次没有识别到语音': ['No speech was detected in this session.', 'In dieser Sitzung wurde keine Sprache erkannt.'],
  '请开始说话，翻译结果将在这里显示…': ['Start speaking; the translation will appear here…', 'Sprich los; die Übersetzung erscheint hier…'],

  // ── Dil / Cihaz ──────────────────────────────────────────────
  '输入语言': ['Input language', 'Eingabesprache'],
  '输出语言': ['Output language', 'Ausgabesprache'],
  '选择设备': ['Select device', 'Gerät auswählen'],
  '输入设备': ['Input device', 'Eingabegerät'],
  '输出设备': ['Output device', 'Ausgabegerät'],
  '选择输入设备': ['Select input device', 'Eingabegerät auswählen'],
  '选择输出设备': ['Select output device', 'Ausgabegerät auswählen'],
  '选择本地监听耳机': ['Select headphones for local monitoring', 'Kopfhörer für lokales Monitoring auswählen'],
  '请选择明确的麦克风': ['Please select a specific microphone', 'Bitte wähle ein bestimmtes Mikrofon aus'],
  '请选择明确的输出设备': ['Please select a specific output device', 'Bitte wähle ein bestimmtes Ausgabegerät aus'],
  '当前浏览器不支持指定输出设备，请选择默认设备。': ['This browser does not support selecting an output device. Choose the default device.', 'Dieser Browser unterstützt keine Auswahl des Ausgabegeräts. Bitte wähle das Standardgerät.'],
  '麦克风（名称未公开）': ['Microphone (name unavailable)', 'Mikrofon (Name nicht verfügbar)'],
  '系统默认麦克风（具体设备由系统决定）': ['System default microphone (device selected by the system)', 'Systemstandardmikrofon (Gerät wird vom System ausgewählt)'],
  '系统默认输出（具体设备由系统决定）': ['System default output (device selected by the system)', 'Systemstandardausgabe (Gerät wird vom System ausgewählt)'],
  '默认设备（名称未公开）': ['Default device (name unavailable)', 'Standardgerät (Name nicht verfügbar)'],

  // ── Diller ───────────────────────────────────────────────────
  '自动': ['Automatic', 'Automatisch'],
  '自动识别': ['Auto-detect', 'Automatisch erkennen'],
  '中文': ['Chinese', 'Chinesisch'],
  '英语': ['English', 'Englisch'],
  '日语': ['Japanese', 'Japanisch'],
  '韩语': ['Korean', 'Koreanisch'],
  '德语': ['German', 'Deutsch'],
  '法语': ['French', 'Französisch'],
  '俄语': ['Russian', 'Russisch'],
  '葡萄牙语': ['Portuguese', 'Portugiesisch'],
  '西班牙语': ['Spanish', 'Spanisch'],
  '意大利语': ['Italian', 'Italienisch'],
  '阿拉伯语': ['Arabic', 'Arabisch'],
  '印尼语': ['Indonesian', 'Indonesisch'],
  '越南语': ['Vietnamese', 'Vietnamesisch'],
  '泰语': ['Thai', 'Thailändisch'],
  '马来语': ['Malay', 'Malaiisch'],
  '土耳其语': ['Turkish', 'Türkisch'],

  // ── Altyazı / Oynatma ───────────────────────────────────────
  '原文': ['Original', 'Original'],
  '译文': ['Translation', 'Übersetzung'],
  '开始收听译音': ['Start listening to the translation', 'Übersetzung anhören'],
  '收听': ['Listen', 'Anhören'],
  '正在播放，点击停止': ['Playing. Click to stop.', 'Wiedergabe läuft. Zum Stoppen klicken.'],
  '点击播放': ['Click to play', 'Zum Abspielen klicken'],
  '播放实际传入模型的音频（按本次降噪/VAD设置处理）': ['Play the audio actually sent to the model (processed with this session’s noise reduction/VAD settings)', 'Tatsächlich an das Modell gesendetes Audio abspielen (mit den Rauschunterdrückungs-/VAD-Einstellungen dieser Sitzung verarbeitet)'],
  '模型输入音频尚未保存或旧记录未记录；原始录音仍可在会话音频中收听': ['Model input audio was not saved or is missing from this older record; the original recording may still be available in session audio.', 'Das Modelleingabe-Audio wurde nicht gespeichert oder fehlt in diesem älteren Eintrag; die Originalaufnahme ist möglicherweise weiterhin unter Sitzungs-Audio verfügbar.'],
  '切换结束页译文语言': ['Change the translation language on the end screen', 'Übersetzungssprache auf dem Abschlussbildschirm ändern'],
  '切换主要译文语言': ['Change primary translation language', 'Hauptübersetzungssprache ändern'],
  '关闭音色克隆提示': ['Dismiss voice cloning notice', 'Hinweis zum Stimmenklonen schließen'],
  '字幕旋转90度': ['Rotate captions 90 degrees', 'Untertitel um 90 Grad drehen'],
  '已开启音色克隆，译音使用本次说话的音色。': ['Voice cloning is enabled; translated speech uses the voice from this session.', 'Stimmenklonen ist aktiviert; die übersetzte Sprachausgabe verwendet die Stimme aus dieser Sitzung.'],
  '关闭后高亮正在播放的整段译文': ['When disabled, highlight the entire translation currently being played.', 'Wenn deaktiviert, wird die gesamte aktuell wiedergegebene Übersetzung hervorgehoben.'],

  // ── Ses / Gürültü ────────────────────────────────────────────
  '本地监听': ['Local monitoring', 'Lokales Monitoring'],
  '监听音量': ['Monitor volume', 'Monitorlautstärke'],
  '取消静音': ['Unmute', 'Stummschaltung aufheben'],
  '静音': ['Mute', 'Stummschalten'],
  '已静音': ['Muted', 'Stummgeschaltet'],
  '连接麦克风': ['Connect microphone', 'Mikrofon verbinden'],
  '环境提示': ['Environment notice', 'Umgebungshinweis'],
  '选择降噪模式': ['Select noise reduction mode', 'Rauschunterdrückung auswählen'],
  '降噪模式': ['Noise reduction mode', 'Rauschunterdrückungsmodus'],
  '正式宣讲': ['Presentation', 'Präsentation'],
  '日常对话': ['Everyday conversation', 'Alltagsgespräch'],
  '耳机收声': ['Headset microphone', 'Headset-Mikrofon'],
  '系统降噪': ['System noise reduction', 'System-Rauschunterdrückung'],
  '手机通话模式': ['Phone call mode', 'Telefonmodus'],
  '自定义配置': ['Custom configuration', 'Benutzerdefinierte Konfiguration'],
  '已经完成配置': ['Configuration complete', 'Konfiguration abgeschlossen'],
  '使用耳机测试': ['Test with headset', 'Mit Headset testen'],
  '两支独立麦克风': ['Two separate microphones', 'Zwei separate Mikrofone'],
  '一台双声道接收器': ['One stereo receiver', 'Ein Stereoempfänger'],
  '两台独立播放设备': ['Two separate playback devices', 'Zwei separate Wiedergabegeräte'],
  '一台设备，左右声道分开': ['One device with separate left and right channels', 'Ein Gerät mit getrenntem linkem und rechtem Kanal'],
  '甲=左/TX1 · 乙=右/TX2': ['A = left/TX1 · B = right/TX2', 'A = links/TX1 · B = rechts/TX2'],
};

// ── Ters harita (İng/Alm → Çince kaynak) ─────────────────────────
const reverse = new Map<string, string>();
for (const [source, translations] of Object.entries(messages)) {
  reverse.set(translations[0], source);
  reverse.set(translations[1], source);
}

// Uzun anahtarlar önce denenmeli (kısa anahtarın uzun anahtarı bozmasını önler)
const keysByLength = Object.keys(messages).sort((a, b) => b.length - a.length);

// Ters harita da uzunluk sıralı (kısmi normalizasyon için)
const reverseEntries = Array.from(reverse.entries()).sort((a, b) => b[0].length - a[0].length);

export function getAppLanguage(): AppLanguage {
  try {
    const saved = localStorage.getItem('luna-app-language');
    if (saved === 'en' || saved === 'de' || saved === 'zh-CN') return saved;
    // Eski sürüm göçü
    if (saved === 'zh' || saved?.startsWith('zh-')) return 'zh-CN';
    if (saved?.startsWith('en')) return 'en';
    if (saved?.startsWith('de')) return 'de';
  } catch { /* Storage may be unavailable in private browsing. */ }
  const browser = navigator.language.toLowerCase();
  return browser.startsWith('de') ? 'de' : browser.startsWith('en') ? 'en' : 'zh-CN';
}

export function setAppLanguage(language: AppLanguage) {
  try { localStorage.setItem('luna-app-language', language); } catch { /* Ignore unavailable storage. */ }
  document.documentElement.lang = language;
  translateDocument(language);
}

function translateValue(value: string, language: AppLanguage): string {
  // 1) Tam eşleşme kontrolü
  const source = reverse.get(value) ?? value;
  const exact = messages[source];
  if (exact) return language === 'en' ? exact[0] : language === 'de' ? exact[1] : source;

  // 2) Hedef dil Çince → bilinen çevirileri kaynağa geri çevir
  if (language === 'zh-CN') {
    let restored = value;
    for (const [translated, original] of reverseEntries) {
      restored = restored.replaceAll(translated, original);
    }
    return restored;
  }

  // 3) Hedef dil en/de → önce kısmi olarak kaynağa normalize et, sonra hedefe çevir
  let normalized = value;
  for (const [translated, original] of reverseEntries) {
    normalized = normalized.replaceAll(translated, original);
  }
  let result = normalized;
  for (const key of keysByLength) {
    const translated = language === 'en' ? messages[key][0] : messages[key][1];
    result = result.replaceAll(key, translated);
  }
  return result;
}

function translateDocument(language: AppLanguage) {
  if (typeof document === 'undefined') return;

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  for (const node of nodes) {
    const original = node.nodeValue ?? '';
    const trimmed = original.trim();
    if (!trimmed) continue;
    const translated = translateValue(trimmed, language);
    if (translated !== trimmed) node.nodeValue = original.replace(trimmed, translated);
  }

  const attributes = ['aria-label', 'title', 'placeholder'];
  document.querySelectorAll<HTMLElement>('*').forEach(element => {
    for (const attribute of attributes) {
      const value = element.getAttribute(attribute);
      if (!value) continue;
      const translated = translateValue(value, language);
      if (translated !== value) element.setAttribute(attribute, translated);
    }
  });
}

export function observeAppLanguage(language: AppLanguage): () => void {
  translateDocument(language);
  let scheduled = false;
  const observer = new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    // Bir sonraki mikro-göreve ertele: translateDocument'un kendi DOM yazımları
    // aynı görev içinde tekrar döngüye girmez.
    queueMicrotask(() => {
      scheduled = false;
      translateDocument(language);
    });
  });
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['aria-label', 'title', 'placeholder'],
  });
  return () => observer.disconnect();
}