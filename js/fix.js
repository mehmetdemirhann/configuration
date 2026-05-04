const fs = require('fs');

const fileContent = `/* ═══════════════════════════════════════════
   Madde 4 — CCB Algorithm, War Room & F-35
   ═══════════════════════════════════════════ */

Object.assign(Diagrams, {

  /* ─── CCB Algorithm Diagram ─── */
  createCCBAlgorithm(containerId, data) {
    const c = document.getElementById(containerId);
    if (!c) return;
    c.innerHTML = \\\`
      <div class="flowchart-container reveal" style="border: 1px solid #222; border-radius: 12px; overflow: hidden; background: #050505;">
        <div class="flowchart-container__title" style="display: flex; justify-content: space-between; align-items: center; padding: 15px 20px; background: #111; border-bottom: 1px solid #222;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
            <span style="color: #eee; font-weight: 500;">\\\${data.title}</span>
          </div>
          <button id="\\\${containerId}-play" title="Simülasyonu Başlat" style="background: transparent; border: 1px solid #444; color: #aaa; width: 32px; height: 32px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.3s;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </button>
        </div>
        <div class="flowchart" style="overflow-x:auto; padding: 20px;">\\\${this._buildCCBSVG()}</div>
      </div>
    \\\`;

    if (typeof gsap !== 'undefined') {
      const btn = document.getElementById(\\\`\\\${containerId}-play\\\`);
      let isPlaying = false;
      
      btn.addEventListener('mouseenter', () => { if(!isPlaying) { btn.style.borderColor = '#eee'; btn.style.color = '#fff'; } });
      btn.addEventListener('mouseleave', () => { if(!isPlaying) { btn.style.borderColor = '#444'; btn.style.color = '#aaa'; } });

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
    return \\\`<svg viewBox='0 0 780 540' xmlns='http://www.w3.org/2000/svg'>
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
    </svg>\\\`;
  },

  /* ─── War Room Animation ─── */
  createWarRoom(containerId, data) {
    const c = document.getElementById(containerId);
    if (!c) return;

    c.innerHTML = \\\`
      <div class="animation-scene reveal" style="border-radius: 12px; overflow: hidden; border: 1px solid #2a2a2a; margin-top: 30px;">
        <div class="animation-scene__header" style="background: #111; padding: 15px 20px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #222;">
          <span class="animation-scene__title" style="font-size: 1.1rem; color: #eee; font-weight: 500;">
            <svg style="vertical-align: middle; margin-right: 8px;" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e0e0e0" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/></svg>
            \\\${data.title}
          </span>
          <div class="animation-scene__controls" style="display: flex; gap: 8px;">
            <!-- Minimal square icon buttons as requested -->
            <button class="animation-scene__btn" id="\\\${containerId}-play" title="Oynat / Duraklat" style="width: 40px; height: 40px; background: #222; border: 1px solid #444; color: #fff; border-radius: 6px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </button>
            <button class="animation-scene__btn" id="\\\${containerId}-reset" title="Sıfırla" style="width: 40px; height: 40px; background: #222; border: 1px solid #444; color: #fff; border-radius: 6px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
            </button>
          </div>
        </div>
        <div class="animation-scene__canvas" style="background: radial-gradient(circle at center, #151520 0%, #050505 100%); position: relative; width: 100%; padding-bottom: 60%;">
          <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;">
            \\\${this._buildWarRoomSVG()}
          </div>
        </div>
      </div>
    \\\`;

    const playBtn = document.getElementById(\\\`\\\${containerId}-play\\\`);
    const resetBtn = document.getElementById(\\\`\\\${containerId}-reset\\\`);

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
        if(tl) tl.pause(); 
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
    return \\\`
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
    </svg>\\\`;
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

    c.innerHTML = \\\`
      <div class="f35-sim-container reveal" style="background: #060913; border: 1px solid #1a233a; border-radius: 8px; margin-top: 30px; font-family: 'Inter', sans-serif; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.4);">
        
        <!-- Header -->
        <div style="padding: 30px; border-bottom: 1px solid #1a233a; background: linear-gradient(90deg, #0a1122 0%, #060913 100%);">
          <div style="display: flex; justify-content: space-between; align-items: flex-start;">
            <div>
              <h3 style="color: #fff; font-size: 1.5rem; margin-bottom: 10px; font-weight: 600; display: flex; align-items: center; gap: 10px;">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4a8aff" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                \\\${data.title}
              </h3>
              <p style="color: #8a9bb8; font-size: 0.95rem; line-height: 1.5; max-width: 600px;">\\\${data.subtitle}</p>
            </div>
            <div style="text-align: right;">
              <div style="font-family: monospace; color: #4a8aff; font-size: 0.75rem; letter-spacing: 2px;">ISOMETRIC CAD VIEW</div>
              <div style="font-family: monospace; color: #5a6b88; font-size: 0.7rem; margin-top: 5px;">Z-AXIS EXPLODED MODE</div>
            </div>
          </div>
        </div>

        <!-- SVG Container -->
        <div style="position: relative; width: 100%; aspect-ratio: 16/10; background: radial-gradient(circle at 50% 50%, #0b1426 0%, #03060d 100%); overflow: hidden;">
          
          <!-- Interactive Isometric SVG -->
          <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 2;">
            \\\${this._buildF35SVG()}
          </div>

          <!-- HUD Panel (Fixed bottom right) -->
          <div id="f35-hud" style="position: absolute; bottom: 30px; right: 30px; width: 320px; background: rgba(5, 10, 20, 0.85); border: 1px solid #2a4365; border-top: 3px solid #4a8aff; border-radius: 6px; padding: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.8); backdrop-filter: blur(8px); z-index: 10; opacity: 0; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); transform: translateY(20px);">
            <div style="font-size: 0.75rem; color: #fff; font-weight: bold; letter-spacing: 1.5px; margin-bottom: 20px; display: flex; justify-content: space-between; border-bottom: 1px solid #1a233a; padding-bottom: 10px; font-family: monospace;">
              <span>GSP DENETİM RAPORU</span>
              <span style="color: #4a8aff;">[LIVE]</span>
            </div>
            <div id="hud-content">
              <!-- Dynamically populated -->
            </div>
          </div>
          
        </div>

        <!-- Controls Container -->
        <div style="padding: 25px 30px; background: #060913; border-top: 1px solid #1a233a;">
          <div style="display: flex; justify-content: center; gap: 15px; flex-wrap: wrap;">
            <button class="f35-control-btn" data-filter="missing" style="background: rgba(15,20,30,0.6); border: 1px solid #2a3b5c; border-radius: 30px; padding: 12px 24px; color: #a0b0d0; font-family: 'Inter', sans-serif; font-size: 0.9rem; font-weight: 500; cursor: pointer; display: flex; align-items: center; gap: 12px; transition: all 0.3s;">
              <div style="width: 10px; height: 10px; border-radius: 50%; background: #ff3333; box-shadow: 0 0 8px #ff3333;"></div>
              Kayıp / Doğrulanamayan Parçalar
            </button>
            <button class="f35-control-btn" data-filter="approved" style="background: rgba(15,20,30,0.6); border: 1px solid #2a3b5c; border-radius: 30px; padding: 12px 24px; color: #a0b0d0; font-family: 'Inter', sans-serif; font-size: 0.9rem; font-weight: 500; cursor: pointer; display: flex; align-items: center; gap: 12px; transition: all 0.3s;">
              <div style="width: 10px; height: 10px; border-radius: 50%; background: #4a8aff; box-shadow: 0 0 8px #4a8aff;"></div>
              Onaylı Konfigürasyon
            </button>
            <button class="f35-control-btn" data-filter="supply" style="background: rgba(15,20,30,0.6); border: 1px solid #2a3b5c; border-radius: 30px; padding: 12px 24px; color: #a0b0d0; font-family: 'Inter', sans-serif; font-size: 0.9rem; font-weight: 500; cursor: pointer; display: flex; align-items: center; gap: 12px; transition: all 0.3s;">
              <div style="width: 10px; height: 10px; border-radius: 50%; background: #ffffff; box-shadow: 0 0 8px #ffffff;"></div>
              Uluslararası Tedarik Ağı
            </button>
          </div>
        </div>
      </div>
    \\\`;

    // Interactions
    if (typeof gsap !== 'undefined') {
      const parts = document.querySelectorAll('.f35-part');
      const buttons = document.querySelectorAll('.f35-control-btn');
      const hud = document.getElementById('f35-hud');
      const hudContent = document.getElementById('hud-content');
      let activeFilter = null;

      // Filter Logic
      buttons.forEach(btn => {
        btn.addEventListener('click', () => {
          const filter = btn.getAttribute('data-filter');
          const isSame = activeFilter === filter;
          
          // Reset buttons
          buttons.forEach(b => { 
            b.style.background = 'rgba(15,20,30,0.6)'; 
            b.style.borderColor = '#2a3b5c';
            b.style.color = '#a0b0d0';
            b.style.boxShadow = 'none';
          });

          if (isSame) {
            activeFilter = null;
            gsap.to('.f35-part .f35-wrapper', { y: 0, duration: 0.6, ease: "power2.out" });
            gsap.to('.f35-part', { opacity: 0.4, duration: 0.4 });
            hud.style.opacity = '0';
            hud.style.transform = 'translateY(20px)';
          } else {
            activeFilter = filter;
            btn.style.background = 'rgba(30,40,60,0.8)';
            const color = filter === 'missing' ? '#ff3333' : filter === 'approved' ? '#4a8aff' : '#ffffff';
            btn.style.borderColor = color;
            btn.style.color = '#fff';
            btn.style.boxShadow = \\\`0 0 15px \\\${color}40\\\`;

            parts.forEach(part => {
              const wrapper = part.querySelector('.f35-wrapper');
              if (part.getAttribute('data-category') === filter) {
                gsap.to(part, { opacity: 1, duration: 0.4 });
                // Explode upwards (negative Y in screen space)
                gsap.to(wrapper, { y: -30, duration: 0.6, ease: "back.out(1.2)" });
              } else {
                gsap.to(part, { opacity: 0.1, duration: 0.4 });
                gsap.to(wrapper, { y: 0, duration: 0.6, ease: "power2.out" });
              }
            });
          }
        });
      });

      // Hover Logic
      parts.forEach(part => {
        part.addEventListener('mouseenter', () => {
          const status = part.getAttribute('data-status');
          const notes = part.getAttribute('data-notes');
          const color = part.getAttribute('data-color');
          const title = part.getAttribute('data-title');
          const id = part.getAttribute('data-id');
          
          const wrapper = part.querySelector('.f35-wrapper');
          
          // If not currently filtered, pop it up
          if (activeFilter !== part.getAttribute('data-category')) {
             gsap.to(wrapper, { y: -20, duration: 0.4, ease: "back.out(1.5)" });
          }
          
          // Highlight
          const fillShapes = part.querySelectorAll('.fill-shape');
          gsap.to(fillShapes, { fill: color.replace('rgb', 'rgba').replace(')', ', 0.3)'), duration: 0.2 });

          hud.style.borderTopColor = color;
          hudContent.innerHTML = \\\`
            <div style="margin-bottom: 15px;">
              <div style="font-size: 0.7rem; color: #6a7b98; font-family: monospace;">COMPONENT</div>
              <div style="font-size: 1.1rem; color: #fff; font-weight: 600; margin-top: 2px;">\\\${title}</div>
              <div style="font-size: 0.8rem; color: #4a8aff; font-family: monospace; margin-top: 2px;">ID: \\\${id}</div>
            </div>
            
            <div style="margin-bottom: 15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 4px; border-left: 2px solid \\\${color};">
              <div style="font-size: 0.7rem; color: #6a7b98; font-family: monospace; margin-bottom: 4px;">AUDIT STATUS</div>
              <div style="color: \\\${color}; font-weight: bold; font-size: 0.95rem;">\\\${status}</div>
            </div>
            
            <div>
              <div style="font-size: 0.7rem; color: #6a7b98; font-family: monospace; margin-bottom: 4px;">ROOT CAUSE / NOTES</div>
              <div style="color: #cbd5e1; font-size: 0.85rem; line-height: 1.4;">\\\${notes}</div>
            </div>
          \\\`;
          
          hud.style.opacity = '1';
          hud.style.transform = 'translateY(0)';
        });

        part.addEventListener('mouseleave', () => {
          const wrapper = part.querySelector('.f35-wrapper');
          const color = part.getAttribute('data-color');
          
          // Return to filter state or ground
          if (activeFilter !== part.getAttribute('data-category')) {
             gsap.to(wrapper, { y: 0, duration: 0.4, ease: "power2.out" });
          }
          
          const fillShapes = part.querySelectorAll('.fill-shape');
          gsap.to(fillShapes, { fill: "rgba(0,0,0,0.5)", duration: 0.3 });
        });
      });
      
      // Default state
      gsap.set('.f35-part', { opacity: 0.4 });
      gsap.set('.f35-part .fill-shape', { fill: "rgba(0,0,0,0.5)" });
    }
  },

  _buildF35SVG() {
    // The magic of this isometric view is that we draw in standard 2D top-down coordinates,
    // and then apply an SVG transform matrix: scale(1, 0.5774) rotate(-45)
    // This perfectly projects 2D into Isometric.
    // We achieve 3D "height" (Z-axis) by wrapping elements in groups and translating them in screen-Y!
    
    return \\\`
    <svg viewBox="0 0 1000 600" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: 100%; display: block; overflow: visible;">
      <defs>
        <style>
          .iso-line { stroke-width: 1.5; fill: none; stroke-linecap: round; stroke-linejoin: round; }
          .iso-grid { stroke: #1a2639; stroke-width: 1; }
          .iso-grid-thick { stroke: #2a3b5c; stroke-width: 1.5; }
          .f35-part { cursor: crosshair; }
          .fill-shape { stroke-width: 2; transition: all 0.3s; stroke-linejoin: round; }
          .projection-line { stroke: #4a8aff; stroke-width: 1; stroke-dasharray: 4 4; opacity: 0.5; }
        </style>

        <!-- Isometric Grid Pattern -->
        <pattern id="iso-bg" width="60" height="60" patternUnits="userSpaceOnUse">
          <rect width="60" height="60" fill="none" class="iso-grid" />
          <path d="M 0 0 L 60 60 M 60 0 L 0 60" class="iso-grid" opacity="0.3" />
        </pattern>
      </defs>

      <!-- Center everything. Base translation sets the origin. -->
      <g transform="translate(500, 400)">

        <!-- ================= BACKGROUND GRID (Z = 0) ================= -->
        <g transform="scale(1, 0.5774) rotate(-45)">
          <rect x="-600" y="-600" width="1200" height="1200" fill="url(#iso-bg)" />
          <!-- Axes -->
          <line x1="-600" y1="0" x2="600" y2="0" class="iso-grid-thick" />
          <line x1="0" y1="-600" x2="0" y2="600" class="iso-grid-thick" />
          <!-- Concentric tech circles -->
          <circle cx="0" cy="0" r="150" class="iso-grid" fill="none" />
          <circle cx="0" cy="0" r="300" class="iso-grid" fill="none" stroke-dasharray="10 10" />
        </g>

        <!-- ================= LOWER CHASSIS & GHOST SHADOW (Z = 0) ================= -->
        <!-- Shadow -->
        <g transform="translate(0, 50)">
          <g transform="scale(1, 0.5774) rotate(-45)">
            <path d="M 0,-260 L 30,-120 L 50,-20 L 180,60 L 180,110 L 60,130 L 90,190 L 90,210 L 30,200 L 15,220 L -15,220 L -30,200 L -90,210 L -90,190 L -60,130 L -180,110 L -180,60 L -50,-20 L -30,-120 Z" fill="rgba(0,0,0,0.6)" filter="blur(10px)" />
          </g>
        </g>

        <!-- Lower Wireframe (Base Structure) -->
        <g opacity="0.4">
          <g transform="scale(1, 0.5774) rotate(-45)">
            <!-- Main outline -->
            <path class="iso-line" stroke="#2a4365" d="M 0,-260 L 30,-120 L 50,-20 L 180,60 L 180,110 L 60,130 L 90,190 L 90,210 L 30,200 L 15,220 L -15,220 L -30,200 L -90,210 L -90,190 L -60,130 L -180,110 L -180,60 L -50,-20 L -30,-120 Z" />
            <!-- Structural ribs -->
            <line class="iso-line" stroke="#1a2639" x1="-30" y1="-120" x2="30" y2="-120" />
            <line class="iso-line" stroke="#1a2639" x1="-50" y1="-20" x2="50" y2="-20" />
            <line class="iso-line" stroke="#1a2639" x1="-60" y1="130" x2="60" y2="130" />
            <line class="iso-line" stroke="#1a2639" x1="0" y1="-260" x2="0" y2="220" stroke-dasharray="4 4" />
          </g>
        </g>

        <!-- ================= INTERACTIVE COMPONENTS (Middle Layer Z = 30) ================= -->
        <!-- All interactive parts are wrapped in .f35-wrapper for Z-axis animation -->

        <!-- 1. AESA Radar (Missing) -->
        <g class="f35-part" data-category="missing" data-color="#ff3333" data-id="SYS-RDR-81" data-title="AN/APG-81 AESA Radarı" data-status="KAYIP / EKSİK">
          <g class="f35-wrapper" transform="translate(0, -30)">
            <g transform="scale(1, 0.5774) rotate(-45)">
              <rect class="fill-shape" x="-15" y="-240" width="30" height="40" stroke="#ff3333" />
              <!-- Isometric 3D detail lines -->
              <line class="iso-line" stroke="#ff3333" x1="-15" y1="-220" x2="15" y2="-220" />
              <line class="iso-line" stroke="#ff3333" x1="-15" y1="-210" x2="15" y2="-210" />
            </g>
          </g>
        </g>

        <!-- 2. Weapon Bay Actuator (Missing) -->
        <g class="f35-part" data-category="missing" data-color="#ff3333" data-id="ACT-WB-02" data-title="Silah Bayı Aktüatörü" data-status="KRİTİK HATA">
          <g class="f35-wrapper" transform="translate(0, -30)">
            <g transform="scale(1, 0.5774) rotate(-45)">
              <polygon class="fill-shape" points="-45,0 -15,0 -15,80 -45,80" stroke="#ff3333" />
              <circle cx="-30" cy="40" r="8" class="fill-shape" stroke="#ff3333" />
              <line class="iso-line" stroke="#ff3333" x1="-30" y1="0" x2="-30" y2="80" />
            </g>
          </g>
        </g>

        <!-- 3. F135 Engine Core (Missing) -->
        <g class="f35-part" data-category="missing" data-color="#ff3333" data-id="ENG-F135-CR" data-title="F135 Turbofan Çekirdeği" data-status="ENVANTER EKSİĞİ">
          <g class="f35-wrapper" transform="translate(0, -30)">
            <g transform="scale(1, 0.5774) rotate(-45)">
              <rect class="fill-shape" x="-25" y="110" width="50" height="100" rx="10" stroke="#ff3333" />
              <!-- Turbine blades detail -->
              <line class="iso-line" stroke="#ff3333" x1="-25" y1="130" x2="25" y2="130" />
              <line class="iso-line" stroke="#ff3333" x1="-25" y1="150" x2="25" y2="150" />
              <line class="iso-line" stroke="#ff3333" x1="-25" y1="170" x2="25" y2="170" />
              <line class="iso-line" stroke="#ff3333" x1="-25" y1="190" x2="25" y2="190" />
            </g>
          </g>
        </g>

        <!-- 4. DAS Sensor (Approved) -->
        <g class="f35-part" data-category="approved" data-color="#4a8aff" data-id="SN-DAS-04" data-title="DAS Sensörü" data-status="DOĞRULANDI">
          <g class="f35-wrapper" transform="translate(0, -30)">
            <g transform="scale(1, 0.5774) rotate(-45)">
              <polygon class="fill-shape" points="-15,-160 15,-160 0,-190" stroke="#4a8aff" />
              <circle cx="0" cy="-170" r="4" class="fill-shape" stroke="#4a8aff" />
            </g>
          </g>
        </g>

        <!-- 5. Right Wing Panel (Approved) -->
        <g class="f35-part" data-category="approved" data-color="#4a8aff" data-id="PNL-WING-R" data-title="Sağ Kanat RAM Paneli" data-status="DOĞRULANDI">
          <g class="f35-wrapper" transform="translate(0, -30)">
            <g transform="scale(1, 0.5774) rotate(-45)">
              <polygon class="fill-shape" points="60,0 160,50 160,90 60,110" stroke="#4a8aff" />
              <!-- Panel lines -->
              <line class="iso-line" stroke="#4a8aff" x1="80" y1="15" x2="140" y2="60" />
              <line class="iso-line" stroke="#4a8aff" x1="80" y1="35" x2="140" y2="80" />
            </g>
          </g>
        </g>

        <!-- 6. Left Tail Stabilizer (Approved) -->
        <g class="f35-part" data-category="approved" data-color="#4a8aff" data-id="STR-TAIL-L" data-title="Sol Kuyruk Kanadı" data-status="DOĞRULANDI">
          <g class="f35-wrapper" transform="translate(0, -30)">
            <g transform="scale(1, 0.5774) rotate(-45)">
              <polygon class="fill-shape" points="-30,140 -80,180 -80,200 -20,180" stroke="#4a8aff" />
            </g>
          </g>
        </g>

        <!-- 7. Landing Gear (Supply) -->
        <g class="f35-part" data-category="supply" data-color="#ffffff" data-id="LND-GR-R" data-title="Sağ İniş Takımı" data-status="TEDARİK SAPMASI">
          <g class="f35-wrapper" transform="translate(0, -30)">
            <g transform="scale(1, 0.5774) rotate(-45)">
              <rect class="fill-shape" x="30" y="40" width="15" height="50" rx="4" stroke="#ffffff" />
              <circle cx="37.5" cy="80" r="12" class="fill-shape" stroke="#ffffff" />
            </g>
          </g>
        </g>

        <!-- ================= TOP CHASSIS WIREFRAME (Z = 60) ================= -->
        <!-- This represents the upper skin of the aircraft, floating above the internals -->
        <g transform="translate(0, -60)" style="pointer-events: none;">
          <g transform="scale(1, 0.5774) rotate(-45)">
            <!-- Cockpit Canopy -->
            <polygon class="iso-line" points="0,-160 15,-100 0,-70 -15,-100" stroke="#4a8aff" fill="rgba(74,138,255,0.1)" />
            <!-- Upper fuselage ridges -->
            <path class="iso-line" stroke="#3a5a8a" d="M 0,-180 L 25,-100 L 40,0 L 40,100 L 0,160 L -40,100 L -40,0 L -25,-100 Z" stroke-dasharray="2 4" />
          </g>
          
          <!-- Vertical projection lines connecting Top to Base (Z=60 to Z=0) -->
          <!-- In screen space, Z=0 is at Y=0 relative to the base group, and Z=60 is at Y=-60 -->
          <!-- We draw lines from (x, y) to (x, y+60) -->
          <g class="projection-line">
            <!-- These coordinates must match the 2D projected coordinates of key points.
                 Because the math is complex, we'll let the user's brain infer the connections 
                 by the overlapping geometry, which is standard for isometric CAD.
            -->
          </g>
        </g>

      </g>
    </svg>\\\`;
  }
});
`;

fs.writeFileSync('js/diagrams-m4.js', fileContent);
