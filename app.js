/* ==========================================================================
   Mohammed Al-Saray / محمد السراي — Portfolio Launcher v3
   Lightweight Vanilla JS · Zero dependencies · Accessible · Reduced-motion aware
   Shared across index.html and dedicated /projects/* project pages
   ========================================================================== */

(() => {
  'use strict';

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
        <rect x="200" y="118" width="80" height="64" rx="12" fill="var(--accent)"/>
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
        <text x="361" y="189" text-anchor="middle" fill="var(--ink-2)" font-family="JetBrains Mono,monospace" font-size="10">CODEX</text>`,

      'm7ai-cut': `
        <rect x="44" y="54" width="392" height="192" rx="14" fill="var(--art-surface)" stroke="var(--art-stroke)" stroke-width="1.5"/>
        <rect x="68" y="92" width="128" height="34" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
        <rect x="212" y="92" width="200" height="34" rx="8" fill="var(--art-bg)" stroke="var(--art-stroke)" stroke-width="1.3"/>
        <rect x="68" y="144" width="214" height="34" rx="8" fill="var(--art-bg)" stroke="var(--art-stroke)" stroke-width="1.3"/>
        <rect x="298" y="144" width="114" height="34" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
        <rect x="68" y="196" width="344" height="22" rx="6" fill="var(--art-faint)"/>
        <line x1="204" y1="70" x2="204" y2="232" stroke="var(--accent)" stroke-width="2.2"/>
        <polygon points="196,68 212,68 204,80" fill="var(--accent)"/>`,

      'aec-model-bridge': `
        <rect x="44" y="72" width="136" height="156" rx="14" fill="var(--art-surface)" stroke="var(--art-stroke)" stroke-width="1.5"/>
        <text x="112" y="144" text-anchor="middle" fill="var(--ink)" font-family="JetBrains Mono,monospace" font-size="12" font-weight="600">AI AGENT</text>
        <text x="112" y="168" text-anchor="middle" fill="var(--ink-2)" font-family="JetBrains Mono,monospace" font-size="10">PROMPTS</text>
        <path d="M180 150 H298" stroke="var(--accent)" stroke-width="2.2" stroke-dasharray="6 5"/>
        <circle cx="239" cy="150" r="18" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
        <rect x="298" y="72" width="138" height="156" rx="14" fill="var(--art-surface)" stroke="var(--accent)" stroke-width="1.8"/>
        <polygon points="367,104 405,124 367,144 329,124" stroke="var(--accent)" stroke-width="1.8" fill="var(--accent-soft)"/>
        <path d="M329 124 V168 L367 188 L405 168 V124" stroke="var(--ink)" stroke-width="1.6" fill="none"/>
        <text x="367" y="212" text-anchor="middle" fill="var(--ink-2)" font-family="JetBrains Mono,monospace" font-size="10">REVIT MODEL</text>`
    };

    return baseOpen + (artworks[key] || artworks.burnrate) + baseClose;
  }

  /* Subtle pointer-responsive magnification for labels & headings (fine pointers only) */
  function initPointerMagnification(reducedMotion) {
    if (reducedMotion) return;
    const fineHover = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!fineHover.matches) return;

    const scopes = Array.from(document.querySelectorAll('[data-mag-scope]'));
    if (!scopes.length) return;

    const RADIUS = 160;

    function resetTargets(targets) {
      targets.forEach((el) => {
        el.style.setProperty('--ptr-scale', '1');
      });
    }

    scopes.forEach((scope) => {
      const targets = Array.from(scope.querySelectorAll('[data-mag-target]'));
      if (!targets.length) return;

      let rafId = 0;
      let lastX = 0;
      let lastY = 0;

      function update() {
        rafId = 0;
        targets.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) {
            el.style.setProperty('--ptr-scale', '1');
            return;
          }

          const cx = rect.left + rect.width * 0.5;
          const cy = rect.top + rect.height * 0.5;
          const dist = Math.hypot(lastX - cx, lastY - cy);

          if (dist < RADIUS) {
            const maxScale = parseFloat(el.dataset.magMax || '1.12');
            const linear = 1 - dist / RADIUS;
            const eased = linear * linear * (3 - 2 * linear);
            const scale = 1 + (maxScale - 1) * eased;
            el.style.setProperty('--ptr-scale', scale.toFixed(4));
          } else {
            el.style.setProperty('--ptr-scale', '1');
          }
        });
      }

      scope.addEventListener('pointermove', (e) => {
        if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
        lastX = e.clientX;
        lastY = e.clientY;
        if (!rafId) rafId = requestAnimationFrame(update);
      }, { passive: true });

      scope.addEventListener('pointerleave', () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        resetTargets(targets);
      });

      window.addEventListener('blur', () => resetTargets(targets));
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) resetTargets(targets);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const $ = (sel, scope = document) => scope.querySelector(sel);
    const $$ = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));

    const storage = {
      get(key) { try { return localStorage.getItem(key); } catch { return null; } },
      set(key, value) { try { localStorage.setItem(key, value); } catch {} }
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Footer year
    const yearEl = $('#year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // Hydrate any inline SVG art slots on project pages
    $$('[data-art-slot]').forEach((slot) => {
      slot.innerHTML = renderArt(slot.dataset.artSlot);
    });

    // Pointer-responsive text magnification (fine pointers + motion allowed)
    initPointerMagnification(reducedMotion);

    // Launcher category filter controls
    const launcherGrid = $('#launcher-grid');
    const appTiles = launcherGrid ? $$('.app-tile', launcherGrid) : [];
    const filterButtons = $$('.filter-btn');
    const filterStatus = $('#filter-status');

    function updateFilterStatus(visibleCount) {
      if (!filterStatus || !appTiles.length) return;
      const total = appTiles.length;
      if (visibleCount === total) {
        filterStatus.textContent = '';
        return;
      }
      filterStatus.textContent = root.lang === 'ar'
        ? `يعرض ${visibleCount} من ${total} مشروع`
        : `Showing ${visibleCount} of ${total} projects`;
    }

    function applyFilter(filterKey) {
      if (!launcherGrid) return;
      let shown = 0;
      appTiles.forEach((tile) => {
        const cats = (tile.dataset.cats || '').split(',');
        const visible = filterKey === 'all' || cats.includes(filterKey);
        tile.classList.toggle('is-hidden', !visible);
        if (visible) shown += 1;
      });
      filterButtons.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.filter === filterKey));
      });
      updateFilterStatus(shown);
    }

    if (launcherGrid && filterButtons.length) {
      filterButtons.forEach((btn) => {
        const key = btn.dataset.filter || 'all';
        const countEl = $('.filter-count', btn);
        if (countEl) {
          countEl.textContent = String(
            appTiles.filter((t) => key === 'all' || (t.dataset.cats || '').split(',').includes(key)).length
          );
        }
        btn.addEventListener('click', () => applyFilter(key));
      });
    }

    // Mobile navigation menu
    const menu = $('#menu-toggle');
    const nav = $('#primary-nav');
    if (menu && nav) {
      const closeMenu = () => {
        menu.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      };
      menu.addEventListener('click', () => {
        const next = menu.getAttribute('aria-expanded') !== 'true';
        menu.setAttribute('aria-expanded', String(next));
        nav.classList.toggle('is-open', next);
      });
      document.addEventListener('click', (event) => {
        if (!menu.contains(event.target) && (!nav.contains(event.target) || event.target.closest('a'))) {
          closeMenu();
        }
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
          closeMenu();
          menu.focus();
        }
      });
      window.matchMedia('(min-width: 860px)').addEventListener('change', closeMenu);
    }

    // Language switcher (bilingual AR RTL / EN LTR across all pages)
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

      const bodyTitle = safeLang === 'ar' ? document.body.dataset.titleAr : document.body.dataset.titleEn;
      if (bodyTitle) document.title = bodyTitle;
      syncImageAlts(safeLang);

      if (langBtn) {
        langBtn.textContent = safeLang === 'ar' ? 'EN' : 'عربي';
        langBtn.lang = safeLang === 'ar' ? 'en' : 'ar';
        langBtn.setAttribute(
          'aria-label',
          safeLang === 'ar' ? 'Switch language to English' : 'التبديل إلى اللغة العربية'
        );
      }

      if (launcherGrid) {
        const visibleCount = $$('.app-tile:not(.is-hidden)', launcherGrid).length;
        updateFilterStatus(visibleCount);
      }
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

    // Theme switcher
    const themeBtn = $('#theme-toggle');
    const themeMeta = $('meta[name="theme-color"]');

    function applyTheme(theme) {
      const safeTheme = theme === 'light' ? 'light' : 'dark';
      root.dataset.theme = safeTheme;
      if (themeMeta) {
        themeMeta.setAttribute('content', safeTheme === 'light' ? '#f6f6f3' : '#0a0b0f');
      }
      if (themeBtn) {
        themeBtn.setAttribute('aria-pressed', String(safeTheme === 'light'));
        themeBtn.setAttribute(
          'aria-label',
          safeTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
        );
      }
    }

    const initialTheme = storage.get('theme') || root.dataset.theme || 'dark';
    applyTheme(initialTheme);

    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const next = root.dataset.theme === 'light' ? 'dark' : 'light';
        applyTheme(next);
        storage.set('theme', next);
      });
    }

    // Interactive steppers / tabs on project case study pages
    $$('[data-stepper]').forEach((stepper) => {
      const tabs = $$('[role="tab"]', stepper);
      const panels = $$('[role="tabpanel"]', stepper);

      function activate(tab) {
        const targetId = tab.getAttribute('aria-controls');
        tabs.forEach((t) => {
          const isSelected = t === tab;
          t.setAttribute('aria-selected', String(isSelected));
          t.tabIndex = isSelected ? 0 : -1;
        });
        panels.forEach((p) => {
          p.hidden = p.id !== targetId;
        });
      }

      tabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => activate(tab));
        tab.addEventListener('keydown', (e) => {
          const isRtl = root.dir === 'rtl';
          let nextIdx = -1;
          if (e.key === 'ArrowRight') nextIdx = (idx + (isRtl ? -1 : 1) + tabs.length) % tabs.length;
          if (e.key === 'ArrowLeft') nextIdx = (idx + (isRtl ? 1 : -1) + tabs.length) % tabs.length;
          if (e.key === 'Home') nextIdx = 0;
          if (e.key === 'End') nextIdx = tabs.length - 1;
          if (nextIdx >= 0) {
            e.preventDefault();
            activate(tabs[nextIdx]);
            tabs[nextIdx].focus();
          }
        });
      });
    });

    // Copy buttons (e.g. ReelVet install commands)
    $$('[data-copy-text]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const text = btn.dataset.copyText || '';
        const original = btn.textContent;
        try {
          await navigator.clipboard.writeText(text);
          btn.classList.add('is-copied');
          btn.textContent = root.lang === 'ar' ? 'تم النسخ' : 'Copied';
          setTimeout(() => {
            btn.classList.remove('is-copied');
            btn.textContent = original;
          }, 1800);
        } catch {
          btn.textContent = original;
        }
      });
    });

    // Sticky header border
    const header = $('#site-header');
    const onScroll = () => {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 10);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Active nav highlight on home page
    const navLinks = $$('.site-nav .nav-link');
    const sections = ['apps', 'about', 'contact']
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

    // Progressive scroll reveal
    const revealEls = $$('.reveal');
    function revealInViewport() {
      const limit = window.innerHeight * 1.05;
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

    if (launcherGrid) applyFilter('all');
  });
})();

// Reading guide: locate the rendered text line beneath a precise pointer.
document.addEventListener('DOMContentLoaded', () => {
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const selector = '.launcher-subtitle,.case-lead,.case-panel p,.about-copy p:not(.sec-eyebrow),.about-text p,.stepper-panel p';
  for (const paragraph of document.querySelectorAll(selector)) {
    let pending = 0;
    let y = 0;
    paragraph.classList.add('reading-guide');
    function clear() {
      if (pending) cancelAnimationFrame(pending);
      pending = 0;
      paragraph.classList.remove('is-reading');
    }
    function draw() {
      pending = 0;
      if (!fine.matches) return clear();
      const box = paragraph.getBoundingClientRect();
      if (!box.width || !box.height || !paragraph.offsetWidth) return clear();
      const scale = box.width / paragraph.offsetWidth;
      const range = document.createRange();
      const walker = document.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT);
      const fragments = [];
      while (walker.nextNode()) {
        if (!walker.currentNode.textContent.trim()) continue;
        range.selectNodeContents(walker.currentNode);
        for (const rect of range.getClientRects()) {
          if (rect.width > 0 && rect.height > 0) fragments.push(rect);
        }
      }
      if (!fragments.length) return clear();
      // Find the nearest rendered text baseline, then join all bidi fragments on that line.
      const closest = fragments.reduce((best, rect) =>
        Math.abs((rect.top + rect.bottom) / 2 - y) < Math.abs((best.top + best.bottom) / 2 - y) ? rect : best);
      const center = (closest.top + closest.bottom) / 2;
      const line = fragments.filter(rect => Math.abs((rect.top + rect.bottom) / 2 - center) < Math.max(4, closest.height * .35));
      const left = Math.max(box.left, Math.min(...line.map(rect => rect.left)));
      const right = Math.min(box.right, Math.max(...line.map(rect => rect.right)));
      const bottom = Math.min(box.bottom, Math.max(...line.map(rect => rect.bottom)) + 2);
      paragraph.style.setProperty('--reading-x', ((left - box.left) / scale) + 'px');
      paragraph.style.setProperty('--reading-y', ((bottom - box.top) / scale) + 'px');
      paragraph.style.setProperty('--reading-w', ((right - left) / scale) + 'px');
      paragraph.classList.add('is-reading');
    }
    paragraph.addEventListener('pointermove', event => {
      if (!fine.matches || event.pointerType === 'touch') return clear();
      y = event.clientY;
      if (!pending) pending = requestAnimationFrame(draw);
    }, {passive:true});
    paragraph.addEventListener('pointerleave', clear);
    paragraph.addEventListener('pointercancel', clear);
  }
});
