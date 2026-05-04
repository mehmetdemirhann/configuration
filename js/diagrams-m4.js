/* ═══════════════════════════════════════════
   Madde 4 — CCB Algorithm, War Room & F-35
   ═══════════════════════════════════════════ */

Object.assign(Diagrams, {

  /* ─── CCB Algorithm Diagram ─── */
  createCCBAlgorithm(containerId, data) {
    const c = document.getElementById(containerId);
    if (!c) return;
    c.innerHTML = `
      <div class="flowchart-container reveal" style="border: 1px solid #222; border-radius: 12px; overflow: hidden; background: #050505;">
        <div class="flowchart-container__title" style="display: flex; justify-content: space-between; align-items: center; padding: 15px 20px; background: #111; border-bottom: 1px solid #222;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
            <span style="color: #eee; font-weight: 500;">${data.title}</span>
          </div>
          <button id="${containerId}-play" title="Simülasyonu Başlat" style="background: transparent; border: 1px solid #444; color: #aaa; width: 32px; height: 32px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.3s;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </button>
        </div>
        <div class="flowchart" style="overflow-x:auto; padding: 20px;">${this._buildCCBSVG()}</div>
      </div>
    `;

    if (typeof gsap !== 'undefined') {
      const btn = document.getElementById(`${containerId}-play`);
      let isPlaying = false;

      btn.addEventListener('mouseenter', () => { if (!isPlaying) { btn.style.borderColor = '#eee'; btn.style.color = '#fff'; } });
      btn.addEventListener('mouseleave', () => { if (!isPlaying) { btn.style.borderColor = '#444'; btn.style.color = '#aaa'; } });

      btn.addEventListener('click', () => {
        if (isPlaying) return;
        isPlaying = true;
        btn.style.opacity = '0.5';

        // Reset all nodes
        gsap.set('.ccb-node', { stroke: '#444', fill: '#111' });
        gsap.set('.ccb-path', { stroke: '#555', strokeWidth: 1.5 });

        const tl = gsap.timeline({ onComplete: () => { isPlaying = false; btn.style.opacity = '1'; } });

        // Step 1: Input
        tl.to('#ccb-n1', { stroke: '#4a8aff', fill: 'rgba(74,138,255,0.1)', duration: 0.5 })
          .to('#ccb-p1', { stroke: '#4a8aff', duration: 0.3 });

        // Step 2: Stakeholders
        tl.to('#ccb-n2', { stroke: '#4a8aff', fill: 'rgba(74,138,255,0.1)', duration: 0.5 })
          .to('#ccb-p2', { stroke: '#4a8aff', duration: 0.3 });

        // Step 3: Impact
        tl.to('#ccb-n3', { stroke: '#4a8aff', fill: 'rgba(74,138,255,0.1)', duration: 0.5 })
          .to('#ccb-p3', { stroke: '#4a8aff', duration: 0.3 });

        // Step 4: Decision Diamond
        tl.to('#ccb-n4', { stroke: '#bfbf6a', fill: 'rgba(191,191,106,0.1)', duration: 0.5 })
          .to('#ccb-p4-yes', { stroke: '#4a8a5a', duration: 0.3 }, '+=0.5'); // Simulating YES path

        // Step 5: CCB Approval
        tl.to('#ccb-n5', { stroke: '#4a8a5a', fill: 'rgba(74,138,90,0.1)', duration: 0.5 })
          .to('#ccb-p5', { stroke: '#4a8a5a', duration: 0.3 })
          .to('#ccb-p6', { stroke: '#4a8a5a', duration: 0.3 });

        // Step 6: Final Output
        tl.to('#ccb-n6', { stroke: '#6abf7a', fill: 'rgba(106,191,122,0.2)', scale: 1.05, transformOrigin: "center", duration: 0.5, yoyo: true, repeat: 1 });
      });
    }
  },

  _buildCCBSVG() {
    return `<svg viewBox='0 0 780 540' xmlns='http://www.w3.org/2000/svg'>
      <defs>
        <marker id='ca' markerWidth='8' markerHeight='8' refX='7' refY='4' orient='auto'><polygon points='0,1 8,4 0,7' fill='#666'/></marker>
        <marker id='cag' markerWidth='8' markerHeight='8' refX='7' refY='4' orient='auto'><polygon points='0,1 8,4 0,7' fill='#4a8a5a'/></marker>
        <marker id='cay' markerWidth='8' markerHeight='8' refX='7' refY='4' orient='auto'><polygon points='0,1 8,4 0,7' fill='#8a8a4a'/></marker>
      </defs>

      <!-- INPUT -->
      <rect id='ccb-n1' class='ccb-node' x='290' y='20' width='200' height='48' rx='24' fill='#1a1a1a' stroke='#444' stroke-width='2'/>
      <text x='390' y='40' text-anchor='middle' font-size='11' fill='#ccc' font-weight='700'>Δ Değişiklik Talebi</text>
      <text x='390' y='56' text-anchor='middle' font-size='8' fill='#666' font-family='monospace'>Change Request</text>
      <line id='ccb-p1' class='ccb-path' x1='390' y1='68' x2='390' y2='105' stroke='#555' stroke-width='1.5' marker-end='url(#ca)'/>

      <!-- STAKEHOLDERS -->
      <rect id='ccb-n2' class='ccb-node' x='270' y='110' width='240' height='46' rx='6' fill='#111' stroke='#444' stroke-width='1.5'/>
      <text x='390' y='130' text-anchor='middle' font-size='10' fill='#aaa' font-weight='600'>Paydaş Belirleme (S)</text>
      <text x='390' y='147' text-anchor='middle' font-size='8' fill='#666'>Yazılım · Donanım · Üretim · Satın Alma</text>
      <line id='ccb-p2' class='ccb-path' x1='390' y1='156' x2='390' y2='193' stroke='#555' stroke-width='1.5' marker-end='url(#ca)'/>

      <!-- IMPACT -->
      <rect id='ccb-n3' class='ccb-node' x='250' y='198' width='280' height='46' rx='6' fill='#111' stroke='#444' stroke-width='1.5'/>
      <text x='390' y='218' text-anchor='middle' font-size='10' fill='#aaa' font-weight='600'>Toplam Etki Hesaplama</text>
      <text x='390' y='235' text-anchor='middle' font-size='8' fill='#666'>Etki = Maliyet + Takvim + Güvenlik + Performans</text>
      <line id='ccb-p3' class='ccb-path' x1='390' y1='244' x2='390' y2='283' stroke='#555' stroke-width='1.5' marker-end='url(#ca)'/>

      <!-- DECISION DIAMOND -->
      <polygon id='ccb-n4' class='ccb-node' points='390,288 500,340 390,392 280,340' fill='#111' stroke='#444' stroke-width='2'/>
      <text x='390' y='335' text-anchor='middle' font-size='10' fill='#ccc' font-weight='700'>Etki > Eşik</text>
      <text x='390' y='350' text-anchor='middle' font-size='9' fill='#888'>Değeri mi?</text>

      <!-- YES → CCB -->
      <line id='ccb-p4-yes' class='ccb-path' x1='500' y1='340' x2='620' y2='340' stroke='#555' stroke-width='1.5' marker-end='url(#cag)'/>
      <text x='558' y='330' text-anchor='middle' font-size='9' fill='#4a8a5a' font-weight='700'>EVET</text>
      <rect id='ccb-n5' class='ccb-node' x='625' y='308' width='145' height='64' rx='6' fill='#111' stroke='#444' stroke-width='1.5'/>
      <text x='697' y='334' text-anchor='middle' font-size='10' fill='#6abf7a' font-weight='700'>CCB Onayı</text>
      <text x='697' y='350' text-anchor='middle' font-size='8' fill='#4a8a5a'>Konfigürasyon</text>
      <text x='697' y='364' text-anchor='middle' font-size='8' fill='#4a8a5a'>Kontrol Kurulu</text>

      <!-- NO → RE -->
      <line id='ccb-p4-no' class='ccb-path' x1='280' y1='340' x2='160' y2='340' stroke='#555' stroke-width='1.5' marker-end='url(#cay)'/>
      <text x='220' y='330' text-anchor='middle' font-size='9' fill='#8a8a4a' font-weight='700'>HAYIR</text>
      <rect id='ccb-n5-alt' class='ccb-node' x='15' y='308' width='145' height='64' rx='6' fill='#111' stroke='#444' stroke-width='1.5'/>
      <text x='87' y='334' text-anchor='middle' font-size='10' fill='#bfbf6a' font-weight='700'>RE Onayı</text>
      <text x='87' y='350' text-anchor='middle' font-size='8' fill='#8a8a4a'>Sorumlu</text>
      <text x='87' y='364' text-anchor='middle' font-size='8' fill='#8a8a4a'>Mühendis</text>

      <!-- Merge lines to outputs -->
      <line id='ccb-p5' class='ccb-path' x1='697' y1='372' x2='697' y2='455' stroke='#555' stroke-width='1.2'/>
      <line id='ccb-p6' class='ccb-path' x1='697' y1='455' x2='390' y2='455' stroke='#555' stroke-width='1.2'/>
      <line x1='87' y1='372' x2='87' y2='455' stroke='#555' stroke-width='1.2'/>
      <line x1='87' y1='455' x2='390' y2='455' stroke='#555' stroke-width='1.2'/>
      <line id='ccb-p7' class='ccb-path' x1='390' y1='455' x2='390' y2='485' stroke='#555' stroke-width='1.5' marker-end='url(#ca)'/>

      <!-- 3 Outputs -->
      <rect id='ccb-n6' class='ccb-node' x='40' y='490' width='150' height='42' rx='6' fill='#111' stroke='#444' stroke-width='1.5'/>
      <text x='115' y='509' text-anchor='middle' font-size='11' fill='#6abf7a' font-weight='700'>✓ ONAYLA</text>
      <text x='115' y='524' text-anchor='middle' font-size='8' fill='#4a8a5a'>Değişikliği uygula</text>

      <rect x='315' y='490' width='150' height='42' rx='6' fill='#1a1a0d' stroke='#8a8a4a' stroke-width='1.5'/>
      <text x='390' y='509' text-anchor='middle' font-size='11' fill='#bfbf6a' font-weight='700'>⏸ ERTELE</text>
      <text x='390' y='524' text-anchor='middle' font-size='8' fill='#8a8a4a'>Daha fazla analiz</text>

      <rect x='590' y='490' width='150' height='42' rx='6' fill='#1a0d0d' stroke='#8a4a4a' stroke-width='1.5'/>
      <text x='665' y='509' text-anchor='middle' font-size='11' fill='#bf6a6a' font-weight='700'>✗ REDDET</text>
      <text x='665' y='524' text-anchor='middle' font-size='8' fill='#8a4a4a'>Talebi geri çevir</text>

      <line x1='390' y1='485' x2='115' y2='490' stroke='#555' stroke-width='1' stroke-dasharray='4 2'/>
      <line x1='390' y1='485' x2='390' y2='490' stroke='#555' stroke-width='1'/>
      <line x1='390' y1='485' x2='665' y2='490' stroke='#555' stroke-width='1' stroke-dasharray='4 2'/>

      <text x='20' y='270' font-size='8' fill='#444' font-family='monospace'>Madde 4.1 — Sorumluluk</text>
      <text x='530' y='270' font-size='8' fill='#444' font-family='monospace'>Madde 4.2 — Karar Makamı</text>
    </svg>`;
  },

  /* ─── War Room Animation ─── */
  createWarRoom(containerId, data) {
    const c = document.getElementById(containerId);
    if (!c) return;

    c.innerHTML = `
      <div class="animation-scene reveal" style="border-radius: 12px; overflow: hidden; border: 1px solid #2a2a2a; margin-top: 30px;">
        <div class="animation-scene__header" style="background: #111; padding: 15px 20px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #222;">
          <span class="animation-scene__title" style="font-size: 1.1rem; color: #eee; font-weight: 500;">
            <svg style="vertical-align: middle; margin-right: 8px;" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e0e0e0" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/></svg>
            ${data.title}
          </span>
          <div class="animation-scene__controls" style="display: flex; gap: 8px;">
            <!-- Minimal square icon buttons as requested -->
            <button class="animation-scene__btn" id="${containerId}-play" title="Oynat / Duraklat" style="width: 40px; height: 40px; background: #222; border: 1px solid #444; color: #fff; border-radius: 6px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </button>
            <button class="animation-scene__btn" id="${containerId}-reset" title="Sıfırla" style="width: 40px; height: 40px; background: #222; border: 1px solid #444; color: #fff; border-radius: 6px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
            </button>
          </div>
        </div>
        <div class="animation-scene__canvas" style="background: radial-gradient(circle at center, #151520 0%, #050505 100%); position: relative; width: 100%; padding-bottom: 60%;">
          <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;">
            ${this._buildWarRoomSVG()}
          </div>
        </div>
      </div>
    `;

    const playBtn = document.getElementById(`${containerId}-play`);
    const resetBtn = document.getElementById(`${containerId}-reset`);

    // Hover styles for new minimal buttons
    [playBtn, resetBtn].forEach(btn => {
      btn.addEventListener('mouseenter', () => btn.style.background = '#333');
      btn.addEventListener('mouseleave', () => btn.style.background = '#222');
    });

    let isPlaying = false;

    playBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      if (isPlaying) {
        // Pause Icon
        playBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>';
        playBtn.style.borderColor = '#4a8aff';
        playBtn.style.color = '#4a8aff';

        const tl = gsap.getById('war-room-anim');
        if (tl && tl.progress() > 0 && tl.progress() < 1) {
          tl.play();
        } else {
          this._startWarRoomAnim(playBtn);
        }
      } else {
        // Play Icon
        playBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
        playBtn.style.borderColor = '#444';
        playBtn.style.color = '#fff';
        const tl = gsap.getById('war-room-anim');
        if (tl) tl.pause();
      }
    });

    resetBtn.addEventListener('click', () => {
      isPlaying = false;
      playBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
      playBtn.style.borderColor = '#444';
      playBtn.style.color = '#fff';
      this._resetWarRoomAnim();
    });
  },

  _buildWarRoomSVG() {
    return `
    <svg viewBox="0 0 1000 600" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: 100%; display: block;">
      <defs>
        <radialGradient id="tableGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#2a2a4e" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#000" stop-opacity="0"/>
        </radialGradient>
        <filter id="wr-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id="wr-shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#000" flood-opacity="0.8"/>
        </filter>
      </defs>

      <!-- Background Glow -->
      <ellipse cx="500" cy="300" rx="450" ry="250" fill="url(#tableGlow)"/>

      <!-- The Table (Sleeker design) -->
      <ellipse cx="500" cy="300" rx="260" ry="130" fill="#080808" stroke="#1c1c1c" stroke-width="8" filter="url(#wr-shadow)"/>
      <ellipse cx="500" cy="300" rx="240" ry="115" fill="none" stroke="#222" stroke-width="2"/>
      <ellipse cx="500" cy="300" rx="200" ry="90" fill="none" stroke="#1a1a1a" stroke-width="1.5" stroke-dasharray="6 8"/>

      <!-- 4 Team Members -->
      <!-- Top: Yazılım Lideri -->
      <g class="wr-member" id="wr-soft" transform="translate(500, 60)">
        <circle cx="0" cy="0" r="40" fill="#111" stroke="#333" stroke-width="3" filter="url(#wr-shadow)"/>
        <text x="0" y="8" text-anchor="middle" font-size="24">💻</text>
        <rect x="-65" y="-70" width="130" height="24" rx="4" fill="#0a0a0a" stroke="#222"/>
        <text x="0" y="-53" text-anchor="middle" font-size="12" fill="#aaa" font-family="monospace">Yazılım Lideri</text>
        
        <g class="wr-bubble" id="wr-bubble-soft" opacity="0" transform="translate(60, -20)">
          <path d="M0,20 Q-10,20 -25,30 Q-5,15 0,10" fill="rgba(15,20,25,0.95)"/>
          <rect x="0" y="-20" width="160" height="40" rx="6" fill="rgba(15,20,25,0.95)" stroke="#4a8a5a" stroke-width="1.5"/>
          <text x="80" y="5" text-anchor="middle" font-size="14" fill="#ddd">Sistem Onaylı ✓</text>
        </g>
      </g>

      <!-- Bottom: Konfigürasyon Yöneticisi (Risk Hakemi) -->
      <g class="wr-member" id="wr-cm" transform="translate(500, 540)">
        <circle cx="0" cy="0" r="45" fill="#1a1a1a" stroke="#fff" stroke-width="3" filter="url(#wr-shadow)"/>
        <text x="0" y="12" text-anchor="middle" font-size="28">⚖️</text>
        <rect x="-80" y="55" width="160" height="36" rx="4" fill="#111" stroke="#fff"/>
        <text x="0" y="70" text-anchor="middle" font-size="13" fill="#fff" font-weight="bold">Konf. Yöneticisi</text>
        <text x="0" y="84" text-anchor="middle" font-size="11" fill="#888" font-family="monospace">(Risk Hakemi)</text>
        
        <g class="wr-bubble" id="wr-bubble-cm" opacity="0" transform="translate(70, -60)">
          <path d="M0,50 Q-10,45 -25,40 Q-5,35 0,30" fill="rgba(15,20,25,0.95)"/>
          <rect x="0" y="0" width="180" height="55" rx="6" fill="rgba(15,20,25,0.95)" stroke="#fff" stroke-width="1.5"/>
          <text x="90" y="22" text-anchor="middle" font-size="14" fill="#fff" font-weight="bold">Değerlendiriliyor...</text>
          <text x="90" y="40" text-anchor="middle" font-size="12" fill="#aaa">Etkiler analiz ediliyor</text>
        </g>
      </g>

      <!-- Left: Güvenlik Mühendisi -->
      <g class="wr-member" id="wr-sec" transform="translate(130, 300)">
        <circle cx="0" cy="0" r="40" fill="#111" stroke="#333" stroke-width="3" filter="url(#wr-shadow)"/>
        <text x="0" y="10" text-anchor="middle" font-size="24">🛡️</text>
        <rect x="-65" y="50" width="130" height="24" rx="4" fill="#0a0a0a" stroke="#222"/>
        <text x="0" y="66" text-anchor="middle" font-size="12" fill="#aaa" font-family="monospace">Güvenlik Müh.</text>
        
        <g class="wr-bubble" id="wr-bubble-sec" opacity="0" transform="translate(-10, -85)">
          <path d="M80,55 Q70,60 50,75 Q75,60 80,50" fill="rgba(15,20,25,0.95)"/>
          <rect x="-20" y="0" width="160" height="40" rx="6" fill="rgba(15,20,25,0.95)" stroke="#4a8a5a" stroke-width="1.5"/>
          <text x="60" y="25" text-anchor="middle" font-size="14" fill="#ddd">Güvenlik Onaylı ✓</text>
        </g>
      </g>

      <!-- Right: Finans Uzmanı -->
      <g class="wr-member" id="wr-fin" transform="translate(870, 300)">
        <circle cx="0" cy="0" r="40" fill="#111" stroke="#333" stroke-width="3" filter="url(#wr-shadow)"/>
        <text x="0" y="10" text-anchor="middle" font-size="24">📊</text>
        <rect x="-65" y="50" width="130" height="24" rx="4" fill="#0a0a0a" stroke="#222"/>
        <text x="0" y="66" text-anchor="middle" font-size="12" fill="#aaa" font-family="monospace">Finans Uzmanı</text>
        
        <g class="wr-bubble" id="wr-bubble-fin" opacity="0" transform="translate(-130, -85)">
          <path d="M60,55 Q70,60 90,75 Q65,60 60,50" fill="rgba(15,20,25,0.95)"/>
          <rect x="0" y="0" width="160" height="40" rx="6" fill="rgba(15,20,25,0.95)" stroke="#bfbf6a" stroke-width="1.5"/>
          <text x="80" y="25" text-anchor="middle" font-size="14" fill="#ddd">Bütçe İçinde ⚠</text>
        </g>
      </g>

      <!-- Status Rays from members to table -->
      <line id="wr-ray-soft" x1="500" y1="120" x2="500" y2="220" stroke="#4a8a5a" stroke-width="4" stroke-dasharray="8 8" opacity="0"/>
      <line id="wr-ray-sec" x1="190" y1="300" x2="380" y2="300" stroke="#4a8a5a" stroke-width="4" stroke-dasharray="8 8" opacity="0"/>
      <line id="wr-ray-fin" x1="810" y1="300" x2="620" y2="300" stroke="#bfbf6a" stroke-width="4" stroke-dasharray="8 8" opacity="0"/>
      <line id="wr-ray-cm" x1="500" y1="480" x2="500" y2="380" stroke="#fff" stroke-width="4" stroke-dasharray="8 8" opacity="0"/>

      <!-- Digital Hologram (Change Request) -->
      <g id="wr-hologram" opacity="0" style="transform-origin: 500px 300px;">
        <rect x="410" y="240" width="180" height="120" rx="8" fill="rgba(10, 20, 35, 0.9)" stroke="#4a8aff" stroke-width="2" filter="url(#wr-glow)"/>
        <text x="500" y="270" text-anchor="middle" font-size="16" fill="#fff" font-weight="bold">CHANGE REQUEST</text>
        <text x="500" y="290" text-anchor="middle" font-size="12" fill="#8ab4f8">ID: CR-8842</text>
        <line x1="440" y1="305" x2="560" y2="305" stroke="#4a8aff" stroke-width="1.5" opacity="0.5"/>
        <line x1="440" y1="315" x2="520" y2="315" stroke="#4a8aff" stroke-width="1.5" opacity="0.5"/>
        <text id="wr-hologram-status" x="500" y="338" text-anchor="middle" font-size="13" fill="#aaa" font-weight="bold">ONAY BEKLİYOR</text>
      </g>

      <!-- Final Decision Overlay -->
      <g id="wr-final-decision" opacity="0" style="transform-origin: 500px 300px;">
        <circle cx="500" cy="300" r="110" fill="rgba(10, 30, 15, 0.95)" stroke="#4a8a5a" stroke-width="6" filter="url(#wr-glow)"/>
        <text x="500" y="295" text-anchor="middle" font-size="26" fill="#6abf7a" font-weight="bold">ONAYLANDI</text>
        <text x="500" y="325" text-anchor="middle" font-size="14" fill="#ccc">Baseline Güncellendi</text>
      </g>
    </svg>`;
  },

  _startWarRoomAnim(playBtn) {
    if (typeof gsap === 'undefined') return;

    const oldTl = gsap.getById('war-room-anim');
    if (oldTl) oldTl.kill();

    const tl = gsap.timeline({
      id: 'war-room-anim',
      onComplete: () => {
        if (playBtn) {
          playBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
          playBtn.style.borderColor = '#444';
          playBtn.style.color = '#fff';
        }
      }
    });

    // 1. Hologram pop in
    tl.to('#wr-hologram', { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.2)' });

    // 2. CM asks question
    tl.to('#wr-bubble-cm', { opacity: 1, y: -65, duration: 0.5 }, '+=0.5')
      .to('#wr-ray-cm', { opacity: 0.8, duration: 0.5 }, '<');

    // 3. Software Lead approves
    tl.to('#wr-bubble-soft', { opacity: 1, y: -25, duration: 0.5 }, '+=1')
      .to('#wr-ray-soft', { opacity: 0.9, duration: 0.5 }, '<')
      .to('#wr-soft circle', { stroke: '#4a8a5a', duration: 0.3 }, '<');

    // 4. Security Engineer approves
    tl.to('#wr-bubble-sec', { opacity: 1, y: -90, duration: 0.5 }, '+=1')
      .to('#wr-ray-sec', { opacity: 0.9, duration: 0.5 }, '<')
      .to('#wr-sec circle', { stroke: '#4a8a5a', duration: 0.3 }, '<');

    // 5. Finance expert warns but approves
    tl.to('#wr-bubble-fin', { opacity: 1, y: -90, duration: 0.5 }, '+=1')
      .to('#wr-ray-fin', { opacity: 0.9, duration: 0.5 }, '<')
      .to('#wr-fin circle', { stroke: '#bfbf6a', duration: 0.3 }, '<');

    // 6. CM decides
    tl.to('#wr-bubble-cm text:nth-child(2)', { textContent: 'Şartlar sağlandı.', duration: 0 }, '+=1')
      .to('#wr-bubble-cm text:nth-child(3)', { textContent: 'KARAR: ONAY', fill: '#6abf7a', fontStyle: 'normal', fontWeight: 'bold', duration: 0 }, '<')
      .to('#wr-bubble-cm rect', { stroke: '#6abf7a', duration: 0.3 }, '<')
      .to('#wr-cm circle', { stroke: '#4a8a5a', duration: 0.3 }, '<');

    // 7. Final Hologram state
    tl.to('#wr-hologram', { opacity: 0, scale: 0, duration: 0.5, ease: 'power2.in' }, '+=1')
      .to('#wr-final-decision', { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.5)' }, '+=0.1');
  },

  _resetWarRoomAnim() {
    const tl = gsap.getById('war-room-anim');
    if (tl) { tl.pause(); tl.seek(0); tl.kill(); }
    gsap.set(['#wr-hologram', '#wr-final-decision'], { opacity: 0, scale: 0 });
    gsap.set('#wr-bubble-cm', { opacity: 0, y: -60 });
    gsap.set('#wr-bubble-soft', { opacity: 0, y: -20 });
    gsap.set('#wr-bubble-sec', { opacity: 0, y: -85 });
    gsap.set('#wr-bubble-fin', { opacity: 0, y: -85 });
    gsap.set(['#wr-ray-soft', '#wr-ray-sec', '#wr-ray-fin', '#wr-ray-cm'], { opacity: 0 });
    gsap.set(['#wr-soft circle', '#wr-sec circle', '#wr-fin circle'], { stroke: '#333' });
    gsap.set('#wr-cm circle', { stroke: '#fff' });
    gsap.set('#wr-bubble-cm rect', { stroke: '#fff' });
    const cmText1 = document.querySelector('#wr-bubble-cm text:nth-child(2)');
    const cmText2 = document.querySelector('#wr-bubble-cm text:nth-child(3)');
    if (cmText1) cmText1.textContent = 'Değerlendiriliyor...';
    if (cmText2) { cmText2.textContent = 'Etkiler analiz ediliyor'; cmText2.setAttribute('fill', '#aaa'); cmText2.style.fontWeight = 'normal'; }
  },

  /* ─── F-35 Isometric Blueprint Visualization ─── */



  createF35Visualization(containerId, data) {
    const c = document.getElementById(containerId);
    if (!c) return;

    const partsData = [
      { id: 'SYS-RDR-81', title: 'AN/APG-81 AESA Radarı', lcn: 'F35-R-01-A', cat: 'missing', color: '#ff3333', status: 'KAYIP / EKSİK', rca: 'Aviyonik veri yolu haberleşme hatası, ana fiber optik omurga kopuğu.' },
      { id: 'ENG-F135-CR', title: 'F135 Turbofan Motor', lcn: 'F35-E-44-M', cat: 'missing', color: '#ff3333', status: 'KRİTİK EKSİK', rca: 'Sensör telemetri bağlantı hatası, O-ring çevresi kablo deformasyonu.' },
      { id: 'ACT-WB-02', title: 'Silah Bayı Aktüatörü', lcn: 'F35-W-22-B', cat: 'missing', color: '#ff3333', status: 'MADDE 4 İHLALİ', rca: 'Yetkisiz donanım tespiti, dijital imza sertifikasının ALIS ile eşleşmemesi.' },
      { id: 'SN-DAS-04', title: 'DAS Sensörü', lcn: 'F35-S-10-X', cat: 'approved', color: '#00f3ff', status: 'DOĞRULANDI', rca: 'Lojistik ağ ile birebir eşleşme, son kalibrasyon toleranslar dahilinde.' },
      { id: 'PNL-WING-R', title: 'CNI Haberleşme Sistemi', lcn: 'F35-C-88-R', cat: 'approved', color: '#00f3ff', status: 'DOĞRULANDI', rca: 'Haberleşme panelleri spektlere uygun.' },
      { id: 'LND-GR-R', title: 'İniş Takımı Dikmesi', lcn: 'F35-L-88-G', cat: 'supply', color: '#ffb700', status: 'TEDARİK SAPMASI', rca: 'İkincil tedarikçi (GSP) parça kullanımı, onaylı mühendislik varyasyonu.' }
    ];

    const cardsHTML = partsData.map(p => `
      <div class="f35-item-card" data-ref="${p.id}" data-cat="${p.cat}" style="background:rgba(255,255,255,0.03); border:1px solid #222; border-radius:6px; padding:12px; cursor:pointer; transition:all 0.3s; display:flex; align-items:flex-start; gap:8px;">
        <div style="width:6px; height:6px; border-radius:50%; background:${p.color}; margin-top:4px; box-shadow:0 0 6px ${p.color}; transition:all 0.3s;" class="card-dot"></div>
        <div>
           <div style="font-weight:bold; color:#fff; font-size:12px; margin-bottom:2px;">${p.title}</div>
           <div style="color:${p.color}; font-size:9px; letter-spacing:1px; font-weight:600;">${p.lcn} — ${p.status}</div>
        </div>
      </div>
    `).join('');

    c.innerHTML = `
      <div class="f35-sim-container reveal" style="position: relative; width: 100%; background: #0a0f1c; overflow: hidden; font-family: 'JetBrains Mono', monospace; border-radius: 12px; border: 1px solid #1a233a; box-shadow: 0 20px 40px rgba(0,0,0,0.5);">
        
        <!-- Header -->
        <div style="padding: 30px 40px 10px 40px; text-align: center; position: relative; z-index: 10; pointer-events: none;">
          <h3 style="color: #4a8aff; font-size: 10px; letter-spacing: 3px; font-weight: 600; display: flex; justify-content: center; align-items: center; gap: 8px; margin-bottom: 8px;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            ISO 10007 - MADDE 4 SİMÜLASYONU
          </h3>
          <h2 style="color: #fff; font-size: 24px; font-family: 'Inter', sans-serif; font-weight: 700; margin: 0;">F-35 Programı — Hesap Verebilirlik Krizi</h2>
          <p style="color: #9ca3af; font-family: 'Inter', sans-serif; margin-top: 5px; font-size: 13px;">Pentagon'un üst üste 8 yıldır geçemediği mali denetimin perde arkası</p>
        </div>

        <!-- Inner Wrapper -->
        <div style="display: flex; flex-direction: column; position: relative; z-index: 5;">
            
            <!-- Main CAD Area -->
            <div style="position: relative; width: 100%; height: 400px; display: flex; justify-content: center; align-items: center; overflow: hidden;">
               
               <!-- SVG is deliberately larger and shifted up to crop empty space -->
               <div style="width: 1000px; height: 800px; position: absolute; top: -160px; pointer-events: none;">
                  ${this._buildF35SVG()}
               </div>
               
               <!-- Right HUD Panel -->
               <div id="f35-hud-panel" style="position: absolute; right: 25px; top: 20px; width: 310px; background: rgba(5,8,20,0.92); border: 1px solid #ff3333; padding: 18px; border-radius: 8px; backdrop-filter: blur(10px); opacity: 0; transform: translateX(20px); transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); pointer-events: none; z-index: 50;">
                  
                  <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 10px; margin-bottom: 12px;">
                    <h4 style="color: #fff; font-size: 10px; letter-spacing: 2px; font-weight: bold; margin: 0;">GSP DENETİM RAPORU</h4>
                    <div style="display: flex; align-items: center; gap: 5px;">
                      <span id="hud-dot" style="display: inline-block; width: 5px; height: 5px; border-radius: 50%; background: #ff3333; box-shadow: 0 0 8px #ff3333;"></span>
                      <span style="color: #ff3333; font-size: 9px; font-weight: bold; letter-spacing: 1px;" id="hud-live-text">LIVE</span>
                    </div>
                  </div>

                  <div style="display: flex; flex-direction: column; gap: 10px;">
                    <div>
                      <p style="color: #4a8aff; font-size: 9px; letter-spacing: 1px; margin-bottom: 2px;">ID: <span id="hud-lcn" style="font-weight: bold;"></span></p>
                      <p id="hud-title" style="color: #fff; font-size: 14px; font-weight: bold; font-family: 'Inter'; margin: 0;"></p>
                    </div>
                    
                    <div style="background: rgba(0,0,0,0.4); padding: 10px; border-radius: 6px; border-left: 3px solid #ff3333;" id="hud-status-box">
                      <p style="color: #6b7280; font-size: 9px; letter-spacing: 1px; margin-bottom: 2px;">DURUM</p>
                      <p id="hud-status" style="color: #ff3333; font-size: 12px; font-weight: bold; letter-spacing: 1px; margin: 0;"></p>
                    </div>

                    <div style="display: flex; gap: 10px;">
                      <div style="flex: 1;">
                        <p style="color: #6b7280; font-size: 9px; letter-spacing: 1px; margin-bottom: 2px;">DENETİM BULGUSU</p>
                        <p style="color: #fff; font-size: 11px; font-weight: 500; margin: 0;">Kritik Parça</p>
                      </div>
                      <div style="flex: 1;">
                        <p style="color: #6b7280; font-size: 9px; letter-spacing: 1px; margin-bottom: 2px;">KÖK NEDEN</p>
                        <p style="color: #d1d5db; font-size: 11px; margin: 0;">Madde 4 İhlali</p>
                      </div>
                    </div>

                    <div style="margin-top: 4px; border-top: 1px dotted #333; padding-top: 10px;">
                      <p style="color: #6b7280; font-size: 9px; letter-spacing: 1px; margin-bottom: 4px;">DENETÇİ NOTU</p>
                      <p id="hud-rca" style="color: #9ca3af; font-size: 11px; line-height: 1.4; margin: 0;"></p>
                    </div>
                  </div>
               </div>
            </div>

            <!-- Controls Section (Filters & Cards) -->
            <div style="background: rgba(0,0,0,0.3); border-top: 1px solid #1a233a; padding: 20px 30px; position: relative; z-index: 20;">
                
                <div style="text-align:center; margin-bottom: 12px; color:#4b5563; font-size:9px; letter-spacing:2px; text-transform:uppercase;">
                  Hover over components for GSP Audit Report - Click filters to highlight categories
                </div>

                <!-- Filter Buttons -->
                <div style="display: flex; justify-content: center; gap: 15px; margin-bottom: 20px;">
                  <button class="f35-btn" data-filter="missing" style="display:flex; align-items:center; gap:8px; padding: 8px 18px; border-radius: 50px; border: 1px solid #333; color: #fff; font-size: 11px; font-weight: 600; background: rgba(0,0,0,0.6); backdrop-filter: blur(5px); cursor: pointer; transition: all 0.3s;">
                    <span style="display:inline-block; width:6px; height:6px; border-radius:50%; background:#ff3333; box-shadow:0 0 6px #ff3333;"></span> Kayıp / Doğrulanamayan Parçalar
                  </button>
                  <button class="f35-btn" data-filter="approved" style="display:flex; align-items:center; gap:8px; padding: 8px 18px; border-radius: 50px; border: 1px solid #333; color: #9ca3af; font-size: 11px; font-weight: 600; background: rgba(0,0,0,0.6); backdrop-filter: blur(5px); cursor: pointer; transition: all 0.3s;">
                    <span style="display:inline-block; width:6px; height:6px; border-radius:50%; background:#4b5563;"></span> Onaylı Konfigürasyon
                  </button>
                  <button class="f35-btn" data-filter="supply" style="display:flex; align-items:center; gap:8px; padding: 8px 18px; border-radius: 50px; border: 1px solid #333; color: #9ca3af; font-size: 11px; font-weight: 600; background: rgba(0,0,0,0.6); backdrop-filter: blur(5px); cursor: pointer; transition: all 0.3s;">
                    <span style="display:inline-block; width:6px; height:6px; border-radius:50%; background:#4b5563;"></span> Uluslararası Tedarik Ağı
                  </button>
                </div>
                
                <!-- Bottom Info Cards Grid -->
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; max-width: 900px; margin: 0 auto;">
                   ${cardsHTML}
                </div>
                
            </div>
        </div>
      </div>
    `;

    this._initF35Logic(partsData);
  }
  ,

  _buildF35SVG() {
    return `
    <svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: 100%; display: block; overflow: visible;">
      <defs>
        <style>
          .iso-line { stroke-width: 0.8; fill: none; stroke-linecap: round; stroke-linejoin: round; pointer-events: none; }
          .iso-thick { stroke-width: 1.5; fill: none; stroke-linecap: round; stroke-linejoin: round; pointer-events: none; }
          .iso-grid { stroke: rgba(26, 38, 57, 0.5); stroke-width: 1; pointer-events: none; }
          .iso-grid-thick { stroke: rgba(42, 59, 92, 0.5); stroke-width: 1.5; pointer-events: none; }
          .f35-hitbox { fill: transparent; cursor: crosshair; pointer-events: all; }
          .f35-wrapper { transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
          .fill-shape { stroke-width: 1.5; stroke-linejoin: round; pointer-events: none; }
          .screw { fill: rgba(120, 150, 200, 0.4); pointer-events: none; }
        </style>
        <pattern id="iso-bg" width="40" height="40" patternUnits="userSpaceOnUse">
          <rect width="40" height="40" fill="none" class="iso-grid" />
          <path d="M 0 0 L 40 40 M 40 0 L 0 40" class="iso-grid" opacity="0.1" />
        </pattern>
      </defs>

      <g transform="translate(500, 450)">
        <!-- BACKGROUND GRID -->
        <g transform="scale(1, 0.5774) rotate(-45)">
          <rect x="-800" y="-800" width="1600" height="1600" fill="url(#iso-bg)" />
          <line x1="-800" y1="0" x2="800" y2="0" class="iso-grid-thick" />
          <line x1="0" y1="-800" x2="0" y2="800" class="iso-grid-thick" />
          <circle cx="0" cy="0" r="200" class="iso-grid" fill="none" />
          <circle cx="0" cy="0" r="400" class="iso-grid" fill="none" stroke-dasharray="5 5" />
          <circle cx="0" cy="0" r="600" class="iso-grid" fill="none" stroke-dasharray="10 10" />
        </g>

        <!-- BASE SHADOW -->
        <g transform="translate(0, 80)">
          <g transform="scale(1, 0.5774) rotate(-45)">
            <path d="M 0,-260 L 40,-120 L 60,-20 L 220,60 L 220,110 L 80,130 L 110,190 L 110,210 L 40,200 L 20,220 L -20,220 L -40,200 L -110,210 L -110,190 L -80,130 L -220,110 L -220,60 L -60,-20 L -40,-120 Z" fill="rgba(0,0,0,0.8)" filter="blur(25px)" />
          </g>
        </g>

        <!-- HIGH DETAIL WIREFRAME CHASSIS -->
        <g opacity="0.5" class="f35-main-chassis" style="pointer-events: none;">
          <g transform="scale(1, 0.5774) rotate(-45)">
            <path class="iso-thick" stroke="#2c4b7e" d="M 0,-270 L 10,-240 L 35,-140 L 60,-30 L 230,50 L 230,100 L 180,110 L 80,130 L 120,200 L 120,220 L 35,200 L 15,230 L -15,230 L -35,200 L -120,220 L -120,200 L -80,130 L -180,110 L -230,100 L -230,50 L -60,-30 L -35,-140 L -10,-240 Z" />
            <line x1="4.0" y1="-220" x2="-4.0" y2="-220" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-0.0" y1="-200" x2="0.0" y2="-200" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-4.0" y1="-180" x2="4.0" y2="-180" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-8.0" y1="-160" x2="8.0" y2="-160" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-12.0" y1="-140" x2="12.0" y2="-140" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-16.0" y1="-120" x2="16.0" y2="-120" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-40.0" y1="-100" x2="40.0" y2="-100" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-44.0" y1="-80" x2="44.0" y2="-80" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-48.0" y1="-60" x2="48.0" y2="-60" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-52.0" y1="-40" x2="52.0" y2="-40" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-56.0" y1="-20" x2="56.0" y2="-20" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-60.0" y1="0" x2="60.0" y2="0" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-56.0" y1="20" x2="56.0" y2="20" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-52.0" y1="40" x2="52.0" y2="40" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-48.0" y1="60" x2="48.0" y2="60" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-44.0" y1="80" x2="44.0" y2="80" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-40.0" y1="100" x2="40.0" y2="100" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-36.0" y1="120" x2="36.0" y2="120" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-32.0" y1="140" x2="32.0" y2="140" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-28.0" y1="160" x2="28.0" y2="160" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-24.0" y1="180" x2="24.0" y2="180" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-20.0" y1="200" x2="20.0" y2="200" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-16.0" y1="220" x2="16.0" y2="220" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />
<line x1="-60" y1="-220" x2="-60" y2="220" class="iso-line" stroke="rgba(74, 138, 255, 0.3)" />
<line x1="-40" y1="-220" x2="-40" y2="220" class="iso-line" stroke="rgba(74, 138, 255, 0.3)" />
<line x1="-20" y1="-220" x2="-20" y2="220" class="iso-line" stroke="rgba(74, 138, 255, 0.3)" />
<line x1="0" y1="-220" x2="0" y2="220" class="iso-line" stroke="rgba(74, 138, 255, 0.3)" />
<line x1="20" y1="-220" x2="20" y2="220" class="iso-line" stroke="rgba(74, 138, 255, 0.3)" />
<line x1="40" y1="-220" x2="40" y2="220" class="iso-line" stroke="rgba(74, 138, 255, 0.3)" />
<line x1="60" y1="-220" x2="60" y2="220" class="iso-line" stroke="rgba(74, 138, 255, 0.3)" />

            <path class="iso-line" stroke="rgba(74, 138, 255, 0.4)" d="M 60,-30 L 230,50 M 65,-15 L 230,60 M 70,0 L 230,70 M 75,15 L 230,80 M 80,30 L 230,90" />
            <path class="iso-line" stroke="rgba(74, 138, 255, 0.4)" d="M -60,-30 L -230,50 M -65,-15 L -230,60 M -70,0 L -230,70 M -75,15 L -230,80 M -80,30 L -230,90" />
            <path class="iso-line" stroke="rgba(74, 138, 255, 0.4)" d="M 80,130 L 120,200 M 90,135 L 120,205 M 100,140 L 120,210" />
            <path class="iso-line" stroke="rgba(74, 138, 255, 0.4)" d="M -80,130 L -120,200 M -90,135 L -120,205 M -100,140 L -120,210" />
            <path class="iso-line" stroke="#2c4b7e" d="M 0,-180 L 15,-120 L 0,-80 L -15,-120 Z" />
            <path class="iso-line" stroke="#2c4b7e" d="M 0,-160 L 10,-120 L 0,-90 L -10,-120 Z" />
            <circle cx="0" cy="-120" r="5" stroke="#2c4b7e" fill="none" />
            <line class="iso-thick" stroke="#2c4b7e" x1="0" y1="-270" x2="0" y2="230" stroke-dasharray="8 4" />
          </g>
        </g>

        <!-- ================= INTERACTIVE COMPONENTS ================= -->
        <!-- Each part has a hidden hitbox that does not move, preventing hover-jitter! -->
        
        <!-- 1. AESA Radar -->
        <g class="f35-part" data-id="SYS-RDR-81">
          <!-- Hitbox -->
          <polygon points="0,-270 40,-120 -40,-120" transform="scale(1, 0.5774) rotate(-45)" class="f35-hitbox" />
          <g class="f35-wrapper" transform="translate(0, 0)">
            <g transform="scale(1, 0.5774) rotate(-45)">
              <ellipse cx="0" cy="-220" rx="15" ry="10" class="fill-shape" stroke="#ff3333" fill="rgba(255,0,0,0.1)" />
              <rect class="fill-shape" x="-15" y="-240" width="30" height="20" stroke="#ff3333" fill="rgba(255,0,0,0.1)" />
              <line x1="-15" y1="-235" x2="15" y2="-235" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />
<line x1="-15" y1="-235" x2="-15" y2="-205" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />
<line x1="-15" y1="-232" x2="15" y2="-232" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />
<line x1="-12" y1="-235" x2="-12" y2="-205" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />
<line x1="-15" y1="-229" x2="15" y2="-229" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />
<line x1="-9" y1="-235" x2="-9" y2="-205" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />
<line x1="-15" y1="-226" x2="15" y2="-226" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />
<line x1="-6" y1="-235" x2="-6" y2="-205" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />
<line x1="-15" y1="-223" x2="15" y2="-223" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />
<line x1="-3" y1="-235" x2="-3" y2="-205" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />
<line x1="-15" y1="-220" x2="15" y2="-220" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />
<line x1="0" y1="-235" x2="0" y2="-205" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />
<line x1="-15" y1="-217" x2="15" y2="-217" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />
<line x1="3" y1="-235" x2="3" y2="-205" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />
<line x1="-15" y1="-214" x2="15" y2="-214" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />
<line x1="6" y1="-235" x2="6" y2="-205" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />
<line x1="-15" y1="-211" x2="15" y2="-211" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />
<line x1="9" y1="-235" x2="9" y2="-205" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />
<line x1="-15" y1="-208" x2="15" y2="-208" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />
<line x1="12" y1="-235" x2="12" y2="-205" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />
<line x1="-15" y1="-205" x2="15" y2="-205" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />
<line x1="15" y1="-235" x2="15" y2="-205" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />

            </g>
          </g>
        </g>

        <!-- 2. Weapon Bay Actuator -->
        <g class="f35-part" data-id="ACT-WB-02">
          <!-- Hitbox -->
          <rect x="-60" y="-30" width="40" height="150" transform="scale(1, 0.5774) rotate(-45)" class="f35-hitbox" />
          <g class="f35-wrapper" transform="translate(0, 0)">
            <g transform="scale(1, 0.5774) rotate(-45)">
              <rect class="fill-shape" x="-50" y="0" width="12" height="90" stroke="#ff3333" fill="rgba(255,0,0,0.1)" />
              <line class="iso-thick" stroke="#ff3333" x1="-44" y1="-20" x2="-44" y2="110" />
              <circle cx="-44" cy="-20" r="4" class="fill-shape" stroke="#ff3333" />
              <circle cx="-44" cy="110" r="4" class="fill-shape" stroke="#ff3333" />
            </g>
          </g>
        </g>

        <!-- 3. F135 Engine Core -->
        <g class="f35-part" data-id="ENG-F135-CR">
          <!-- Hitbox -->
          <rect x="-40" y="100" width="80" height="100" transform="scale(1, 0.5774) rotate(-45)" class="f35-hitbox" />
          <g class="f35-wrapper" transform="translate(0, 0)">
            <g transform="scale(1, 0.5774) rotate(-45)">
              <rect class="fill-shape" x="-30" y="110" width="60" height="80" rx="5" stroke="#ff3333" fill="rgba(255,0,0,0.1)" />
              <line x1="5.0" y1="150.0" x2="20.0" y2="150.0" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="4.92403876506104" y1="150.86824088833464" x2="19.69615506024416" y2="153.47296355333862" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="4.698463103929543" y1="151.71010071662835" x2="18.79385241571817" y2="156.8404028665134" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="4.330127018922194" y1="152.5" x2="17.320508075688775" y2="160.0" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="3.83022221559489" y1="153.2139380484327" x2="15.32088886237956" y2="162.85575219373078" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="3.2139380484326967" y1="153.8302222155949" x2="12.855752193730787" y2="165.32088886237955" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="2.5000000000000004" y1="154.33012701892218" x2="10.000000000000002" y2="167.32050807568876" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="1.7101007166283442" y1="154.69846310392956" x2="6.840402866513377" y2="168.79385241571816" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="0.8682408883346521" y1="154.92403876506103" x2="3.4729635533386083" y2="169.69615506024417" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="3.061616997868383e-16" y1="155.0" x2="1.2246467991473533e-15" y2="170.0" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="-0.8682408883346515" y1="154.92403876506103" x2="-3.472963553338606" y2="169.69615506024417" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="-1.7101007166283435" y1="154.69846310392956" x2="-6.840402866513374" y2="168.79385241571816" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="-2.499999999999999" y1="154.33012701892218" x2="-9.999999999999996" y2="167.32050807568876" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="-3.2139380484326967" y1="153.8302222155949" x2="-12.855752193730787" y2="165.32088886237955" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="-3.8302222155948895" y1="153.2139380484327" x2="-15.320888862379558" y2="162.85575219373078" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="-4.330127018922194" y1="152.5" x2="-17.320508075688775" y2="160.0" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="-4.698463103929542" y1="151.71010071662835" x2="-18.793852415718167" y2="156.8404028665134" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="-4.92403876506104" y1="150.86824088833464" x2="-19.69615506024416" y2="153.47296355333862" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="-5.0" y1="150.0" x2="-20.0" y2="150.0" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="-4.92403876506104" y1="149.13175911166536" x2="-19.69615506024416" y2="146.52703644666138" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="-4.698463103929543" y1="148.28989928337165" x2="-18.79385241571817" y2="143.1595971334866" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="-4.330127018922193" y1="147.5" x2="-17.32050807568877" y2="140.0" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="-3.83022221559489" y1="146.7860619515673" x2="-15.32088886237956" y2="137.14424780626922" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="-3.2139380484326976" y1="146.1697777844051" x2="-12.85575219373079" y2="134.67911113762045" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="-2.500000000000002" y1="145.66987298107782" x2="-10.000000000000009" y2="132.67949192431124" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="-1.7101007166283426" y1="145.30153689607044" x2="-6.8404028665133705" y2="131.20614758428184" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="-0.8682408883346516" y1="145.07596123493897" x2="-3.4729635533386065" y2="130.30384493975583" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="-9.184850993605148e-16" y1="145.0" x2="-3.673940397442059e-15" y2="130.0" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="0.8682408883346499" y1="145.07596123493897" x2="3.4729635533385994" y2="130.30384493975583" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="1.7101007166283448" y1="145.30153689607044" x2="6.840402866513379" y2="131.20614758428184" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="2.5000000000000004" y1="145.66987298107782" x2="10.000000000000002" y2="132.67949192431124" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="3.2139380484326963" y1="146.1697777844051" x2="12.855752193730785" y2="134.67911113762045" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="3.830222215594889" y1="146.7860619515673" x2="15.320888862379556" y2="137.14424780626922" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="4.330127018922192" y1="147.5" x2="17.320508075688767" y2="140.0" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="4.698463103929543" y1="148.28989928337165" x2="18.79385241571817" y2="143.1595971334866" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<line x1="4.92403876506104" y1="149.13175911166536" x2="19.69615506024416" y2="146.52703644666138" stroke="#ff3333" stroke-width="1" opacity="0.8" />
<ellipse cx="0" cy="110" rx="25" ry="25" fill="none" stroke="#ff3333" stroke-width="0.8" opacity="0.6" />
<ellipse cx="0" cy="115" rx="25" ry="25" fill="none" stroke="#ff3333" stroke-width="0.8" opacity="0.6" />
<ellipse cx="0" cy="120" rx="25" ry="25" fill="none" stroke="#ff3333" stroke-width="0.8" opacity="0.6" />
<ellipse cx="0" cy="125" rx="25" ry="25" fill="none" stroke="#ff3333" stroke-width="0.8" opacity="0.6" />
<ellipse cx="0" cy="130" rx="25" ry="25" fill="none" stroke="#ff3333" stroke-width="0.8" opacity="0.6" />
<ellipse cx="0" cy="135" rx="25" ry="25" fill="none" stroke="#ff3333" stroke-width="0.8" opacity="0.6" />
<ellipse cx="0" cy="140" rx="25" ry="25" fill="none" stroke="#ff3333" stroke-width="0.8" opacity="0.6" />
<ellipse cx="0" cy="145" rx="25" ry="25" fill="none" stroke="#ff3333" stroke-width="0.8" opacity="0.6" />
<ellipse cx="0" cy="150" rx="25" ry="25" fill="none" stroke="#ff3333" stroke-width="0.8" opacity="0.6" />
<ellipse cx="0" cy="155" rx="25" ry="25" fill="none" stroke="#ff3333" stroke-width="0.8" opacity="0.6" />
<ellipse cx="0" cy="160" rx="25" ry="25" fill="none" stroke="#ff3333" stroke-width="0.8" opacity="0.6" />
<ellipse cx="0" cy="165" rx="25" ry="25" fill="none" stroke="#ff3333" stroke-width="0.8" opacity="0.6" />
<ellipse cx="0" cy="170" rx="25" ry="25" fill="none" stroke="#ff3333" stroke-width="0.8" opacity="0.6" />
<ellipse cx="0" cy="175" rx="25" ry="25" fill="none" stroke="#ff3333" stroke-width="0.8" opacity="0.6" />
<ellipse cx="0" cy="180" rx="25" ry="25" fill="none" stroke="#ff3333" stroke-width="0.8" opacity="0.6" />
<ellipse cx="0" cy="185" rx="25" ry="25" fill="none" stroke="#ff3333" stroke-width="0.8" opacity="0.6" />
<ellipse cx="0" cy="190" rx="25" ry="25" fill="none" stroke="#ff3333" stroke-width="0.8" opacity="0.6" />

            </g>
          </g>
        </g>

        <!-- 4. DAS Sensor -->
        <g class="f35-part" data-id="SN-DAS-04">
          <!-- Hitbox -->
          <rect x="-30" y="-190" width="60" height="50" transform="scale(1, 0.5774) rotate(-45)" class="f35-hitbox" />
          <g class="f35-wrapper" transform="translate(0, 0)">
            <g transform="scale(1, 0.5774) rotate(-45)">
              <polygon class="fill-shape" points="-20,-150 20,-150 0,-180" stroke="#00f3ff" fill="rgba(0,243,255,0.1)" />
              <polygon class="fill-shape" points="-10,-155 10,-155 0,-175" stroke="#00f3ff" fill="rgba(0,243,255,0.1)" />
              <circle cx="0" cy="-165" r="3" class="fill-shape" stroke="#00f3ff" />
            </g>
          </g>
        </g>

        <!-- 5. Right Wing Panel / CNI -->
        <g class="f35-part" data-id="PNL-WING-R">
          <!-- Hitbox -->
          <polygon points="70,0 220,40 220,100 70,60" transform="scale(1, 0.5774) rotate(-45)" class="f35-hitbox" />
          <g class="f35-wrapper" transform="translate(0, 0)">
            <g transform="scale(1, 0.5774) rotate(-45)">
              <polygon class="fill-shape" points="80,10 200,60 200,80 80,40" stroke="#00f3ff" fill="rgba(0,243,255,0.1)" />
              <line class="iso-line" stroke="#00f3ff" x1="100" y1="25" x2="180" y2="65" />
              <line class="iso-line" stroke="#00f3ff" x1="120" y1="35" x2="180" y2="65" />
              <circle cx="140" cy="45" r="5" class="fill-shape" stroke="#00f3ff" fill="none" />
            </g>
          </g>
        </g>

        <!-- 6. Landing Gear -->
        <g class="f35-part" data-id="LND-GR-R">
          <!-- Hitbox -->
          <rect x="20" y="20" width="70" height="90" transform="scale(1, 0.5774) rotate(-45)" class="f35-hitbox" />
          <g class="f35-wrapper" transform="translate(0, 0)">
            <g transform="scale(1, 0.5774) rotate(-45)">
              <rect class="fill-shape" x="40" y="30" width="20" height="60" rx="3" stroke="#ffb700" fill="rgba(255,183,0,0.1)" />
              <circle cx="50" cy="90" r="15" class="fill-shape" stroke="#ffb700" />
              <circle cx="50" cy="90" r="8" class="fill-shape" stroke="#ffb700" />
              <line class="iso-line" stroke="#ffb700" x1="30" y1="30" x2="50" y2="30" />
              <line class="iso-line" stroke="#ffb700" x1="40" y1="50" x2="60" y2="50" />
              <line class="iso-thick" stroke="#ffb700" x1="50" y1="30" x2="80" y2="10" />
            </g>
          </g>
        </g>

      </g>
    </svg>`;
  },

  _initF35Logic(partsData) {
    const svgParts = document.querySelectorAll('.f35-part');
    const itemCards = document.querySelectorAll('.f35-item-card');
    const filterBtns = document.querySelectorAll('.f35-btn');

    const hud = document.getElementById('f35-hud-panel');
    const hudLcn = document.getElementById('hud-lcn');
    const hudTitle = document.getElementById('hud-title');
    const hudStatus = document.getElementById('hud-status');
    const hudRca = document.getElementById('hud-rca');
    const hudBox = document.getElementById('hud-status-box');
    const hudDot = document.getElementById('hud-dot');
    const hudLiveText = document.getElementById('hud-live-text');

    let activeFilter = null;
    let activePartId = null;

    // Filter Logic
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        if (activeFilter === filter) {
          activeFilter = null; // Toggle off
        } else {
          activeFilter = filter;
        }

        // Update Buttons UI
        filterBtns.forEach(b => {
          const isFilterActive = b.getAttribute('data-filter') === activeFilter;
          const dot = b.querySelector('span');
          if (isFilterActive) {
            b.style.color = '#fff';
            b.style.borderColor = dot.style.backgroundColor;
          } else {
            b.style.color = '#9ca3af';
            b.style.borderColor = '#333';
          }
        });

        updateVisibility();
      });
    });

    const activateItem = (id) => {
      if (activePartId === id) return;
      activePartId = id;

      const partInfo = partsData.find(p => p.id === id);
      if (!partInfo) return;

      // Update SVG & Cards
      updateVisibility();

      // Lift SVG Part
      svgParts.forEach(sp => {
        const wrapper = sp.querySelector('.f35-wrapper');
        if (sp.getAttribute('data-id') === id) {
          wrapper.style.transform = 'translate(0, -50px)';
          wrapper.style.filter = `drop-shadow(0 20px 15px ${partInfo.color}50)`;
        } else {
          wrapper.style.transform = 'translate(0, 0)';
          wrapper.style.filter = 'none';
        }
      });

      // Update HUD
      hud.style.opacity = '1';
      hud.style.transform = 'translateX(0)';
      hud.style.borderColor = partInfo.color;
      hud.style.boxShadow = `0 10px 40px ${partInfo.color}20`;

      hudLcn.textContent = partInfo.lcn;
      hudLcn.style.color = partInfo.color;
      hudTitle.textContent = partInfo.title;
      hudStatus.textContent = partInfo.status;
      hudStatus.style.color = partInfo.color;
      hudRca.textContent = partInfo.rca;

      hudBox.style.borderLeftColor = partInfo.color;
      hudDot.style.background = partInfo.color;
      hudDot.style.boxShadow = `0 0 8px ${partInfo.color}`;
      hudLiveText.style.color = partInfo.color;
    };

    const deactivateItem = () => {
      activePartId = null;
      updateVisibility();

      svgParts.forEach(sp => {
        const wrapper = sp.querySelector('.f35-wrapper');
        wrapper.style.transform = 'translate(0, 0)';
        wrapper.style.filter = 'none';
      });

      hud.style.opacity = '0';
      hud.style.transform = 'translateX(20px)';
    };

    const updateVisibility = () => {
      // Update SVG Parts
      svgParts.forEach(sp => {
        const id = sp.getAttribute('data-id');
        const pInfo = partsData.find(p => p.id === id);
        if (!pInfo) return;

        let opacity = 1;
        if (activePartId) {
          opacity = id === activePartId ? 1 : 0.1;
        } else if (activeFilter) {
          opacity = pInfo.cat === activeFilter ? 1 : 0.1;
        } else {
          opacity = 0.8;
        }

        sp.style.opacity = opacity;
        sp.style.transition = 'opacity 0.3s ease';
      });

      // Update Item Cards
      itemCards.forEach(card => {
        const id = card.getAttribute('data-ref');
        const cat = card.getAttribute('data-cat');

        let opacity = 1;
        let borderColor = '#222';
        let bg = 'rgba(255,255,255,0.02)';

        if (activePartId) {
          opacity = id === activePartId ? 1 : 0.4;
          if (id === activePartId) {
            const pInfo = partsData.find(p => p.id === id);
            borderColor = pInfo.color;
            bg = 'rgba(255,255,255,0.08)';
          }
        } else if (activeFilter) {
          opacity = cat === activeFilter ? 1 : 0.4;
        }

        card.style.opacity = opacity;
        card.style.borderColor = borderColor;
        card.style.background = bg;
      });
    };

    // Attach Event Listeners to Hitboxes and Cards
    svgParts.forEach(sp => {
      const hitbox = sp.querySelector('.f35-hitbox');
      const id = sp.getAttribute('data-id');
      hitbox.addEventListener('mouseenter', () => activateItem(id));
      hitbox.addEventListener('mouseleave', () => deactivateItem());
    });

    itemCards.forEach(card => {
      const id = card.getAttribute('data-ref');
      card.addEventListener('mouseenter', () => activateItem(id));
      card.addEventListener('mouseleave', () => deactivateItem());
    });

    updateVisibility();
  }

});
