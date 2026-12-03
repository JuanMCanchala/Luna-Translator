export type AppLanguage = 'zh-CN' | 'en' | 'de';

const messages: Record<string, [string, string]> = {
  'Luna 同传': ['Luna Translator', 'Luna Translator'],
  '模拟体验：固定示例字幕与提示音，不识别或翻译实际语音': ['Demo mode: fixed sample captions and tones; live speech is not recognized or translated', 'Demomodus: feste Beispieluntertitel und Signaltöne; gesprochene Sprache wird nicht erkannt oder übersetzt'],
  '模型由此部署配置的外部服务提供': ['Models are provided by external services configured in this deployment', 'Modelle werden von externen Diensten bereitgestellt, die für diese Installation konfiguriert sind'],
  '未配置独立 ASR 时，Luna 原文字幕不可用': ['Luna source captions are unavailable without a separately configured ASR service', 'Luna-Originaluntertitel sind ohne separat konfigurierten ASR-Dienst nicht verfügbar'],
  '社区版': ['Community Edition', 'Community-Edition'],
  '社区版设置': ['Community settings', 'Community-Einstellungen'],
  '登录您自己部署的社区版工作区': ['Sign in to your self-hosted workspace', 'Melde dich bei deinem selbst gehosteten Arbeitsbereich an'],
  '部署密码': ['Workspace password', 'Arbeitsbereich-Passwort'],
  '部署密码不正确': ['Incorrect workspace password', 'Falsches Arbeitsbereich-Passwort'],
  '无法连接后端，请稍后重试': ['Unable to connect to the backend. Try again later.', 'Verbindung zum Backend nicht möglich. Bitte versuche es später erneut.'],
  '正在登录…': ['Signing in…', 'Anmeldung läuft…'],
  '进入工作区': ['Open workspace', 'Arbeitsbereich öffnen'],
  '首次启动后运行': ['After the first launch, run', 'Führe nach dem ersten Start folgenden Befehl aus'],
  '产品介绍': ['About Luna', 'Über Luna'],
  '工作区': ['Workspace', 'Arbeitsbereich'],
  '同一部署密码的使用者共享会话历史和模型额度。不同用户可创建独立部署。': ['Users with the same workspace password share session history and model quota. Separate deployments can be created for different users.', 'Nutzer mit demselben Arbeitsbereich-Passwort teilen Sitzungsverlauf und Modellkontingent. Für verschiedene Nutzer können getrennte Installationen eingerichtet werden.'],
  '历史记录': ['History', 'Verlauf'],
  '历史记录（登录后查看）': ['History (sign in to view)', 'Verlauf (nach der Anmeldung verfügbar)'],
  '查看历史记录': ['View history', 'Verlauf anzeigen'],
  '模型与数据': ['Models and data', 'Modelle und Daten'],
  '通过后端环境变量配置模型服务。会话记录和音频存储在 Docker 数据卷。分享链接持有者可查看相应记录及音频。': ['Configure model providers with backend environment variables. Session records and audio are stored in the Docker data volume. Anyone with a share link can view the corresponding record and audio.', 'Modellanbieter werden über Backend-Umgebungsvariablen konfiguriert. Sitzungsdaten und Audio werden im Docker-Datenvolume gespeichert. Personen mit einem Freigabelink können die zugehörigen Daten und Audiodateien ansehen.'],
  'AI 数据授权': ['AI data consent', 'KI-Dateneinwilligung'],
  '退出工作区': ['Sign out', 'Abmelden'],
  '返回主页': ['Back to home', 'Zur Startseite'],
  '返回': ['Back', 'Zurück'],
  '开始同传': ['Start interpreting', 'Dolmetschen starten'],
  '快速开始': ['Quick start', 'Schnellstart'],
  '同传控制': ['Interpreting controls', 'Dolmetschsteuerung'],
  '更多设置': ['More settings', 'Weitere Einstellungen'],
  '对话模式设置': ['Conversation settings', 'Gesprächseinstellungen'],
  '快速开始模式设置': ['Quick start settings', 'Schnellstart-Einstellungen'],
  '输入语言': ['Input language', 'Eingabesprache'],
  '输出语言': ['Output language', 'Ausgabesprache'],
  '选择设备': ['Select device', 'Gerät auswählen'],
  '输入设备': ['Input device', 'Eingabegerät'],
  '输出设备': ['Output device', 'Ausgabegerät'],
  '选择输入设备': ['Select input device', 'Eingabegerät auswählen'],
  '选择输出设备': ['Select output device', 'Ausgabegerät auswählen'],
  '本地监听': ['Local monitoring', 'Lokales Monitoring'],
  '监听音量': ['Monitor volume', 'Monitorlautstärke'],
  '取消静音': ['Unmute', 'Stummschaltung aufheben'],
  '静音': ['Mute', 'Stummschalten'],
  '继续': ['Resume', 'Fortsetzen'],
  '暂停': ['Pause', 'Pausieren'],
  '完成': ['Done', 'Fertig'],
  '取消': ['Cancel', 'Abbrechen'],
  '确认': ['Confirm', 'Bestätigen'],
  '分享': ['Share', 'Teilen'],
  '点击分享': ['Click to share', 'Zum Teilen klicken'],
  '生成中…': ['Generating…', 'Wird erstellt…'],
  '保存中…': ['Saving…', 'Wird gespeichert…'],
  '正在保存…': ['Saving…', 'Wird gespeichert…'],
  '正在结束同传…': ['Ending session…', 'Sitzung wird beendet…'],
  '结束并返回': ['End and return', 'Beenden und zurück'],
  '直接返回': ['Return now', 'Jetzt zurückkehren'],
  '结束同传并返回主页？': ['End the session and return home?', 'Sitzung beenden und zur Startseite zurückkehren?'],
  '返回主页将结束当前会话并停止麦克风采集。': ['Returning home will end the current session and stop microphone capture.', 'Beim Zurückkehren zur Startseite wird die aktuelle Sitzung beendet und die Mikrofonaufnahme gestoppt.'],
  '没有可回放的录音': ['No recording is available for playback', 'Keine Aufnahme zur Wiedergabe verfügbar'],
  '无法读取服务配置，请稍后刷新。': ['Unable to load service configuration. Refresh later.', 'Dienstkonfiguration kann nicht geladen werden. Bitte später aktualisieren.'],
  'S2ST 服务暂时不可用。': ['The speech-to-speech service is temporarily unavailable.', 'Der Speech-to-Speech-Dienst ist vorübergehend nicht verfügbar.'],
  '所选模型服务尚未配置。': ['The selected model provider is not configured.', 'Der ausgewählte Modelldienst ist nicht konfiguriert.'],
  '生成失败，请重试': ['Generation failed. Try again.', 'Erstellung fehlgeschlagen. Bitte erneut versuchen.'],
  '没有收到译文，请重试': ['No translation was received. Try again.', 'Es wurde keine Übersetzung empfangen. Bitte erneut versuchen.'],
  '无法保存同传历史记录。': ['Unable to save interpreting history.', 'Dolmetschverlauf kann nicht gespeichert werden.'],
  '设置已应用，但未能保存。请重试。': ['Settings were applied but could not be saved. Try again.', 'Einstellungen wurden angewendet, konnten aber nicht gespeichert werden. Bitte erneut versuchen.'],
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
  '原文': ['Original', 'Original'],
  '译文': ['Translation', 'Übersetzung'],
  '开始收听译音': ['Start listening to the translation', 'Übersetzung anhören'],
  '收听': ['Listen', 'Anhören'],
  '模式设置': ['Mode settings', 'Moduseinstellungen'],
  '选择降噪模式': ['Select noise reduction mode', 'Rauschunterdrückung auswählen'],
  '降噪模式': ['Noise reduction', 'Rauschunterdrückung'],
  '关闭': ['Off', 'Aus'],
  '自定义': ['Custom', 'Benutzerdefiniert'],
  '环境提示': ['Environment notice', 'Umgebungshinweis'],
  '连接麦克风': ['Connect microphone', 'Mikrofon verbinden'],
  '请选择明确的麦克风': ['Please select a specific microphone', 'Bitte wähle ein bestimmtes Mikrofon aus'],
  '请选择明确的输出设备': ['Please select a specific output device', 'Bitte wähle ein bestimmtes Ausgabegerät aus'],
};

const reverse = new Map<string, string>();
for (const [source, translations] of Object.entries(messages)) {
  reverse.set(translations[0], source);
  reverse.set(translations[1], source);
}

export function getAppLanguage(): AppLanguage {
  try {
    const saved = localStorage.getItem('luna-app-language');
    if (saved === 'en' || saved === 'de' || saved === 'zh-CN') return saved;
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
  const source = reverse.get(value) ?? value;
  const exact = messages[source];
  if (exact) return language === 'en' ? exact[0] : language === 'de' ? exact[1] : source;
  if (language === 'zh-CN') {
    let restored = value;
    for (const [translated, original] of reverse) restored = restored.replaceAll(translated, original);
    return restored;
  }
  let result = value;
  for (const [key, translations] of Object.entries(messages).sort((a, b) => b[0].length - a[0].length)) {
    const translated = language === 'en' ? translations[0] : translations[1];
    result = result.replaceAll(key, translated);
  }
  return result;
}
function translateDocument(language: AppLanguage) {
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
  const observer = new MutationObserver(() => translateDocument(language));
  observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'title', 'placeholder'] });
  return () => observer.disconnect();
}
