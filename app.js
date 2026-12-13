/* ==========================================================================
   Mohammed Al-Saray Portfolio — Interactive Logic & Bespoke SVG Art
   Pure Vanilla JS · Zero dependencies · Accessible · Reduced-motion aware
   ========================================================================== */

(() => {
  'use strict';

  const PROJECTS = [
    {
      id: 'reelvet',
      license: 'MIT',
      title: 'ReelVet',
      ltrTitle: true,
      categories: ['skills'],
      kindAr: 'مهارة Claude Code',
      kindEn: 'Claude Code Skill',
      descAr: 'تحط رابط ريلز أو تيك توك يروّج لأدوات ذكاء اصطناعي، وClaude يفحصها قبل لا تثق بيها.',
      descEn: 'Paste a Reel or TikTok that promotes AI tools, and Claude vets them before you trust them.',
      url: 'https://github.com/mohammed-saray/reelvet',
      secondaryUrl: 'https://github.com/mohammed-saray/reelvet/blob/main/README.ar.md',
      secondaryLabelAr: 'الشرح بالعربي',
      secondaryLabelEn: 'Arabic guide',
      art: 'reelvet'
    },
    {
      id: 'khatwa',
      license: 'MIT',
      summaryAr: 'تعلّم أساسيات البرمجة بأمثلة تفاعلية.',
      summaryEn: 'Learn programming basics through interactive examples.',
      title: 'خُطوة · Khatwa',
      ltrTitle: false,
      categories: ['live'],
      live: true,
      kindAr: 'تطبيق مباشر',
      kindEn: 'Live App',
      descAr: 'مختبر تفاعلي لتعلّم البرمجة عبر ٢٠ درسًا. شغّل JavaScript وPython وشاهد خطوات التنفيذ بالمشهد والمخطط. يدعم رسم مخططات C++ بدون تشغيل الكود.',
      descEn: 'Learn programming in 20 interactive lessons. Run JavaScript and Python and follow each step in an animated scene and flowchart. Diagram C++ code without running it.',
      url: 'https://khatwa-lab.github.io/',
      secondaryUrl: 'https://github.com/khatwa-lab/khatwa-lab.github.io',
      secondaryLabelAr: 'GitHub',
      secondaryLabelEn: 'GitHub',
      shot: 'assets/shots/khatwa-python-trace.webp',
      altAr: 'لقطة من محاكي خُطوة تعرض تتبّع تنفيذ Python',
      altEn: 'Khatwa simulator showing an executed Python trace'
    },
    {
      id: 'ai-reset-clock',
      summaryAr: 'تابع موعد رجوع رصيد أدوات الذكاء الاصطناعي بتوقيتك.',
      summaryEn: 'Track AI quota resets with countdowns in your timezone.',
      title: 'AI Reset Clock',
      ltrTitle: true,
      archived: true,
      categories: ['limits', 'live', 'archived'],
      live: true,
      kindAr: 'تطبيق مباشر',
      kindEn: 'Live App',
      descAr: 'متى يرجع رصيد Claude وChatGPT وGemini؟ عدّاد تنازلي بتوقيتك.',
      descEn: 'When does your Claude, ChatGPT or Gemini quota reset? Countdowns in your timezone.',
      url: 'https://mohammed-saray.github.io/ai-reset-clock/',
      secondaryUrl: 'https://github.com/mohammed-saray/ai-reset-clock',
      secondaryLabelAr: 'GitHub',
      secondaryLabelEn: 'GitHub',
      shot: 'assets/shots/ai-reset-clock.webp',
      altAr: 'لقطة حقيقية لتطبيق AI Reset Clock لعدّادات رجوع الرصيد',
      altEn: 'Live screenshot of AI Reset Clock quota countdowns'
    },
    {
      id: 'pic18-simulator',
      title: 'PIC18 Simulator',
      ltrTitle: true,
      categories: ['live'],
      live: true,
      kindAr: 'تطبيق مباشر',
      kindEn: 'Live App',
      descAr: 'مختبر تعليمي تفاعلي يشرح جلب التعليمات وتنفيذها ومعمارية هارفارد بمعالج PIC18.',
      descEn: 'Interactive teaching lab for PIC18 instruction fetch, execution and Harvard architecture.',
      url: 'https://mohammed-saray.github.io/pic18-pipeline-simulator/',
      secondaryUrl: 'https://github.com/mohammed-saray/pic18-pipeline-simulator',
      secondaryLabelAr: 'GitHub',
      secondaryLabelEn: 'GitHub',
      shot: 'assets/shots/pic18-simulator.webp',
      altAr: 'لقطة حقيقية لمحاكي معالج PIC18 ومعمارية هارفارد',
      altEn: 'Live screenshot of PIC18 Pipeline Lab simulator'
    },
    {
      id: 'burnrate',
      title: 'burnrate',
      ltrTitle: true,
      categories: ['limits'],
      kindAr: 'CLI · Python',
      kindEn: 'CLI · Python',
      latinKind: true,
      descAr: 'يتوقّع متى يوصل Claude Code وCodex CLI لحد الخمس ساعات والحد الأسبوعي، من السجلات المحلية.',
      descEn: 'Forecast when Claude Code and Codex CLI will hit their 5-hour and weekly limits, from local logs.',
      url: 'https://github.com/mohammed-saray/burnrate',
      art: 'burnrate'
    },
    {
      id: 'context-diet',
      title: 'context-diet',
      ltrTitle: true,
      categories: ['limits'],
      kindAr: 'CLI · Python',
      kindEn: 'CLI · Python',
      latinKind: true,
      descAr: 'يلكى الحشو بملفات CLAUDE.md وAGENTS.md وGEMINI.md اللي تدفع توكنزها ويا كل رسالة.',
      descEn: 'Find the bloat in CLAUDE.md, AGENTS.md and GEMINI.md that you pay for on every message.',
      url: 'https://github.com/mohammed-saray/context-diet',
      art: 'context-diet'
    },
    {
      id: 'mcp-token-audit',
      title: 'mcp-token-audit',
      ltrTitle: true,
      categories: ['limits'],
      kindAr: 'CLI · Python',
      kindEn: 'CLI · Python',
      latinKind: true,
      descAr: 'يقيس كم توكن يضيف كل سيرفر MCP لكل طلب بسبب تعريفات أدواته.',
      descEn: 'Measure how many tokens each MCP server\'s tool definitions add to every request.',
      url: 'https://github.com/mohammed-saray/mcp-token-audit',
      art: 'mcp-token-audit'
    },
    {
      id: 'ai-handoff',
      license: 'MIT',
      summaryAr: 'كمّل شغلك بذكاء ثاني بعد نفاد الرصيد، بدون ما يضيع السياق.',
      summaryEn: 'Continue in another AI when your quota runs out, without losing context.',
      title: 'ai-handoff',
      ltrTitle: true,
      categories: ['limits'],
      kindAr: 'CLI · Python',
      kindEn: 'CLI · Python',
      latinKind: true,
      descAr: 'خلص رصيدك بنص الشغل؟ يسوي ملف تسليم حتى تكمل بذكاء ثاني بدون ما يضيع السياق.',
      descEn: 'Hit a limit mid-task? Generate a handoff file and continue in another AI without losing context.',
      url: 'https://github.com/mohammed-saray/ai-handoff',
      art: 'ai-handoff'
    },
    {
      id: 'ai-error-decoder',
      title: 'ai-error-decoder',
      ltrTitle: true,
      categories: ['limits'],
      kindAr: 'CLI · Python',
      kindEn: 'CLI · Python',
      latinKind: true,
      descAr: 'الصق أي خطأ API من Claude أو OpenAI أو Gemini، ويطلعلك السبب ووقت رجوع الرصيد والحل.',
      descEn: 'Paste any Claude, OpenAI or Gemini API error and get the cause, reset time and fix.',
      url: 'https://github.com/mohammed-saray/ai-error-decoder',
      art: 'ai-error-decoder'
    },
    {
      id: 'ratelimit-retry',
      title: 'ratelimit-retry',
      ltrTitle: true,
      categories: ['limits'],
      kindAr: 'Library · JS',
      kindEn: 'Library · JS',
      latinKind: true,
      descAr: 'يعيد طلبات Anthropic وOpenAI وGemini مثل ما يطلب كل مزوّد، وما يعيد أخطاء الفوترة أبد.',
      descEn: 'Retry Anthropic, OpenAI and Gemini calls the way each provider asks, never on billing errors.',
      url: 'https://github.com/mohammed-saray/ratelimit-retry',
      art: 'ratelimit-retry'
    },
    {
      id: 'logslim',
      summaryAr: 'صغّر السجلات ورسائل الأخطاء للمحادثة، بنفس المعلومة وتوكنز أقل.',
      summaryEn: 'Shrink logs and stack traces for chat without losing useful context.',
      title: 'logslim',
      ltrTitle: true,
      categories: ['limits'],
      kindAr: 'CLI · Python',
      kindEn: 'CLI · Python',
      latinKind: true,
      descAr: 'يصغّر السجلات ورسائل الأخطاء قبل ما تلصقها بالمحادثة. نفس المعلومة بتوكنز أقل.',
      descEn: 'Shrink logs and stack traces before pasting them into a chat. Same signal, fewer tokens.',
      url: 'https://github.com/mohammed-saray/logslim',
      art: 'logslim'
    },
    {
      id: 'chunkwise',
      title: 'chunkwise',
      ltrTitle: true,
      archived: true,
      categories: ['limits', 'archived'],
      kindAr: 'CLI · Python',
      kindEn: 'CLI · Python',
      latinKind: true,
      descAr: 'يقسّم الملفات والمشاريع الكبيرة لقطع على قد ميزانية التوكنز، ويا برومبت تكملة لكل قطعة.',
      descEn: 'Split big files and codebases into token-budgeted chunks with continuation prompts.',
      url: 'https://github.com/mohammed-saray/chunkwise',
      art: 'chunkwise'
    },
    {
      id: 'chat-export-md',
      title: 'chat-export-md',
      ltrTitle: true,
      categories: ['limits'],
      kindAr: 'CLI · Python',
      kindEn: 'CLI · Python',
      latinKind: true,
      descAr: 'يحوّل تصدير محادثات ChatGPT وClaude وGemini لملفات Markdown نظيفة.',
      descEn: 'Turn ChatGPT, Claude and Gemini data exports into clean Markdown.',
      url: 'https://github.com/mohammed-saray/chat-export-md',
      art: 'chat-export-md'
    },
    {
      id: 'prompt-hub',
      title: 'Prompt Engineering Hub',
      ltrTitle: true,
      archived: true,
      categories: ['skills', 'archived'],
      kindAr: 'Prompts',
      kindEn: 'Prompts',
      latinKind: true,
      descAr: 'برومبتات نظام وقوالب XML للسياق الطويل وسير عمل للتفكير، لـ Gemini وChatGPT.',
      descEn: 'System prompts, long-context XML templates and reasoning workflows for Gemini and ChatGPT.',
      url: 'https://github.com/mohammed-saray/ai-prompt-engineering-hub',
      art: 'prompt-hub'
    },
    {
      id: 'codex-bridge',
      title: 'Codex Desktop Bridge',
      ltrTitle: true,
      categories: ['skills'],
      kindAr: 'Windows',
      kindEn: 'Windows',
      latinKind: true,
      descAr: 'مستشار أدوات ومخطط سير عمل لـ Codex على Windows، ويا اختصارات PowerShell.',
      descEn: 'Tool advisor and workflow planner for Codex on Windows, with PowerShell shortcuts.',
      url: 'https://github.com/mohammed-saray/codex-desktop-bridge',
      art: 'codex-bridge'
    },
    {"id":"m7ai-cut","title":"M7AI Cut","ltrTitle":true,"categories":["forks"],"kindAr":"نسخة متفرعة","kindEn":"Fork","license":"MIT","descAr":"نسخة متفرعة من FreeCut، محرّر فيديو متعدد المسارات يعمل في المتصفح.","descEn":"A fork of FreeCut, a multi-track video editor that runs in the browser.","url":"https://github.com/mohammed-saray/m7ai-cut","secondaryUrl":"https://freecut.net/","secondaryLabelAr":"المشروع الأصلي","secondaryLabelEn":"Upstream","art":"context-diet"},
    {"id":"aec-model-bridge","title":"AEC Model Bridge","ltrTitle":true,"categories":["forks"],"kindAr":"نسخة متفرعة","kindEn":"Fork","license":"GPL-3.0","descAr":"نسخة متفرعة من أداة تربط مساعدات الذكاء الاصطناعي بنماذج Revit.","descEn":"A fork of a tool that connects AI assistants to Revit models.","url":"https://github.com/mohammed-saray/aec-model-bridge","secondaryUrl":"https://github.com/Sam-AEC/aec-model-bridge","secondaryLabelAr":"المشروع الأصلي","secondaryLabelEn":"Upstream","art":"codex-bridge"}
  ];

  /* Original, theme-adaptive SVG technical artworks (each tailored to its project) */
  function renderArt(key) {
    const baseOpen = `<svg viewBox="0 0 480 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="480" height="300" fill="var(--art-bg)"/>`;
    const baseClose = `</svg>`;

    const artworks = {
      reelvet: `
        <rect x="34" y="54" width="114" height="192" rx="16" fill="var(--art-surface)" stroke="var(--art-stroke)" stroke-width="1.5"/>
        <polygon points="82,126 82,164 112,145" fill="var(--accent)"/>
        <rect x="52" y="196" width="78" height="7" rx="3.5" fill="var(--art-faint)"/>
        <rect x="52" y="212" width="52" height="7" rx="3.5" fill="var(--art-faint)"/>
        <path d="M158 150 H202" stroke="var(--art-stroke)" stroke-width="1.5" stroke-dasharray="4 4"/>
        <circle cx="242" cy="150" r="36" fill="var(--art-surface)" stroke="var(--accent)" stroke-width="1.8"/>
        <path d="M224 150 H231 L236 134 L243 166 L249 142 L254 150 H260" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M286 150 H328" stroke="var(--art-stroke)" stroke-width="1.5" stroke-dasharray="4 4"/>
        <rect x="336" y="72" width="110" height="156" rx="16" fill="var(--art-surface)" stroke="var(--art-stroke)" stroke-width="1.5"/>
        <path d="M391 104 L417 115 V142 C417 160 405 173 391 180 C377 173 365 160 365 142 V115 L391 104Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
        <path d="M380 142 L388 150 L404 132" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="391" y="206" text-anchor="middle" fill="var(--ink-2)" font-family="JetBrains Mono,monospace" font-size="11">VERDICT</text>`,

      burnrate: `
        <line x1="48" y1="232" x2="432" y2="232" stroke="var(--art-stroke)" stroke-width="1.5"/>
        <line x1="48" y1="96" x2="432" y2="96" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="6 6"/>
        <text x="430" y="84" text-anchor="end" fill="var(--accent)" font-family="JetBrains Mono,monospace" font-size="11">QUOTA LIMIT</text>
        <path d="M56 226 C120 220, 165 206, 224 172 C276 142, 318 118, 376 96" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M376 96 L422 78" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="5 5" stroke-linecap="round"/>
        <path d="M56 226 C120 220, 165 206, 224 172 C276 142, 318 118, 376 96 V232 H56 Z" fill="var(--accent-soft)"/>
        <circle cx="376" cy="96" r="6" fill="var(--accent)"/>
        <rect x="54" y="44" width="118" height="32" rx="8" fill="var(--art-surface)" stroke="var(--art-stroke)" stroke-width="1.2"/>
        <text x="113" y="64" text-anchor="middle" fill="var(--ink)" font-family="JetBrains Mono,monospace" font-size="11">5H · WEEKLY</text>`,

      'context-diet': `
        <rect x="46" y="46" width="156" height="208" rx="14" fill="var(--art-surface)" stroke="var(--art-stroke)" stroke-width="1.5"/>
        <text x="64" y="74" fill="var(--ink-2)" font-family="JetBrains Mono,monospace" font-size="11">CLAUDE.md</text>
        <rect x="64" y="92" width="118" height="8" rx="4" fill="var(--ink)" opacity=".75"/>
        <rect x="64" y="112" width="102" height="8" rx="4" fill="var(--accent)" opacity=".38"/>
        <line x1="60" y1="116" x2="174" y2="116" stroke="var(--accent)" stroke-width="1.6"/>
        <rect x="64" y="132" width="114" height="8" rx="4" fill="var(--accent)" opacity=".38"/>
        <line x1="60" y1="136" x2="182" y2="136" stroke="var(--accent)" stroke-width="1.6"/>
        <rect x="64" y="152" width="90" height="8" rx="4" fill="var(--ink)" opacity=".75"/>
        <rect x="64" y="172" width="120" height="8" rx="4" fill="var(--accent)" opacity=".38"/>
        <line x1="60" y1="176" x2="186" y2="176" stroke="var(--accent)" stroke-width="1.6"/>
        <rect x="64" y="192" width="80" height="8" rx="4" fill="var(--art-faint)"/>
        <rect x="64" y="212" width="106" height="8" rx="4" fill="var(--art-faint)"/>
        <path d="M218 150 H264 M254 140 L264 150 L254 160" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="282" y="94" width="152" height="112" rx="14" fill="var(--art-surface)" stroke="var(--accent)" stroke-width="1.8"/>
        <text x="300" y="122" fill="var(--accent)" font-family="JetBrains Mono,monospace" font-size="11">LEAN CONTEXT</text>
        <rect x="300" y="140" width="110" height="9" rx="4.5" fill="var(--ink)"/>
        <rect x="300" y="160" width="84" height="9" rx="4.5" fill="var(--ink)" opacity=".75"/>
        <rect x="300" y="180" width="96" height="9" rx="4.5" fill="var(--accent)"/>`,

      'mcp-token-audit': `
        <circle cx="96" cy="150" r="34" fill="var(--art-surface)" stroke="var(--accent)" stroke-width="2"/>
        <text x="96" y="154" text-anchor="middle" fill="var(--ink)" font-family="JetBrains Mono,monospace" font-size="13" font-weight="600">MCP</text>
        <path d="M130 132 C170 112, 184 82, 224 82" stroke="var(--art-stroke)" stroke-width="1.5"/>
        <path d="M130 150 H224" stroke="var(--accent)" stroke-width="2"/>
        <path d="M130 168 C170 188, 184 218, 224 218" stroke="var(--art-stroke)" stroke-width="1.5"/>
        <rect x="232" y="64" width="194" height="36" rx="9" fill="var(--art-surface)" stroke="var(--art-stroke)" stroke-width="1.2"/>
        <rect x="242" y="75" width="96" height="14" rx="4" fill="var(--ink)" opacity=".55"/>
        <rect x="232" y="132" width="194" height="36" rx="9" fill="var(--art-surface)" stroke="var(--accent)" stroke-width="1.6"/>
        <rect x="242" y="143" width="164" height="14" rx="4" fill="var(--accent)"/>
        <rect x="232" y="200" width="194" height="36" rx="9" fill="var(--art-surface)" stroke="var(--art-stroke)" stroke-width="1.2"/>
        <rect x="242" y="211" width="58" height="14" rx="4" fill="var(--ink)" opacity=".45"/>`,

      'ai-handoff': `
        <rect x="44" y="88" width="122" height="124" rx="16" fill="var(--art-surface)" stroke="var(--art-stroke)" stroke-width="1.5"/>
        <text x="105" y="132" text-anchor="middle" fill="var(--ink-2)" font-family="JetBrains Mono,monospace" font-size="11">MODEL A</text>
        <rect x="66" y="150" width="78" height="8" rx="4" fill="var(--art-faint)"/>
        <rect x="66" y="168" width="56" height="8" rx="4" fill="var(--art-faint)"/>
        <path d="M166 150 H314" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 5"/>
        <rect x="200" y="118" width="80" height="64" rx="12" fill="var(--accent)" />
        <rect x="214" y="138" width="52" height="7" rx="3.5" fill="var(--accent-ink)"/>
        <rect x="214" y="152" width="38" height="7" rx="3.5" fill="var(--accent-ink)" opacity=".75"/>
        <text x="240" y="204" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono,monospace" font-size="10">HANDOFF.MD</text>
        <rect x="314" y="88" width="122" height="124" rx="16" fill="var(--art-surface)" stroke="var(--accent)" stroke-width="1.8"/>
        <text x="375" y="132" text-anchor="middle" fill="var(--ink)" font-family="JetBrains Mono,monospace" font-size="11">MODEL B</text>
        <rect x="336" y="150" width="78" height="8" rx="4" fill="var(--ink)" opacity=".8"/>
        <rect x="336" y="168" width="64" height="8" rx="4" fill="var(--accent)"/>`,

      'ai-error-decoder': `
        <rect x="42" y="106" width="128" height="88" rx="14" fill="var(--art-surface)" stroke="var(--accent)" stroke-width="1.8"/>
        <text x="106" y="146" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono,monospace" font-size="22" font-weight="700">429</text>
        <text x="106" y="170" text-anchor="middle" fill="var(--ink-2)" font-family="JetBrains Mono,monospace" font-size="10">RATE / QUOTA</text>
        <polygon points="218,100 264,150 218,200 198,150" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
        <line x1="170" y1="150" x2="198" y2="150" stroke="var(--ink)" stroke-width="1.8"/>
        <path d="M264 150 L306 94 H322" stroke="var(--art-stroke)" stroke-width="1.5"/>
        <path d="M264 150 H322" stroke="var(--accent)" stroke-width="1.8"/>
        <path d="M264 150 L306 206 H322" stroke="var(--art-stroke)" stroke-width="1.5"/>
        <rect x="322" y="74" width="114" height="36" rx="9" fill="var(--art-surface)" stroke="var(--art-stroke)" stroke-width="1.2"/>
        <text x="379" y="96" text-anchor="middle" fill="var(--ink)" font-family="JetBrains Mono,monospace" font-size="11">CAUSE</text>
        <rect x="322" y="132" width="114" height="36" rx="9" fill="var(--art-surface)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="379" y="154" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono,monospace" font-size="11">RESET</text>
        <rect x="322" y="190" width="114" height="36" rx="9" fill="var(--art-surface)" stroke="var(--art-stroke)" stroke-width="1.2"/>
        <text x="379" y="212" text-anchor="middle" fill="var(--ink)" font-family="JetBrains Mono,monospace" font-size="11">FIX</text>`,

      'ratelimit-retry': `
        <line x1="46" y1="216" x2="434" y2="216" stroke="var(--art-stroke)" stroke-width="1.5"/>
        <path d="M62 216 Q92 146 122 216" stroke="var(--ink-2)" stroke-width="2" fill="none"/>
        <path d="M122 216 Q172 108 222 216" stroke="var(--ink)" stroke-width="2.2" fill="none"/>
        <path d="M222 216 Q306 58 390 216" stroke="var(--accent)" stroke-width="2.6" fill="none"/>
        <circle cx="122" cy="216" r="5" fill="var(--ink-2)"/>
        <circle cx="222" cy="216" r="5" fill="var(--ink)"/>
        <circle cx="390" cy="216" r="6" fill="var(--accent)"/>
        <rect x="52" y="50" width="152" height="32" rx="8" fill="var(--art-surface)" stroke="var(--art-stroke)" stroke-width="1.2"/>
        <text x="128" y="70" text-anchor="middle" fill="var(--ink-2)" font-family="JetBrains Mono,monospace" font-size="11">RETRY-AFTER</text>
        <rect x="336" y="50" width="96" height="32" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="384" y="70" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono,monospace" font-size="11">200 OK</text>`,

      logslim: `
        <rect x="44" y="48" width="136" height="204" rx="12" fill="var(--art-surface)" stroke="var(--art-stroke)" stroke-width="1.4"/>
        <g fill="var(--art-faint)">
          <rect x="60" y="66" width="104" height="6" rx="3"/>
          <rect x="60" y="80" width="84" height="6" rx="3"/>
          <rect x="60" y="94" width="100" height="6" rx="3"/>
          <rect x="60" y="108" width="76" height="6" rx="3"/>
          <rect x="60" y="136" width="96" height="6" rx="3"/>
          <rect x="60" y="150" width="88" height="6" rx="3"/>
          <rect x="60" y="164" width="104" height="6" rx="3"/>
          <rect x="60" y="192" width="82" height="6" rx="3"/>
          <rect x="60" y="206" width="96" height="6" rx="3"/>
          <rect x="60" y="220" width="70" height="6" rx="3"/>
        </g>
        <rect x="60" y="122" width="104" height="6" rx="3" fill="var(--accent)"/>
        <rect x="60" y="178" width="92" height="6" rx="3" fill="var(--accent)"/>
        <path d="M196 90 L264 134 V166 L196 210 Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
        <rect x="284" y="110" width="152" height="80" rx="12" fill="var(--art-surface)" stroke="var(--accent)" stroke-width="1.8"/>
        <rect x="302" y="132" width="112" height="8" rx="4" fill="var(--accent)"/>
        <rect x="302" y="150" width="92" height="8" rx="4" fill="var(--ink)"/>
        <rect x="302" y="168" width="70" height="8" rx="4" fill="var(--ink-2)"/>`,

      chunkwise: `
        <rect x="44" y="62" width="106" height="176" rx="12" fill="var(--art-surface)" stroke="var(--art-stroke)" stroke-width="1.5"/>
        <line x1="44" y1="120" x2="150" y2="120" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="5 4"/>
        <line x1="44" y1="178" x2="150" y2="178" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="5 4"/>
        <path d="M166 150 H208" stroke="var(--accent)" stroke-width="2"/>
        <rect x="220" y="54" width="214" height="52" rx="10" fill="var(--art-surface)" stroke="var(--art-stroke)" stroke-width="1.4"/>
        <text x="238" y="84" fill="var(--accent)" font-family="JetBrains Mono,monospace" font-size="11">01</text>
        <rect x="268" y="76" width="144" height="8" rx="4" fill="var(--ink)" opacity=".75"/>
        <rect x="220" y="124" width="214" height="52" rx="10" fill="var(--art-surface)" stroke="var(--accent)" stroke-width="1.7"/>
        <text x="238" y="154" fill="var(--accent)" font-family="JetBrains Mono,monospace" font-size="11">02</text>
        <rect x="268" y="146" width="144" height="8" rx="4" fill="var(--accent)"/>
        <rect x="220" y="194" width="214" height="52" rx="10" fill="var(--art-surface)" stroke="var(--art-stroke)" stroke-width="1.4"/>
        <text x="238" y="224" fill="var(--accent)" font-family="JetBrains Mono,monospace" font-size="11">03</text>
        <rect x="268" y="216" width="124" height="8" rx="4" fill="var(--ink)" opacity=".75"/>`,

      'chat-export-md': `
        <rect x="44" y="68" width="154" height="164" rx="14" fill="var(--art-surface)" stroke="var(--art-stroke)" stroke-width="1.5"/>
        <rect x="62" y="92" width="88" height="26" rx="13" fill="var(--art-faint)"/>
        <rect x="92" y="132" width="88" height="26" rx="13" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.2"/>
        <rect x="62" y="172" width="98" height="26" rx="13" fill="var(--art-faint)"/>
        <path d="M214 150 H262 M252 140 L262 150 L252 160" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="280" y="68" width="156" height="164" rx="14" fill="var(--art-surface)" stroke="var(--accent)" stroke-width="1.8"/>
        <text x="300" y="106" fill="var(--accent)" font-family="JetBrains Mono,monospace" font-size="16" font-weight="700"># MD</text>
        <rect x="300" y="126" width="114" height="8" rx="4" fill="var(--ink)"/>
        <rect x="300" y="146" width="94" height="8" rx="4" fill="var(--ink-2)"/>
        <rect x="300" y="166" width="108" height="8" rx="4" fill="var(--ink-2)" opacity=".7"/>
        <rect x="300" y="190" width="66" height="16" rx="4" fill="var(--accent-soft)"/>`,

      'prompt-hub': `
        <rect x="52" y="54" width="376" height="192" rx="16" fill="var(--art-surface)" stroke="var(--art-stroke)" stroke-width="1.5"/>
        <text x="76" y="92" fill="var(--accent)" font-family="JetBrains Mono,monospace" font-size="13">&lt;system&gt;</text>
        <rect x="104" y="108" width="232" height="10" rx="5" fill="var(--ink)" opacity=".8"/>
        <text x="104" y="144" fill="var(--ink-2)" font-family="JetBrains Mono,monospace" font-size="12">&lt;context&gt; · &lt;reasoning&gt;</text>
        <rect x="104" y="162" width="276" height="10" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.2"/>
        <rect x="104" y="184" width="194" height="10" rx="5" fill="var(--art-faint)"/>
        <text x="76" y="222" fill="var(--accent)" font-family="JetBrains Mono,monospace" font-size="13">&lt;/system&gt;</text>`,

      'codex-bridge': `
        <rect x="44" y="58" width="392" height="184" rx="14" fill="var(--art-surface)" stroke="var(--art-stroke)" stroke-width="1.5"/>
        <line x1="44" y1="94" x2="436" y2="94" stroke="var(--art-stroke)" stroke-width="1.2"/>
        <circle cx="68" cy="76" r="5" fill="var(--accent)"/>
        <circle cx="86" cy="76" r="5" fill="var(--art-stroke)"/>
        <circle cx="104" cy="76" r="5" fill="var(--art-stroke)"/>
        <text x="416" y="80" text-anchor="end" fill="var(--ink-2)" font-family="JetBrains Mono,monospace" font-size="10">WINDOWS · PS</text>
        <text x="68" y="132" fill="var(--accent)" font-family="JetBrains Mono,monospace" font-size="14" font-weight="600">PS&gt;</text>
        <rect x="106" y="121" width="166" height="11" rx="5" fill="var(--ink)" opacity=".85"/>
        <rect x="68" y="156" width="106" height="58" rx="10" fill="var(--art-bg)" stroke="var(--art-stroke)" stroke-width="1.2"/>
        <rect x="188" y="156" width="106" height="58" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
        <rect x="308" y="156" width="106" height="58" rx="10" fill="var(--art-bg)" stroke="var(--art-stroke)" stroke-width="1.2"/>
        <text x="121" y="189" text-anchor="middle" fill="var(--ink-2)" font-family="JetBrains Mono,monospace" font-size="10">SKILLS</text>
        <text x="241" y="189" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono,monospace" font-size="10">PLANNER</text>
        <text x="361" y="189" text-anchor="middle" fill="var(--ink-2)" font-family="JetBrains Mono,monospace" font-size="10">CODEX</text>`
    };

    return baseOpen + (artworks[key] || artworks.burnrate) + baseClose;
  }

  function arrowSvg() {
    return `<svg class="dir-arrow" width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  function buildCard(project, index) {
    const num = String(index + 1).padStart(2, '0');
    const mediaHtml = project.shot
      ? `<img src="${project.shot}" width="960" height="600" loading="lazy" decoding="async" alt="${project.altEn}" data-alt-ar="${project.altAr}" data-alt-en="${project.altEn}">`
      : renderArt(project.art);

    const kindHtml = project.latinKind
      ? `<span class="card-kind latin-mono">${project.kindEn}</span>`
      : `<span class="card-kind ${project.live ? 'card-kind-live' : ''}"><span data-l="ar">${project.kindAr}</span><span data-l="en">${project.kindEn}</span></span>`;

    const primaryLabelAr = project.live ? 'افتح التطبيق' : 'عرض على GitHub';
    const primaryLabelEn = project.live ? 'Open live app' : 'View on GitHub';

    const secondaryLink = project.secondaryUrl
      ? `<a class="card-link-muted" href="${project.secondaryUrl}" target="_blank" rel="noopener noreferrer"><span data-l="ar">${project.secondaryLabelAr}</span><span data-l="en">${project.secondaryLabelEn}</span> ${arrowSvg()}</a>`
      : '';

    const article = document.createElement('details');
    article.className = 'project-card';
    article.dataset.project = project.id;
    article.dataset.cats = project.categories.join(',');
    const summaryAr = project.summaryAr || project.descAr;
    const summaryEn = project.summaryEn || project.descEn;
    article.innerHTML = `
      <summary class="card-summary">
        <h3 class="card-title ${project.ltrTitle ? 'card-title-ltr' : ''}">${project.title}</h3>
        <span class="card-desc"><span data-l="ar">${summaryAr}</span><span data-l="en">${summaryEn}</span></span>
        <span class="disclosure-indicator" aria-hidden="true">+</span>
      </summary>
      <div class="card-details">
      <div class="card-media">
        ${mediaHtml}
        <span class="card-index" aria-hidden="true">${num}</span>
      </div>
      <div class="card-body">
        <div class="card-meta-row">
          ${kindHtml}
          ${project.license ? `<span class="card-kind"><span data-l="ar">مفتوح المصدر · ${project.license}</span><span data-l="en">Open source · ${project.license}</span></span>` : ""}
          ${project.archived ? `<span class="card-kind"><span data-l="ar">مؤرشف</span><span data-l="en">Archived</span></span>` : ""}
        </div>
        <p class="card-desc">
          <span data-l="ar">${project.descAr}</span>
          <span data-l="en">${project.descEn}</span>
        </p>
        <div class="card-links">
          <a class="card-link-primary" href="${project.url}" target="_blank" rel="noopener noreferrer">
            <span data-l="ar">${primaryLabelAr}</span>
            <span data-l="en">${primaryLabelEn}</span>
            ${arrowSvg()}
          </a>
          ${secondaryLink}
        </div>
      </div>
      </div>
    `;
    return article;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const $ = (sel, scope = document) => scope.querySelector(sel);
    const $$ = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));

    const storage = {
      get(key) {
        try { return localStorage.getItem(key); } catch { return null; }
      },
      set(key, value) {
        try { localStorage.setItem(key, value); } catch {}
      }
    };

    // Dynamic footer year
    const yearEl = $('#year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // Render flagship ReelVet visual
    const reelvetArtHost = $('#reelvet-art');
    if (reelvetArtHost) {
      reelvetArtHost.innerHTML = renderArt('reelvet');
    }

    // Render the selected projects into the filterable grid
    const grid = $('#projects-grid');
    if (grid) {
      const frag = document.createDocumentFragment();
      PROJECTS.forEach((p, idx) => frag.appendChild(buildCard(p, idx)));
      grid.appendChild(frag);
    }

    const menu = $('#menu-toggle');
    const nav = $('#primary-nav');
    const closeMenu = () => menu.setAttribute('aria-expanded', 'false');
    menu.addEventListener('click', () => {
      menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
    });
    document.addEventListener('click', (event) => {
      if (!menu.contains(event.target) && (!nav.contains(event.target) || event.target.closest('a'))) closeMenu();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        menu.focus();
      }
    });
    window.matchMedia('(min-width: 860px)').addEventListener('change', closeMenu);

    // Filter state & counts

    const filterButtons = $$('.filter-btn');
    const filterStatus = $('#filter-status');
    filterButtons.forEach(btn => { const key = btn.dataset.filter; btn.querySelector(".filter-count").textContent = PROJECTS.filter(p => key === "all" || p.categories.includes(key)).length; });

    function updateFilterStatus(visibleCount) {
      if (!filterStatus) return;
      const total = PROJECTS.length;
      const isAr = root.lang === 'ar';
      filterStatus.textContent = isAr
        ? `يعرض ${visibleCount} من ${total} مشروع`
        : `Showing ${visibleCount} of ${total} projects`;
    }

    function applyFilter(filterKey) {
      let shown = 0;
      $$('.project-card', grid).forEach((card) => {
        const cats = (card.dataset.cats || '').split(',');
        const visible = filterKey === 'all' || cats.includes(filterKey);
        card.classList.toggle('is-hidden', !visible);
        if (visible) {
          shown += 1;
        }
      });

      filterButtons.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.filter === filterKey));
      });
      updateFilterStatus(shown);
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.filter || 'all'));
    });

    // Language switcher (English LTR default, Arabic RTL toggle)
    const titles = {
      ar: 'محمد السراي | مطوّر ذكاء اصطناعي',
      en: 'Mohammed Al-Saray | AI Developer'
    };
    const langBtn = $('#lang-toggle');

    function syncImageAlts(lang) {
      $$('img[data-alt-ar]').forEach((img) => {
        img.alt = lang === 'ar' ? img.dataset.altAr : img.dataset.altEn;
      });
    }

    function setLang(lang) {
      const safeLang = lang === 'ar' ? 'ar' : 'en';
      root.lang = safeLang;
      root.dir = safeLang === 'ar' ? 'rtl' : 'ltr';
      document.title = titles[safeLang];
      syncImageAlts(safeLang);

      if (langBtn) {
        langBtn.textContent = safeLang === 'ar' ? 'EN' : 'عربي';
        langBtn.lang = safeLang === 'ar' ? 'en' : 'ar';
        langBtn.setAttribute(
          'aria-label',
          safeLang === 'ar' ? 'Switch language to English' : 'التبديل إلى اللغة العربية'
        );
      }

      const visibleCards = grid ? $$('.project-card:not(.is-hidden)', grid).length : PROJECTS.length;
      updateFilterStatus(visibleCards);
    }

    const urlLang = new URLSearchParams(location.search).get('lang');
    const savedLang = storage.get('lang');
    setLang(urlLang === 'en' || urlLang === 'ar' ? urlLang : (savedLang || 'en'));

    if (langBtn) {
      langBtn.addEventListener('click', () => {
        const next = root.lang === 'ar' ? 'en' : 'ar';
        setLang(next);
        storage.set('lang', next);
      });
    }

    // Theme switcher (Dark default + Light theme)
    const themeBtn = $('#theme-toggle');
    const themeMeta = $('meta[name="theme-color"]');

    function applyTheme(theme) {
      const safeTheme = theme === 'light' ? 'light' : 'dark';
      root.dataset.theme = safeTheme;
      if (themeMeta) {
        themeMeta.setAttribute('content', safeTheme === 'light' ? '#f5f2ea' : '#0b0b0d');
      }
      if (themeBtn) {
        themeBtn.setAttribute('aria-pressed', String(safeTheme === 'light'));
        themeBtn.setAttribute(
          'aria-label',
          safeTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
        );
      }
    }

    applyTheme(storage.get('theme') || root.dataset.theme || 'dark');

    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const next = root.dataset.theme === 'light' ? 'dark' : 'light';
        applyTheme(next);
        storage.set('theme', next);
        paintAccent();
      });
    }

    // Accent color is independent of the page theme and stays in this browser.
    const accentToggle = $('#accent-toggle');
    const accentDialog = $('#accent-dialog');
    const accentPicker = $('#accent-picker');
    const presets = $$('[data-accent]', accentDialog);
    const accentKey = 'portfolio.accent.v1';
    const accentPattern = /^#[0-9a-f]{6}$/;
    let accentChoice = storage.get(accentKey) || '';

    function channelLuminance(rgb) {
      const linear = rgb.map(value => {
        const s = value / 255;
        return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
    }

    function paintAccent() {
      const isLight = root.dataset.theme === 'light';
      const fallback = isLight ? '#c84312' : '#ff6b35';
      const active = accentPattern.test(accentChoice);
      accentPicker.value = active ? accentChoice : fallback;
      presets.forEach(btn => btn.setAttribute('aria-pressed', String(active && btn.dataset.accent === accentChoice)));
      const keys = ['--accent', '--accent-ink', '--accent-soft', '--accent-border', '--hero-glow'];
      if (!active) {
        keys.forEach(key => root.style.removeProperty(key));
        return;
      }
      const source = accentChoice.slice(1).match(/../g).map(hex => parseInt(hex, 16));
      const background = isLight ? [245, 242, 234] : [28, 28, 35];
      const luma = channelLuminance(background);
      const contrast = color => {
        const other = channelLuminance(color);
        return (Math.max(other, luma) + 0.05) / (Math.min(other, luma) + 0.05);
      };
      let rgb = source;
      const target = isLight ? 0 : 255;
      for (let i = 1; contrast(rgb) < 4.5 && i <= 100; i += 1) {
        rgb = source.map(v => Math.round(v + (target - v) * i / 100));
      }
      const fill = rgb.join(', ');
      const ink = channelLuminance(rgb) > 0.179 ? '#000000' : '#ffffff';
      [`rgb(${fill})`, ink, `rgba(${fill}, 0.14)`, `rgba(${fill}, 0.38)`, `rgba(${fill}, 0.11)`]
        .forEach((v, i) => root.style.setProperty(keys[i], v));
    }

    function chooseAccent(value) {
      accentChoice = accentPattern.test(value) ? value : '';
      storage.set(accentKey, accentChoice);
      paintAccent();
    }

    if (typeof accentDialog.showModal === 'function') {
      accentToggle.hidden = false;
      accentToggle.addEventListener('click', () => accentDialog.showModal());
      accentDialog.addEventListener('close', () => accentToggle.focus());
    }
    presets.forEach(btn => btn.addEventListener('click', () => chooseAccent(btn.dataset.accent)));
    accentPicker.addEventListener('input', () => chooseAccent(accentPicker.value));
    $('#accent-reset').addEventListener('click', () => chooseAccent(''));
    paintAccent();

    // Copy install commands for ReelVet
    const copyBtn = $('#copy-reelvet');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const commands = [
          'claude plugin marketplace add mohammed-saray/reelvet',
          'claude plugin install reelvet@reelvet'
        ].join('\n');
        try {
          await navigator.clipboard.writeText(commands);
          copyBtn.classList.add('is-copied');
          copyBtn.textContent = 'Copied';
          setTimeout(() => {
            copyBtn.classList.remove('is-copied');
            copyBtn.textContent = 'Copy';
          }, 1800);
        } catch {
          copyBtn.textContent = 'Copy';
        }
      });
    }

    // Sticky header border on scroll
    const header = $('#site-header');
    const onScroll = () => {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 10);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Active nav highlight via IntersectionObserver
    const navLinks = $$('.site-nav .nav-link');
    const sections = ['featured', 'projects', 'about', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length && navLinks.length) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          });
        },
        { rootMargin: '-32% 0px -55% 0px' }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    }

    // Scroll reveal motion (progressive, respecting prefers-reduced-motion)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealEls = $$('.reveal');

    function revealInViewport() {
      const limit = window.innerHeight * 1.04;
      revealEls.forEach((el) => {
        if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top <= limit) {
          el.classList.add('is-visible');
        }
      });
    }

    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      root.classList.add('has-reveal');
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          });
        },
        { rootMargin: '0px 0px 40px 0px', threshold: 0.01 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
      revealInViewport();
      window.addEventListener('scroll', revealInViewport, { passive: true });
      window.addEventListener('hashchange', () => setTimeout(revealInViewport, 80));
    }

    applyFilter('all');
  });
})();
