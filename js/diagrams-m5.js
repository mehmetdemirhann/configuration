/* ═══════════════════════════════════════════
   Madde 5 — CMP Algorithm & Symphony of Systems
   ═══════════════════════════════════════════ */

Object.assign(Diagrams, {

  /* ─── CMP Algorithm Diagram ─── */
  createCMPAlgorithm(containerId, data) {
    const c = document.getElementById(containerId);
    if (!c) return;

    // An SVG Flowchart for the CMP Algorithm
    const svgHTML = `
      <svg viewBox="0 0 800 600" style="width: 100%; height: 100%; font-family: 'Inter', sans-serif;">
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#666" />
          </marker>
          <marker id="arrow-active" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#00f3ff" />
          </marker>
          <style>
            .cmp-node { stroke: #333; stroke-width: 2; fill: #111; transition: all 0.3s; }
            .cmp-text { fill: #ccc; font-size: 14px; font-weight: 500; text-anchor: middle; dominant-baseline: middle; pointer-events: none; }
            .cmp-subtext { fill: #888; font-size: 11px; text-anchor: middle; pointer-events: none; }
            .cmp-path { stroke: #444; stroke-width: 2; fill: none; marker-end: url(#arrow); transition: stroke 0.3s; }
          </style>
        </defs>

        <!-- Paths -->
        <path id="p-start-girdi" class="cmp-path" d="M 400 60 L 400 110" />
        <path id="p-girdi-draft" class="cmp-path" d="M 400 170 L 400 220" />
        <path id="p-draft-onay" class="cmp-path" d="M 400 280 L 400 330" />
        
        <!-- Yes Path -->
        <path id="p-onay-dondur" class="cmp-path" d="M 400 410 L 400 460" />
        <!-- No Path (Loop back) -->
        <path id="p-onay-draft" class="cmp-path" d="M 480 370 L 600 370 L 600 250 L 480 250" />
        
        <!-- Final Path -->
        <path id="p-dondur-calistir" class="cmp-path" d="M 400 520 L 400 570" />

        <!-- Nodes -->
        <g id="n-start" transform="translate(400, 30)">
          <rect x="-80" y="-30" width="160" height="60" rx="30" class="cmp-node" />
          <text class="cmp-text" y="0">1. Başla</text>
        </g>
        
        <g id="n-girdi" transform="translate(400, 140)">
          <rect x="-120" y="-30" width="240" height="60" rx="8" class="cmp-node" />
          <text class="cmp-text" y="-5">2. Girdi Topla</text>
          <text class="cmp-subtext" y="15">Müşteri, Yasal, Şartlar</text>
        </g>

        <g id="n-draft" transform="translate(400, 250)">
          <rect x="-140" y="-30" width="280" height="60" rx="8" class="cmp-node" />
          <text class="cmp-text" y="-5">3. Draft CMP Oluştur</text>
          <text class="cmp-subtext" y="15">Araçlar, Kurallar, Yetkiler</text>
        </g>

        <g id="n-onay" transform="translate(400, 370)">
          <polygon points="0,-40 80,0 0,40 -80,0" class="cmp-node" />
          <text class="cmp-text" y="-5">4. Onay Kapısı</text>
          <text class="cmp-subtext" y="15">Paydaşlar</text>
          <text fill="#888" font-size="12" x="-20" y="45">Evet</text>
          <text fill="#888" font-size="12" x="85" y="-5">Hayır</text>
        </g>

        <g id="n-dondur" transform="translate(400, 490)">
          <rect x="-120" y="-30" width="240" height="60" rx="8" class="cmp-node" />
          <text class="cmp-text" y="-5">5. Dondur ve Yayınla</text>
          <text class="cmp-subtext" y="15">Baseline 1.0 (SSOT)</text>
        </g>

        <g id="n-calistir" transform="translate(400, 600)">
          <rect x="-120" y="-30" width="240" height="60" rx="30" class="cmp-node" />
          <text class="cmp-text" y="-5">6. Çalıştır & Kontrol Et</text>
          <text class="cmp-subtext" y="15">Resmi Değişiklik Süreci</text>
        </g>

      </svg>
    `;

    c.innerHTML = `
      <div class="cmp-container reveal" style="background: #0a0f1c; border: 1px solid #1a233a; border-radius: 12px; padding: 20px; position: relative;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 15px; margin-bottom: 20px;">
          <h3 style="color: #4a8aff; font-size: 14px; margin: 0; font-weight: 600;">${data.title}</h3>
          <button id="cmp-play-btn" style="background: #00f3ff; color: #000; border: none; padding: 8px 16px; border-radius: 6px; font-weight: bold; cursor: pointer; transition: all 0.3s; font-size: 12px;">SİMÜLASYONU BAŞLAT</button>
        </div>
        <div style="height: 500px; width: 100%; display: flex; justify-content: center; align-items: center;">
          ${svgHTML}
        </div>
      </div>
    `;

    const btn = document.getElementById('cmp-play-btn');
    let isPlaying = false;

    if (typeof gsap !== 'undefined') {
      btn.addEventListener('click', () => {
        if (isPlaying) return;
        isPlaying = true;
        btn.style.opacity = '0.5';

        // Reset
        gsap.set('.cmp-node', { stroke: '#333', fill: '#111', boxShadow: 'none' });
        gsap.set('.cmp-path', { stroke: '#444', markerEnd: 'url(#arrow)' });
        gsap.set('.cmp-text', { fill: '#ccc' });

        const tl = gsap.timeline({ onComplete: () => { isPlaying = false; btn.style.opacity = '1'; } });

        const activeNode = { stroke: '#00f3ff', fill: 'rgba(0,243,255,0.1)' };
        const activePath = { stroke: '#00f3ff', markerEnd: 'url(#arrow-active)' };

        tl.to('#n-start .cmp-node', { ...activeNode, duration: 0.5 })
          .to('#p-start-girdi', { ...activePath, duration: 0.3 })
          .to('#n-girdi .cmp-node', { ...activeNode, duration: 0.5 })
          .to('#p-girdi-draft', { ...activePath, duration: 0.3 })
          .to('#n-draft .cmp-node', { ...activeNode, duration: 0.5 })
          .to('#p-draft-onay', { ...activePath, duration: 0.3 })
          .to('#n-onay .cmp-node', { ...activeNode, duration: 0.5 });

        // Simulate "No" loop
        tl.to('#p-onay-draft', { ...activePath, stroke: '#ff3333', duration: 0.5 })
          .to('#n-draft .cmp-node', { stroke: '#ff3333', fill: 'rgba(255,51,51,0.1)', duration: 0.3 })
          .to('#n-draft .cmp-node', { ...activeNode, duration: 0.5, delay: 0.5 }) // Fixed
          .to('#p-onay-draft', { stroke: '#444', markerEnd: 'url(#arrow)', duration: 0.3 }, "<")

        // Proceed to "Yes"
        tl.to('#p-onay-dondur', { ...activePath, duration: 0.3 })
          .to('#n-dondur .cmp-node', { ...activeNode, duration: 0.5 })
          .to('#p-dondur-calistir', { ...activePath, duration: 0.3 })
          .to('#n-calistir .cmp-node', { ...activeNode, duration: 0.5 });
      });
    }
  },

  /* ─── Symphony of Systems Animation ─── */
  createOrchestraSimulation(containerId, data) {
    const c = document.getElementById(containerId);
    if (!c) return;

    c.innerHTML = `
      <div class="symphony-container reveal" style="background: #050505; border-radius: 12px; border: 1px solid #222; overflow: hidden; position: relative; width: 100%; height: 500px; display: flex; flex-direction: column;">
        
        <div style="position: absolute; top: 20px; left: 20px; z-index: 10;">
          <h3 style="color: #fff; font-size: 16px; margin: 0; font-family: 'Inter';">${data.title}</h3>
          <p id="sym-status-text" style="color: #ff3333; font-size: 12px; margin-top: 5px; font-family: 'JetBrains Mono'; letter-spacing: 1px;">DURUM: PLANSIZ MÜHENDİSLİK (KAOS)</p>
        </div>

        <button id="sym-deploy-btn" style="position: absolute; bottom: 30px; left: 50%; transform: translateX(-50%); background: #111; color: #fff; border: 1px solid #444; padding: 12px 24px; border-radius: 30px; font-weight: bold; cursor: pointer; transition: all 0.3s; z-index: 20; letter-spacing: 1px; font-size: 12px; box-shadow: 0 5px 15px rgba(0,0,0,0.5);">
          DEPLOY CMP (Planı Devreye Al)
        </button>

        <!-- Canvas for high performance wave rendering -->
        <canvas id="sym-canvas" style="width: 100%; height: 100%; position: absolute; top: 0; left: 0;"></canvas>
      </div>
    `;

    const canvas = document.getElementById('sym-canvas');
    const ctx = canvas.getContext('2d');
    const statusText = document.getElementById('sym-status-text');
    const btn = document.getElementById('sym-deploy-btn');

    // Handle Canvas Resize
    const resize = () => {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    // Wave Objects
    const numWaves = 12;
    const waves = [];

    for (let i = 0; i < numWaves; i++) {
      waves.push({
        chaosFreq: Math.random() * 0.05 + 0.01,
        chaosAmp: Math.random() * 100 + 20,
        chaosPhase: Math.random() * Math.PI * 2,
        chaosYOffset: (Math.random() - 0.5) * 300,

        harmFreq: (i % 4 + 1) * 0.015, // Harmonic frequencies
        harmAmp: 60 - (i * 2), // Tidy stacked amplitudes
        harmPhase: 0,
        harmYOffset: 0,

        currentFreq: 0,
        currentAmp: 0,
        currentPhase: 0,
        currentYOffset: 0,

        color: '#ff3333' // Start red
      });
    }

    // Initialize to chaos
    waves.forEach(w => {
      w.currentFreq = w.chaosFreq;
      w.currentAmp = w.chaosAmp;
      w.currentPhase = w.chaosPhase;
      w.currentYOffset = w.chaosYOffset;
    });

    let isHarmony = false;
    let time = 0;
    let animationId;

    const draw = () => {
      ctx.fillStyle = 'rgba(5, 5, 5, 0.2)'; // Trailing effect
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const centerY = canvas.height / 2;

      ctx.lineWidth = 2;

      waves.forEach(w => {
        ctx.beginPath();
        ctx.strokeStyle = w.color;

        for (let x = 0; x < canvas.width; x += 5) {
          const y = centerY + w.currentYOffset + Math.sin(x * w.currentFreq + w.currentPhase + time) * w.currentAmp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      // If harmony, draw the "Core / Single Source of Truth" line
      if (isHarmony) {
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(0, 243, 255, 0.8)';
        ctx.lineWidth = 1;
        ctx.moveTo(0, centerY);
        ctx.lineTo(canvas.width, centerY);
        ctx.stroke();
      }

      time += 0.05;
      animationId = requestAnimationFrame(draw);
    };

    draw();

    // Interaction
    if (typeof gsap !== 'undefined') {
      btn.addEventListener('click', () => {
        if (isHarmony) {
          // Revert to chaos
          isHarmony = false;
          statusText.textContent = "DURUM: PLANSIZ MÜHENDİSLİK (KAOS)";
          statusText.style.color = "#ff3333";
          btn.textContent = "DEPLOY CMP (Planı Devreye Al)";
          btn.style.borderColor = "#444";
          btn.style.boxShadow = "none";

          waves.forEach(w => {
            gsap.to(w, {
              currentFreq: w.chaosFreq,
              currentAmp: w.chaosAmp,
              currentPhase: w.chaosPhase,
              currentYOffset: w.chaosYOffset,
              duration: 2,
              ease: "power2.inOut"
            });
            // Animate color parsing is tricky with hex in raw JS objects without plugin, 
            // but GSAP handles hex colors directly!
            gsap.to(w, { color: '#ff3333', duration: 2 });
          });

        } else {
          // Deploy Harmony
          isHarmony = true;
          statusText.textContent = "DURUM: YÖNETİLEN GELİŞTİRME ORTAMI (SENFONİ)";
          statusText.style.color = "#00f3ff";
          btn.textContent = "CMP DEVREDE — SIFIRLA";
          btn.style.borderColor = "#00f3ff";
          btn.style.boxShadow = "0 0 15px rgba(0, 243, 255, 0.4)";

          waves.forEach(w => {
            gsap.to(w, {
              currentFreq: w.harmFreq,
              currentAmp: w.harmAmp,
              currentPhase: w.harmPhase,
              currentYOffset: w.harmYOffset,
              duration: 2,
              ease: "power2.inOut"
            });
            gsap.to(w, { color: '#00f3ff', duration: 2 });
          });
        }
      });
    }

    // Cleanup on remove
    const observer = new MutationObserver((mutations) => {
      if (!document.body.contains(canvas)) {
        cancelAnimationFrame(animationId);
        window.removeEventListener('resize', resize);
        observer.disconnect();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  },

  /* ─── Digital Butterfly Effect Animation ─── */
  createDigitalButterfly(containerId, data) {
    const c = document.getElementById(containerId);
    if (!c) return;

    // SVG and HTML Overlay for PLM UI
    c.innerHTML = `
      <div class="db-container reveal" style="background: #111; border: 1px solid #333; border-radius: 8px; overflow: hidden; position: relative; width: 100%; height: 550px; font-family: 'Inter', sans-serif; display: flex; flex-direction: column;">
        <!-- Header -->
        <div style="background: #000; border-bottom: 1px solid #222; padding: 10px 20px; display: flex; justify-content: space-between; align-items: center; height: 40px;">
          <div style="color: #ccc; font-size: 12px; font-weight: bold; letter-spacing: 1px;">⬡ PLM // CORE <span style="color: #666; font-weight: normal;">| Değişiklik Yönetimi</span></div>
          <button id="db-play-btn" style="background: #00f3ff; color: #000; border: none; padding: 4px 12px; border-radius: 4px; font-weight: bold; font-size: 11px; cursor: pointer;">SİMÜLASYONU BAŞLAT</button>
        </div>
        
        <!-- Main Layout -->
        <div style="display: flex; flex: 1; position: relative;">
          <!-- Left Sidebar: BOM -->
          <div style="width: 260px; background: #0a0a0a; border-right: 1px solid #222; padding: 15px; overflow-y: auto;">
            <div style="color: #888; font-size: 10px; margin-bottom: 10px; text-transform: uppercase;">Ürün Ağacı (BOM)</div>
            <ul style="list-style: none; padding: 0; margin: 0; color: #ccc; font-size: 12px;" id="db-bom-list">
              <li class="bom-item" id="bom-001" style="padding: 8px; border-bottom: 1px solid #1a1a1a; display: flex; justify-content: space-between;">
                <span><span style="color:#555">[-]</span> Ana Gövde</span> <span class="bom-ver" style="color:#00f3ff; font-family:monospace">v1.0 ✓</span>
              </li>
              <li class="bom-item" id="bom-002" style="padding: 8px; padding-left: 20px; border-bottom: 1px solid #1a1a1a; display: flex; justify-content: space-between; position: relative;">
                <span><span style="color:#555">├─</span> Su Tankı</span> <span class="bom-ver" style="color:#00f3ff; font-family:monospace">v1.0 ✓</span>
                <!-- Cursor / Context Menu -->
                <div id="db-cursor" style="position: absolute; left: 150px; top: 20px; z-index: 50; opacity: 0; pointer-events: none;">
                  <svg width="15" height="20" viewBox="0 0 15 20"><polygon points="0,0 15,10 7,12 10,18 7,20 4,14 0,18" fill="#fff" stroke="#000" stroke-width="1"/></svg>
                </div>
                <div id="db-menu" style="position: absolute; left: 100px; top: 15px; background: #222; border: 1px solid #444; border-radius: 4px; padding: 5px 0; z-index: 40; opacity: 0; box-shadow: 0 5px 15px rgba(0,0,0,0.5); pointer-events: none;">
                  <div style="padding: 5px 15px; font-size: 10px; color: #fff; background: #0055ff;">Yeni Değişiklik Talebi (CR)</div>
                  <div style="padding: 5px 15px; font-size: 10px; color: #aaa;">Özellikleri Görüntüle</div>
                </div>
              </li>
              <li class="bom-item" id="bom-pump" style="padding: 8px; padding-left: 20px; border-bottom: 1px solid #1a1a1a; display: flex; justify-content: space-between;">
                <span><span style="color:#555">├─</span> Su Pompası</span> <span class="bom-ver" style="color:#00f3ff; font-family:monospace">v1.0 ✓</span>
              </li>
              <li class="bom-item" style="padding: 8px; padding-left: 20px; border-bottom: 1px solid #1a1a1a; display: flex; justify-content: space-between;">
                <span><span style="color:#555">├─</span> Kahve Haznesi</span> <span style="color:#00f3ff; font-family:monospace">v1.0 ✓</span>
              </li>
              <li class="bom-item" style="padding: 8px; padding-left: 20px; border-bottom: 1px solid #1a1a1a; display: flex; justify-content: space-between;">
                <span><span style="color:#555">├─</span> Öğütücü</span> <span style="color:#00f3ff; font-family:monospace">v1.0 ✓</span>
              </li>
              <li class="bom-item" style="padding: 8px; padding-left: 20px; border-bottom: 1px solid #1a1a1a; display: flex; justify-content: space-between;">
                <span><span style="color:#555">└─</span> Kontrol Kartı</span> <span style="color:#00f3ff; font-family:monospace">v1.0 ✓</span>
              </li>
            </ul>
          </div>
          
          <!-- Right Content Area -->
          <div style="flex: 1; position: relative; background: radial-gradient(circle at center, #111 0%, #050505 100%); overflow: hidden;">
            
            <!-- POPUP: Create CR -->
            <div id="db-popup-cr" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%) scale(0.9); opacity: 0; background: #1a1a1a; border: 1px solid #333; border-radius: 6px; width: 300px; padding: 20px; z-index: 30; box-shadow: 0 10px 30px rgba(0,0,0,0.8); pointer-events: none;">
              <h4 style="color: #fff; margin: 0 0 15px 0; font-size: 14px;">Değişiklik Talebi (CR)</h4>
              <div style="margin-bottom: 10px;">
                <label style="display:block; color:#888; font-size:10px; margin-bottom:5px;">Parça</label>
                <div style="background:#0a0a0a; border:1px solid #222; padding:6px; font-size:11px; color:#aaa; font-family:monospace;">CM-KM-002 Su Tankı</div>
              </div>
              <div style="margin-bottom: 15px;">
                <label style="display:block; color:#888; font-size:10px; margin-bottom:5px;">Açıklama</label>
                <div id="db-cr-text" style="background:#0a0a0a; border:1px solid #333; padding:8px; height: 40px; font-size:11px; color:#fff;"></div>
              </div>
              <div style="text-align: right;">
                <button style="background: #0055ff; color: #fff; border: none; padding: 6px 12px; border-radius: 4px; font-size: 11px; pointer-events:none;">Gönder / Etki Analizi</button>
              </div>
            </div>

            <!-- NETWORK GRAPH (Impact Analysis) -->
            <svg id="db-graph" viewBox="0 0 500 400" style="width: 100%; height: 100%; opacity: 0;">
              <defs>
                <filter id="glow-red"><feGaussianBlur stdDeviation="5" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
              </defs>
              <!-- Links -->
              <line class="graph-link link-body-tank" x1="250" y1="100" x2="150" y2="200" stroke="#333" stroke-width="2" />
              <line class="graph-link link-pump-tank" x1="150" y1="200" x2="250" y2="300" stroke="#333" stroke-width="2" />
              <line class="graph-link" x1="250" y1="100" x2="350" y2="200" stroke="#333" stroke-width="2" />
              
              <!-- Nodes -->
              <!-- Main Body -->
              <g class="graph-node node-body" transform="translate(250, 100)">
                <circle cx="0" cy="0" r="25" fill="#111" stroke="#555" stroke-width="2"/>
                <text y="40" text-anchor="middle" font-size="10" fill="#ccc">Ana Gövde</text>
              </g>
              <!-- Water Tank -->
              <g class="graph-node node-tank" transform="translate(150, 200)">
                <circle cx="0" cy="0" r="25" fill="#111" stroke="#00f3ff" stroke-width="2"/>
                <text y="40" text-anchor="middle" font-size="10" fill="#00f3ff">Su Tankı (CR)</text>
              </g>
              <!-- Pump -->
              <g class="graph-node node-pump" transform="translate(250, 300)">
                <circle cx="0" cy="0" r="25" fill="#111" stroke="#555" stroke-width="2"/>
                <text y="40" text-anchor="middle" font-size="10" fill="#ccc">Su Pompası</text>
              </g>
              <!-- Grinder -->
              <g class="graph-node" transform="translate(350, 200)">
                <circle cx="0" cy="0" r="25" fill="#111" stroke="#555" stroke-width="2"/>
                <text y="40" text-anchor="middle" font-size="10" fill="#ccc">Öğütücü</text>
              </g>

              <!-- Connection Warning Waves (Tank -> Body) -->
              <circle class="warn-wave" cx="200" cy="150" r="10" fill="none" stroke="#ff3333" stroke-width="2" opacity="0"/>
              <!-- Connection Warning Waves (Tank -> Pump) -->
              <circle class="warn-wave-2" cx="200" cy="250" r="10" fill="none" stroke="#ff3333" stroke-width="2" opacity="0"/>
            </svg>

            <!-- WARNING BOX -->
            <div id="db-warning" style="position: absolute; top: 20px; right: 20px; width: 250px; background: rgba(255,51,51,0.1); border: 1px solid #ff3333; border-radius: 6px; padding: 15px; opacity: 0; backdrop-filter: blur(5px);">
              <div style="color: #ff3333; font-weight: bold; font-size: 12px; margin-bottom: 5px; display: flex; align-items: center; gap: 5px;">
                <span>⚠️</span> ETKİ ANALİZİ UYARISI
              </div>
              <div style="color: #ccc; font-size: 10px; line-height: 1.5;" id="db-warning-text">
                Tank hacmi artırıldığında, Ana Gövde (CM-KM-001) fiziksel olarak sığmayacak ve Pompa (CM-KM-PMP) basıncı yetersiz kalacaktır!
              </div>
            </div>

            <!-- CCB WORKFLOW BOARD -->
            <div id="db-ccb" style="position: absolute; inset: 0; background: #111; z-index: 20; opacity: 0; padding: 30px; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none;">
              <h3 style="color: #fff; font-size: 16px; margin-bottom: 30px;">Değişiklik İş Akışı: <span style="color:#00f3ff">CCB Onayı Bekliyor</span></h3>
              
              <div style="display: flex; gap: 30px;">
                <!-- Reviewer 1 -->
                <div class="ccb-reviewer" id="rev-eng" style="text-align: center; width: 100px;">
                  <div style="width: 50px; height: 50px; border-radius: 50%; background: #222; border: 2px solid #555; margin: 0 auto 10px; display:flex; align-items:center; justify-content:center; font-size:20px;">⚙️</div>
                  <div style="color: #ccc; font-size: 10px; font-weight: bold;">Mühendislik</div>
                  <div class="rev-status" style="color: #888; font-size: 9px; margin-top: 5px; background: #1a1a1a; padding: 3px; border-radius: 3px;">İnceliyor...</div>
                </div>
                <!-- Reviewer 2 -->
                <div class="ccb-reviewer" id="rev-fin" style="text-align: center; width: 100px;">
                  <div style="width: 50px; height: 50px; border-radius: 50%; background: #222; border: 2px solid #555; margin: 0 auto 10px; display:flex; align-items:center; justify-content:center; font-size:20px;">💰</div>
                  <div style="color: #ccc; font-size: 10px; font-weight: bold;">Finans</div>
                  <div class="rev-status" style="color: #888; font-size: 9px; margin-top: 5px; background: #1a1a1a; padding: 3px; border-radius: 3px;">İnceliyor...</div>
                </div>
                <!-- Reviewer 3 -->
                <div class="ccb-reviewer" id="rev-qa" style="text-align: center; width: 100px;">
                  <div style="width: 50px; height: 50px; border-radius: 50%; background: #222; border: 2px solid #555; margin: 0 auto 10px; display:flex; align-items:center; justify-content:center; font-size:20px;">📋</div>
                  <div style="color: #ccc; font-size: 10px; font-weight: bold;">Kalite</div>
                  <div class="rev-status" style="color: #888; font-size: 9px; margin-top: 5px; background: #1a1a1a; padding: 3px; border-radius: 3px;">İnceliyor...</div>
                </div>
              </div>

              <div id="db-ccb-decision" style="margin-top: 40px; background: rgba(46,213,115,0.1); border: 1px solid #2ed573; color: #2ed573; padding: 10px 20px; border-radius: 4px; font-size: 12px; font-weight: bold; opacity: 0; transform: translateY(10px);">
                KARAR: ONAYLANDI (v2.0 Olarak Yayınlanacak)
              </div>
            </div>

          </div>
        </div>
        
        <!-- Status Text -->
        <div id="db-status-bar" style="position: absolute; bottom: 0; left: 0; right: 0; background: #000; border-top: 1px solid #222; padding: 8px 20px; color: #888; font-size: 10px; font-family: monospace; text-align: center; z-index: 60;">
          SİSTEM HAZIR.
        </div>
      </div>
    `;

    const btn = document.getElementById('db-play-btn');
    let isPlaying = false;

    if (typeof gsap !== 'undefined') {
      btn.addEventListener('click', () => {
        if (isPlaying) return;
        isPlaying = true;
        btn.style.opacity = '0.5';

        // Reset all states
        gsap.set('#db-cursor', { x: 0, y: 0, opacity: 0 });
        gsap.set('#db-menu', { opacity: 0, scale: 0.9 });
        gsap.set('#db-popup-cr', { opacity: 0, scale: 0.9 });
        gsap.set('#db-cr-text', { innerHTML: '' });
        gsap.set('#db-graph', { opacity: 0 });
        gsap.set('#db-warning', { opacity: 0, x: 20 });
        gsap.set('.node-body circle, .node-pump circle', { stroke: '#555', fill: '#111', filter: 'none' });
        gsap.set('.node-body text, .node-pump text', { fill: '#ccc' });
        gsap.set('.link-body-tank, .link-pump-tank', { stroke: '#333' });
        gsap.set('#db-ccb', { opacity: 0 });
        gsap.set('.rev-status', { innerHTML: 'İnceliyor...', color: '#888', background: '#1a1a1a' });
        gsap.set('.ccb-reviewer div:first-child', { borderColor: '#555' });
        gsap.set('#db-ccb-decision', { opacity: 0, y: 10 });

        // Reset BOM labels to v1.0
        document.querySelectorAll('.bom-ver').forEach(el => {
          el.innerHTML = 'v1.0 ✓';
          el.style.color = '#00f3ff';
        });

        const tl = gsap.timeline({ onComplete: () => { isPlaying = false; btn.style.opacity = '1'; } });
        const stat = document.getElementById('db-status-bar');

        // ACTION 1: Cursor moves, right clicks, creates CR
        tl.call(() => { stat.innerHTML = "Adım 1: Kullanıcı Su Tankı için Değişiklik Talebi (CR) başlatıyor..."; })
          .to('#db-cursor', { opacity: 1, duration: 0.3 })
          .to('#db-cursor', { x: -20, y: 25, duration: 1, ease: 'power2.inOut' })
          .to('#bom-002', { background: '#1a1a1a', duration: 0.2 })
          .to('#db-menu', { opacity: 1, scale: 1, duration: 0.2 })
          .to('#db-cursor', { x: -40, y: 40, duration: 0.5 })
          .to('#db-menu', { opacity: 0, duration: 0.2 })
          .to('#db-popup-cr', { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.5)' })
          .to('#db-cursor', { opacity: 0, duration: 0.2 }, "-=0.2");

        // Typing effect in CR box
        const text = "Tank kapasitesini 2 litreye çıkar.";
        tl.to({}, {
          duration: 1, onUpdate: function () {
            const progress = Math.floor(this.progress() * text.length);
            document.getElementById('db-cr-text').innerHTML = text.substring(0, progress) + '|';
          }
        })
          .call(() => { document.getElementById('db-cr-text').innerHTML = text; })
          .to('#db-popup-cr button', { background: '#00cc66', duration: 0.2 }, "+=0.5")
          .to('#db-popup-cr', { opacity: 0, scale: 0.9, duration: 0.3 }, "+=0.2");

        // ACTION 2: Impact Analysis
        tl.call(() => { stat.innerHTML = "Adım 2: Sistem arka planda Etki Analizi (Impact Analysis) çalıştırıyor..."; })
          .to('#db-graph', { opacity: 1, duration: 0.5 })

          // Ripple from tank
          .fromTo('.warn-wave', { r: 0, opacity: 1 }, { r: 50, opacity: 0, duration: 1, ease: 'power1.out', repeat: 1 })
          .fromTo('.warn-wave-2', { r: 0, opacity: 1 }, { r: 50, opacity: 0, duration: 1, ease: 'power1.out', repeat: 1 }, "-=2")

          // Highlight affected nodes in RED
          .to('.node-body circle, .node-pump circle', { stroke: '#ff3333', fill: '#331111', filter: 'url(#glow-red)', duration: 0.3 })
          .to('.node-body text, .node-pump text', { fill: '#ff3333', duration: 0.3 }, "-=0.3")
          .to('.link-body-tank, .link-pump-tank', { stroke: '#ff3333', duration: 0.3 }, "-=0.3")

          // Show Warning
          .to('#db-warning', { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out' })
          .to({}, { duration: 2 }); // Pause to read

        // ACTION 3: CCB Workflow
        tl.call(() => { stat.innerHTML = "Adım 3: Etki büyük olduğu için sistem talebi Konfigürasyon Kontrol Kuruluna (CCB) iletiyor..."; })
          .to(['#db-graph', '#db-warning'], { opacity: 0, duration: 0.5 })
          .to('#db-ccb', { opacity: 1, duration: 0.5 })

          // CCB Approvals Sequence
          // Engineering approves (they redesign the body)
          .to('#rev-eng div:first-child', { borderColor: '#2ed573', backgroundColor: 'rgba(46,213,115,0.2)', duration: 0.3 }, "+=1")
          .call(() => { document.querySelector('#rev-eng .rev-status').innerHTML = 'ONAYLADI (Gövde revize edilecek)'; document.querySelector('#rev-eng .rev-status').style.color = '#2ed573'; })

          // Finance approves
          .to('#rev-fin div:first-child', { borderColor: '#2ed573', backgroundColor: 'rgba(46,213,115,0.2)', duration: 0.3 }, "+=1")
          .call(() => { document.querySelector('#rev-fin .rev-status').innerHTML = 'ONAYLADI (Bütçe ayrıldı)'; document.querySelector('#rev-fin .rev-status').style.color = '#2ed573'; })

          // QA approves
          .to('#rev-qa div:first-child', { borderColor: '#2ed573', backgroundColor: 'rgba(46,213,115,0.2)', duration: 0.3 }, "+=1")
          .call(() => { document.querySelector('#rev-qa .rev-status').innerHTML = 'ONAYLADI (Test planı güncellendi)'; document.querySelector('#rev-qa .rev-status').style.color = '#2ed573'; })

          // Final decision
          .to('#db-ccb-decision', { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(2)' })
          .to({}, { duration: 2 });

        // CONCLUSION: Update BOM
        tl.call(() => { stat.innerHTML = "Sonuç: Değişiklikler uygulandı ve yeni Baseline oluşturuldu."; })
          .to('#db-ccb', { opacity: 0, duration: 0.5 })
          .call(() => {
            // Update BOM labels
            const t1 = document.querySelector('#bom-001 .bom-ver');
            const t2 = document.querySelector('#bom-002 .bom-ver');
            const t3 = document.querySelector('#bom-pump .bom-ver');

            t1.innerHTML = 'v2.0 ✓'; t1.style.color = '#2ed573';
            t2.innerHTML = 'v2.0 ✓'; t2.style.color = '#2ed573';
            t3.innerHTML = 'v2.0 ✓'; t3.style.color = '#2ed573';

            // Flash them
            gsap.fromTo([t1, t2, t3], { opacity: 0 }, { opacity: 1, duration: 0.3, repeat: 3, yoyo: true });
          });
      });
    }
  },

  /* ─── Digital Twin Animation (Clause 5.5) ─── */
  createDigitalTwin(containerId, data) {
    const c = document.getElementById(containerId);
    if (!c) return;

    c.innerHTML = `
      <div class="dt-container reveal" style="background: #0f1115; border: 1px solid #333; border-radius: 8px; overflow: hidden; position: relative; width: 100%; height: 550px; font-family: 'Inter', sans-serif; display: flex; flex-direction: column;">
        <!-- Header -->
        <div style="background: #000; border-bottom: 1px solid #222; padding: 10px 20px; display: flex; justify-content: space-between; align-items: center; height: 40px;">
          <div style="color: #ccc; font-size: 12px; font-weight: bold; letter-spacing: 1px;">⬡ CMDB // CORE <span style="color: #666; font-weight: normal;">| Durum Muhasebesi</span></div>
          <button id="dt-play-btn" style="background: #00f3ff; color: #000; border: none; padding: 4px 12px; border-radius: 4px; font-weight: bold; font-size: 11px; cursor: pointer;">SİMÜLASYONU BAŞLAT</button>
        </div>
        
        <!-- Main Layout -->
        <div style="display: flex; flex: 1; position: relative;">
          
          <!-- Top Search Bar (Scene 1) -->
          <div id="dt-search-bar" style="position: absolute; top: 20px; left: 50%; transform: translateX(-50%); background: #1a1a1a; border: 1px solid #333; border-radius: 20px; width: 400px; padding: 10px 20px; display: flex; align-items: center; z-index: 50; box-shadow: 0 5px 15px rgba(0,0,0,0.5);">
            <div style="color: #888; margin-right: 10px;">🔍</div>
            <div id="dt-search-text" style="color: #fff; font-size: 12px; font-family: monospace; white-space: nowrap; overflow: hidden; border-right: 2px solid transparent;"></div>
          </div>

          <!-- Left Area: Digital Twin (Scene 2) -->
          <div id="dt-left-panel" style="flex: 1; position: relative; opacity: 0; display: flex; align-items: center; justify-content: center; border-right: 1px solid #222;">
            <!-- Detailed Coffee Machine SVG (Digital Twin version) -->
            <svg viewBox="0 0 500 520" style="width: 280px; height: 300px; filter: drop-shadow(0 0 15px rgba(0,243,255,0.2));">
              <defs>
                <linearGradient id="steamGrad" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="rgba(200,200,200,0.4)"/><stop offset="100%" stop-color="rgba(200,200,200,0)"/></linearGradient>
                <linearGradient id="coffeeGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4a3728"/><stop offset="100%" stop-color="#2d1f14"/></linearGradient>
                <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="rgba(120,160,200,0.3)"/><stop offset="100%" stop-color="rgba(80,120,160,0.15)"/></linearGradient>
                <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2a2a2a"/><stop offset="100%" stop-color="#1a1a1a"/></linearGradient>
              </defs>

              <g data-part="housing">
                <rect x="130" y="60" width="240" height="380" rx="12" fill="url(#bodyGrad)" stroke="#3a3a3a" stroke-width="1.5"/>
                <rect x="145" y="75" width="210" height="350" rx="6" fill="#161616" stroke="#2a2a2a" stroke-width="1"/>
                <rect x="195" y="85" width="110" height="20" rx="3" fill="#1e1e1e"/>
                <text x="250" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" fill="#555" letter-spacing="3">COFFEE PRO</text>
              </g>

              <g data-part="bean-hopper">
                <path d="M200,60 L300,60 L280,20 Q250,8 220,20 Z" fill="#222" stroke="#3a3a3a" stroke-width="1.5"/>
                <path d="M218,20 Q250,6 282,20" fill="none" stroke="#444" stroke-width="2" stroke-linecap="round"/>
                <circle cx="235" cy="38" r="4" fill="#3d2b1f" opacity="0.8"/>
                <circle cx="250" cy="32" r="4.5" fill="#4a3322" opacity="0.8"/>
                <circle cx="265" cy="40" r="3.5" fill="#3d2b1f" opacity="0.8"/>
                <circle cx="245" cy="48" r="3" fill="#4a3322" opacity="0.7"/>
                <circle cx="258" cy="50" r="4" fill="#3d2b1f" opacity="0.7"/>
                <circle cx="240" cy="42" r="2.5" fill="#4a3322" opacity="0.6"/>
              </g>

              <g id="dt-tank-wire" data-part="water-tank">
                <rect x="375" y="80" width="55" height="180" rx="6" fill="#181818" stroke="#333" stroke-width="1.5"/>
                <rect x="380" y="120" width="45" height="135" rx="3" fill="url(#waterGrad)"/>
                <line x1="378" y1="140" x2="373" y2="140" stroke="#444" stroke-width="1"/>
                <line x1="378" y1="180" x2="373" y2="180" stroke="#444" stroke-width="1"/>
                <line x1="378" y1="220" x2="373" y2="220" stroke="#444" stroke-width="1"/>
                <text x="370" y="143" text-anchor="end" font-size="7" fill="#555">MAX</text>
                <text x="370" y="223" text-anchor="end" font-size="7" fill="#555">MIN</text>
                <rect x="380" y="78" width="45" height="8" rx="3" fill="#2a2a2a" stroke="#3a3a3a" stroke-width="1"/>
              </g>

              <g data-part="grinder">
                <rect x="195" y="115" width="110" height="50" rx="4" fill="#1a1a1a" stroke="#2a2a2a" stroke-width="1"/>
                <circle cx="250" cy="140" r="15" fill="none" stroke="#333" stroke-width="1.5"/>
                <circle cx="250" cy="140" r="8" fill="none" stroke="#333" stroke-width="1"/>
                <line x1="250" y1="125" x2="250" y2="129" stroke="#444" stroke-width="1"/>
                <line x1="265" y1="140" x2="261" y2="140" stroke="#444" stroke-width="1"/>
                <line x1="250" y1="155" x2="250" y2="151" stroke="#444" stroke-width="1"/>
                <line x1="235" y1="140" x2="239" y2="140" stroke="#444" stroke-width="1"/>
                <rect x="310" y="130" width="30" height="20" rx="3" fill="#1e1e1e" stroke="#2a2a2a" stroke-width="1"/>
                <text x="325" y="143" text-anchor="middle" font-size="7" fill="#666">FINE</text>
              </g>

              <g data-part="brew-group">
                <rect x="185" y="175" width="130" height="80" rx="6" fill="#151515" stroke="#2a2a2a" stroke-width="1.5"/>
                <rect id="dt-board-wire" x="200" y="190" width="100" height="50" rx="3" fill="#111" stroke="#222" stroke-width="1"/>
                <circle cx="325" cy="215" r="12" fill="#1a1a1a" stroke="#333" stroke-width="1"/>
                <text x="325" y="218" text-anchor="middle" font-size="7" fill="#666">BAR</text>
                <line x1="325" y1="208" x2="328" y2="215" stroke="#888" stroke-width="1" stroke-linecap="round"/>
                <rect x="235" y="255" width="30" height="8" rx="2" fill="#222" stroke="#333" stroke-width="1"/>
                <rect x="240" y="263" width="8" height="12" rx="2" fill="#1a1a1a" stroke="#2a2a2a" stroke-width="0.8"/>
                <rect x="252" y="263" width="8" height="12" rx="2" fill="#1a1a1a" stroke="#2a2a2a" stroke-width="0.8"/>
              </g>

              <g data-part="control-panel">
                <rect x="160" y="290" width="180" height="65" rx="6" fill="#181818" stroke="#2a2a2a" stroke-width="1.5"/>
                <rect x="175" y="300" width="80" height="30" rx="3" fill="#0a0a0a" stroke="#222" stroke-width="1"/>
                <text x="215" y="318" text-anchor="middle" font-family="monospace" font-size="9" fill="#4a4a4a">READY</text>
                <circle cx="280" cy="310" r="8" fill="#1e1e1e" stroke="#333" stroke-width="1"/>
                <circle cx="300" cy="310" r="8" fill="#1e1e1e" stroke="#333" stroke-width="1"/>
                <circle cx="320" cy="310" r="8" fill="#1e1e1e" stroke="#333" stroke-width="1"/>
                <text x="280" y="313" text-anchor="middle" font-size="8" fill="#666">☕</text>
                <text x="300" y="313" text-anchor="middle" font-size="8" fill="#666">🔥</text>
                <text x="320" y="313" text-anchor="middle" font-size="8" fill="#666">⚡</text>
                <circle cx="175" cy="345" r="3" fill="#2a5a2a" class="led-light"/>
                <text x="185" y="348" font-size="7" fill="#444">PWR</text>
              </g>

              <g data-part="drip-tray">
                <rect x="150" y="420" width="200" height="20" rx="4" fill="#1e1e1e" stroke="#2a2a2a" stroke-width="1.5"/>
                <line x1="170" y1="424" x2="170" y2="436" stroke="#2a2a2a" stroke-width="0.8"/>
                <line x1="190" y1="424" x2="190" y2="436" stroke="#2a2a2a" stroke-width="0.8"/>
                <line x1="210" y1="424" x2="210" y2="436" stroke="#2a2a2a" stroke-width="0.8"/>
                <line x1="230" y1="424" x2="230" y2="436" stroke="#2a2a2a" stroke-width="0.8"/>
                <line x1="250" y1="424" x2="250" y2="436" stroke="#2a2a2a" stroke-width="0.8"/>
                <line x1="270" y1="424" x2="270" y2="436" stroke="#2a2a2a" stroke-width="0.8"/>
                <line x1="290" y1="424" x2="290" y2="436" stroke="#2a2a2a" stroke-width="0.8"/>
                <line x1="310" y1="424" x2="310" y2="436" stroke="#2a2a2a" stroke-width="0.8"/>
                <line x1="330" y1="424" x2="330" y2="436" stroke="#2a2a2a" stroke-width="0.8"/>
                <rect x="140" y="440" width="220" height="12" rx="3" fill="#161616" stroke="#2a2a2a" stroke-width="1"/>
              </g>

              <g class="cup-group">
                <path d="M220,370 L220,410 Q220,420 230,420 L270,420 Q280,420 280,410 L280,370 Z" fill="#2a2a2a" stroke="#444" stroke-width="1.2"/>
                <path d="M280,380 Q300,380 300,395 Q300,410 280,410" fill="none" stroke="#444" stroke-width="1.5"/>
                <rect x="224" y="385" width="52" height="32" rx="2" fill="url(#coffeeGrad)" opacity="0.9"/>
                <ellipse cx="250" cy="386" rx="24" ry="3" fill="#5a4030" opacity="0.6"/>
              </g>
            </svg>
            <!-- Callout -->
            <div style="position: absolute; bottom: 40px; text-align: center;">
              <div style="color: #00f3ff; font-size: 14px; font-weight: bold; font-family: monospace;">KM-2026-X99</div>
              <div style="color: #888; font-size: 10px;">Lokasyon: Kadıköy Şubesi</div>
              <div style="color: #888; font-size: 10px;">Durum: Aktif (As-Maintained)</div>
            </div>
          </div>

          <!-- Right Area: Timeline & Details (Scene 2) -->
          <div id="dt-right-panel" style="width: 300px; padding: 20px; opacity: 0; background: #0a0c10; display: flex; flex-direction: column;">
            <div style="color: #fff; font-size: 14px; font-weight: bold; margin-bottom: 20px; border-bottom: 1px solid #333; padding-bottom: 10px;">Konfigürasyon Tarihçesi</div>
            
            <div style="position: relative; padding-left: 20px; flex: 1;">
              <!-- Timeline Line -->
              <div style="position: absolute; left: 6px; top: 10px; bottom: 10px; width: 2px; background: #333;"></div>
              
              <!-- T1 -->
              <div class="dt-timeline-item" style="position: relative; margin-bottom: 20px; opacity: 0; transform: translateX(20px);">
                <div style="position: absolute; left: -20px; top: 4px; width: 10px; height: 10px; border-radius: 50%; background: #00f3ff; border: 2px solid #000;"></div>
                <div style="color: #00f3ff; font-size: 10px; font-family: monospace;">12 Ocak 2024</div>
                <div style="color: #fff; font-size: 12px; margin-top: 3px;">Üretildi (Baseline v1.0)</div>
                <div style="color: #666; font-size: 10px; margin-top: 2px;">Orijinal fabrika çıkışı.</div>
              </div>

              <!-- T2 -->
              <div class="dt-timeline-item" style="position: relative; margin-bottom: 20px; opacity: 0; transform: translateX(20px);">
                <div style="position: absolute; left: -20px; top: 4px; width: 10px; height: 10px; border-radius: 50%; background: #2ed573; border: 2px solid #000;"></div>
                <div style="color: #2ed573; font-size: 10px; font-family: monospace;">5 Mart 2024</div>
                <div style="color: #fff; font-size: 12px; margin-top: 3px;">CR #45 Uygulandı</div>
                <div style="color: #666; font-size: 10px; margin-top: 2px;">Su tankı (CM-KM-002) v2.0 ile değiştirildi (2L kapasite).</div>
              </div>

              <!-- T3 -->
              <div class="dt-timeline-item" style="position: relative; margin-bottom: 20px; opacity: 0; transform: translateX(20px);">
                <div style="position: absolute; left: -20px; top: 4px; width: 10px; height: 10px; border-radius: 50%; background: #ffa502; border: 2px solid #000;"></div>
                <div style="color: #ffa502; font-size: 10px; font-family: monospace;">18 Eylül 2025</div>
                <div style="color: #fff; font-size: 12px; margin-top: 3px;">Saha Bakımı (Yazılım)</div>
                <div style="color: #666; font-size: 10px; margin-top: 2px;">Teknisyen Ali, Ana Kart yazılımını v2.1'e güncelledi.</div>
              </div>
            </div>
            
            <button id="dt-report-btn" style="background: #333; color: #fff; border: 1px solid #555; padding: 8px; border-radius: 4px; font-size: 11px; cursor: pointer; opacity: 0;">Rapor Oluştur (Toplu Sorgu)</button>
          </div>

          <!-- Map Overlay (Scene 3) -->
          <div id="dt-map-overlay" style="position: absolute; inset: 0; background: rgba(10, 12, 16, 0.95); z-index: 60; opacity: 0; pointer-events: none; padding: 20px; display: flex; flex-direction: column;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
              <div>
                <h3 style="color: #fff; margin: 0 0 10px 0;">Risk Raporu: Eski Pompa Tespiti</h3>
                <div style="background: #222; border: 1px solid #444; padding: 8px; border-radius: 4px; color: #aaa; font-size: 11px; font-family: monospace; display: inline-block;">
                  > SELECT location FROM assets WHERE pump_version = 'v1.0' AND status = 'active';
                </div>
              </div>
              <div style="background: rgba(255, 51, 51, 0.2); border: 1px solid #ff3333; padding: 10px 15px; border-radius: 4px; text-align: center;">
                <div style="color: #ff3333; font-size: 24px; font-weight: bold;" id="dt-count">0</div>
                <div style="color: #ff3333; font-size: 10px;">Riskli Makine</div>
              </div>
            </div>
            
            <div style="flex: 1; position: relative; margin-top: 20px; background: #111; border: 1px solid #333; border-radius: 6px; overflow: hidden;">
              <!-- Simple Grid Map -->
              <svg width="100%" height="100%">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#222" stroke-width="1"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
                <!-- Map Dots (Added dynamically in JS) -->
                <g id="dt-map-dots"></g>
              </svg>
            </div>
          </div>

        </div>
        
        <!-- Status Text -->
        <div id="dt-status-bar" style="position: absolute; bottom: 0; left: 0; right: 0; background: #000; border-top: 1px solid #222; padding: 8px 20px; color: #888; font-size: 10px; font-family: monospace; text-align: center; z-index: 70;">
          SİSTEM HAZIR.
        </div>
      </div>
    `;

    const btn = document.getElementById('dt-play-btn');
    let isPlaying = false;

    if (typeof gsap !== 'undefined') {
      btn.addEventListener('click', () => {
        if (isPlaying) return;
        isPlaying = true;
        btn.style.opacity = '0.5';

        // Reset elements
        gsap.set('#dt-search-text', { innerHTML: '', borderRightColor: 'transparent' });
        gsap.set('#dt-left-panel, #dt-right-panel', { opacity: 0 });
        gsap.set('.dt-timeline-item', { opacity: 0, x: 20 });
        gsap.set('#dt-report-btn', { opacity: 0 });
        gsap.set('#dt-map-overlay', { opacity: 0 });
        gsap.set('#dt-count', { innerHTML: '0' });

        const dotsContainer = document.getElementById('dt-map-dots');
        dotsContainer.innerHTML = '';
        for (let i = 0; i < 14; i++) {
          const x = 50 + Math.random() * 400;
          const y = 50 + Math.random() * 200;
          dotsContainer.innerHTML += `<circle class="map-dot" cx="${x}" cy="${y}" r="4" fill="#555" opacity="0"></circle>
                                      <circle class="map-pulse" cx="${x}" cy="${y}" r="4" fill="none" stroke="#ff3333" opacity="0"></circle>`;
        }

        const tl = gsap.timeline({ onComplete: () => { isPlaying = false; btn.style.opacity = '1'; } });
        const stat = document.getElementById('dt-status-bar');

        // Scene 1: Search
        tl.call(() => { stat.innerHTML = "Adım 1: Kullanıcı belirli bir makinenin kaydını arıyor (İzlenebilirlik)..."; })
          .to('#dt-search-text', { borderRightColor: '#fff', duration: 0.1, repeat: 3, yoyo: true })
          .call(() => {
            const text = "Seri No: KM-2026-X99 (Kadıköy)";
            gsap.to({}, {
              duration: 1.5, onUpdate: function () {
                const progress = Math.floor(this.progress() * text.length);
                document.getElementById('dt-search-text').innerHTML = text.substring(0, progress);
              }
            });
          })
          .to({}, { duration: 1.8 }) // wait for typing
          .to('#dt-search-bar', { y: -50, opacity: 0, duration: 0.5, ease: 'power2.in' });

        // Scene 2: Digital Twin & Timeline
        tl.call(() => { stat.innerHTML = "Adım 2: Makinenin Dijital İkizi (Digital Twin) ve tarihçesi yükleniyor..."; })
          .to('#dt-left-panel', { opacity: 1, duration: 0.8 })
          .to('#dt-right-panel', { opacity: 1, duration: 0.5 }, "-=0.3")

          // Timeline 1
          .to('.dt-timeline-item:nth-child(2)', { opacity: 1, x: 0, duration: 0.5, ease: 'back.out(1.5)' })
          // Timeline 2 & flash tank
          .to('.dt-timeline-item:nth-child(3)', { opacity: 1, x: 0, duration: 0.5, ease: 'back.out(1.5)' }, "+=0.5")
          .to('#dt-tank-wire', { stroke: '#2ed573', strokeWidth: 3, opacity: 1, duration: 0.3, repeat: 3, yoyo: true }, "-=0.5")
          // Timeline 3 & flash board
          .to('.dt-timeline-item:nth-child(4)', { opacity: 1, x: 0, duration: 0.5, ease: 'back.out(1.5)' }, "+=0.5")
          .to('#dt-board-wire', { stroke: '#ffa502', strokeWidth: 3, opacity: 1, duration: 0.3, repeat: 3, yoyo: true }, "-=0.5")

          .to('#dt-report-btn', { opacity: 1, duration: 0.3 }, "+=0.5")
          .to({}, { duration: 1.5 }); // Pause to read

        // Scene 3: Map Report
        tl.call(() => { stat.innerHTML = "Adım 3: Kalite Müdürü sistemden eski versiyon (V1.0) parçaları bulmak için Rapor çekiyor..."; })
          .to('#dt-report-btn', { background: '#0055ff', color: '#fff', duration: 0.2 })
          .to('#dt-map-overlay', { opacity: 1, duration: 0.8 }, "+=0.3")

          // Animate dots appearing
          .to('.map-dot', { opacity: 1, duration: 0.5, stagger: 0.05 })
          // Turn them red and update counter
          .to('.map-dot', { fill: '#ff3333', duration: 0.5, stagger: 0.05 }, "+=0.5")
          .to({}, {
            duration: 1.4, onUpdate: function () {
              document.getElementById('dt-count').innerHTML = Math.floor(this.progress() * 14);
            }
          }, "-=1.2")
          // Pulses
          .to('.map-pulse', { r: 15, opacity: 1, duration: 1, repeat: -1, yoyo: true, stagger: 0.1 }, "-=0.5")
          .to({}, { duration: 3 }); // Final hold
      });
    }
  },

  /* ─── AR Audit Animation (Clause 5.6) ─── */
  createARAudit(containerId, data) {
    const c = document.getElementById(containerId);
    if (!c) return;

    // We will use a simplified version of the coffee machine for the scan, 
    // or we can use the same detailed one but scaled. Let's use a sleek UI.

    c.innerHTML = `
      <div class="ar-container reveal" style="background: #0f1115; border: 1px solid #333; border-radius: 8px; overflow: hidden; position: relative; width: 100%; height: 600px; font-family: 'Inter', sans-serif; display: flex; flex-direction: column;">
        
        <!-- Header (Tablet UI) -->
        <div style="background: #1a1c23; border-bottom: 1px solid #2a2d36; padding: 12px 20px; display: flex; justify-content: space-between; align-items: center; z-index: 10;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <div style="width: 12px; height: 12px; border-radius: 50%; background: #ff3333; animation: pulse 2s infinite;"></div>
            <div style="color: #fff; font-size: 13px; font-weight: bold; letter-spacing: 1px;">CM-AUDIT // AR VISION</div>
          </div>
          <button id="ar-play-btn" style="background: #00f3ff; color: #000; border: none; padding: 6px 16px; border-radius: 4px; font-weight: bold; font-size: 11px; cursor: pointer; transition: all 0.3s;">TETKİKİ BAŞLAT</button>
        </div>

        <!-- Main AR View -->
        <div style="flex: 1; position: relative; display: flex; overflow: hidden; background: #000;">
          
          <!-- Camera Feed (Background) -->
          <div id="ar-camera-feed" style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; opacity: 0.6; filter: grayscale(50%) contrast(1.2);">
            <!-- Simplified Machine Silhouette -->
            <svg viewBox="0 0 500 520" style="width: 350px; height: 360px; filter: drop-shadow(0 0 20px rgba(255,255,255,0.1));">
               <rect x="130" y="60" width="240" height="380" rx="12" fill="#222" stroke="#444" stroke-width="2"/>
               <rect x="195" y="115" width="110" height="50" rx="4" fill="#111" stroke="#333" stroke-width="1"/>
               <!-- Valve Area (V1.0 physically) -->
               <g id="ar-physical-valve" opacity="0.3">
                 <rect x="200" y="190" width="100" height="50" rx="3" fill="#331111" stroke="#ff3333" stroke-width="2"/>
                 <text x="250" y="220" text-anchor="middle" font-size="14" fill="#ff3333" font-family="monospace">V1.0 (OLD)</text>
               </g>
            </svg>
          </div>

          <!-- AR Overlay Grid -->
          <div style="position: absolute; inset: 0; background-image: linear-gradient(rgba(0, 243, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 243, 255, 0.1) 1px, transparent 1px); background-size: 40px 40px; pointer-events: none; opacity: 0.5;"></div>
          
          <!-- Scanner Line -->
          <div id="ar-scanner" style="position: absolute; top: 0; left: 0; right: 0; height: 4px; background: #00f3ff; box-shadow: 0 0 20px #00f3ff, 0 0 40px #00f3ff; opacity: 0; z-index: 5;"></div>

          <!-- UI Elements -->
          <div style="position: absolute; inset: 20px; pointer-events: none; display: flex; flex-direction: column; justify-content: space-between; z-index: 20;">
            
            <!-- Target Reticle -->
            <div style="position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 300px; height: 350px; border: 2px solid rgba(0, 243, 255, 0.3); border-radius: 20px;">
              <div style="position: absolute; top: -2px; left: -2px; width: 30px; height: 30px; border-top: 4px solid #00f3ff; border-left: 4px solid #00f3ff;"></div>
              <div style="position: absolute; top: -2px; right: -2px; width: 30px; height: 30px; border-top: 4px solid #00f3ff; border-right: 4px solid #00f3ff;"></div>
              <div style="position: absolute; bottom: -2px; left: -2px; width: 30px; height: 30px; border-bottom: 4px solid #00f3ff; border-left: 4px solid #00f3ff;"></div>
              <div style="position: absolute; bottom: -2px; right: -2px; width: 30px; height: 30px; border-bottom: 4px solid #00f3ff; border-right: 4px solid #00f3ff;"></div>
            </div>

            <!-- Left HUD: FCA Status -->
            <div id="ar-hud-fca" style="background: rgba(10, 12, 16, 0.85); border: 1px solid #333; padding: 15px; border-radius: 8px; width: 220px; opacity: 0; backdrop-filter: blur(5px);">
              <div style="color: #888; font-size: 10px; margin-bottom: 10px; letter-spacing: 1px;">ADIM 1</div>
              <div style="color: #fff; font-size: 14px; font-weight: bold; margin-bottom: 15px;">FCA: İşlevsel Tetkik</div>
              
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 11px;">
                <span style="color: #aaa;">Su Sıcaklığı:</span>
                <span id="ar-temp-val" style="color: #fff; font-family: monospace;">-- °C</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 15px; font-size: 11px;">
                <span style="color: #aaa;">Basınç:</span>
                <span id="ar-pres-val" style="color: #fff; font-family: monospace;">-- BAR</span>
              </div>

              <div id="ar-fca-result" style="background: #222; border: 1px solid #444; color: #888; text-align: center; padding: 8px; font-size: 12px; font-weight: bold; border-radius: 4px;">
                BEKLENİYOR
              </div>
            </div>

            <!-- Right HUD: PCA Status -->
            <div id="ar-hud-pca" style="position: absolute; right: 0; top: 0; background: rgba(10, 12, 16, 0.85); border: 1px solid #333; padding: 15px; border-radius: 8px; width: 260px; opacity: 0; backdrop-filter: blur(5px);">
              <div style="color: #888; font-size: 10px; margin-bottom: 10px; letter-spacing: 1px;">ADIM 2</div>
              <div style="color: #fff; font-size: 14px; font-weight: bold; margin-bottom: 15px;">PCA: Fiziksel Tetkik</div>
              
              <div style="display: flex; flex-direction: column; gap: 10px; font-size: 11px;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="color: #aaa;">As-Designed (BOM):</span>
                  <span style="background: #112233; color: #00f3ff; padding: 3px 6px; border-radius: 3px; font-family: monospace;">Valf V2.0</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="color: #aaa;">As-Built (Kamera):</span>
                  <span id="ar-built-val" style="background: #222; color: #888; padding: 3px 6px; border-radius: 3px; font-family: monospace;">Taranıyor...</span>
                </div>
              </div>

              <div id="ar-pca-result" style="margin-top: 15px; background: #222; border: 1px solid #444; color: #888; text-align: center; padding: 8px; font-size: 12px; font-weight: bold; border-radius: 4px;">
                BEKLENİYOR
              </div>
            </div>
            
            <!-- Center Alert (Final Result) -->
            <div id="ar-final-alert" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%) scale(0.8); background: rgba(255, 51, 51, 0.95); border: 2px solid #ff0000; box-shadow: 0 0 30px rgba(255,0,0,0.5); padding: 30px; border-radius: 12px; text-align: center; width: 350px; opacity: 0; backdrop-filter: blur(10px);">
              <div style="color: #fff; font-size: 32px; margin-bottom: 10px;">⚠️</div>
              <div style="color: #fff; font-size: 20px; font-weight: bold; margin-bottom: 10px;">TESLİMAT KİLİTLENDİ</div>
              <div style="color: #ffcccc; font-size: 13px; margin-bottom: 15px;">FCA başarılı olsa bile, fiziksel uyumsuzluk (PCA Hatalı) tespit edildi. Ürün sevk edilemez.</div>
              <div style="background: #000; color: #ff3333; padding: 8px; font-family: monospace; font-size: 11px; border-radius: 4px;">
                DÜZELTİCİ FAALİYET (CAPA) AÇILDI.
              </div>
            </div>

          </div>
        </div>
        
        <!-- Status Bar -->
        <div id="ar-status-text" style="background: #000; border-top: 1px solid #222; padding: 10px 20px; color: #00f3ff; font-size: 12px; font-family: monospace;">
          SİSTEM HAZIR. Denetimi başlatmak için butona tıklayın.
        </div>
      </div>
    `;

    const btn = document.getElementById('ar-play-btn');
    let isPlaying = false;

    if (typeof gsap !== 'undefined') {
      btn.addEventListener('click', () => {
        if (isPlaying) return;
        isPlaying = true;
        btn.style.opacity = '0.5';

        // Reset
        gsap.set('#ar-hud-fca, #ar-hud-pca, #ar-final-alert', { opacity: 0 });
        gsap.set('#ar-scanner', { top: 0, opacity: 0 });
        gsap.set('#ar-physical-valve', { opacity: 0.3 });
        gsap.set('#ar-final-alert', { scale: 0.8 });

        document.getElementById('ar-temp-val').innerText = '-- °C';
        document.getElementById('ar-pres-val').innerText = '-- BAR';

        const fcaRes = document.getElementById('ar-fca-result');
        fcaRes.innerHTML = 'BEKLENİYOR';
        fcaRes.style.background = '#222';
        fcaRes.style.color = '#888';
        fcaRes.style.borderColor = '#444';

        const builtVal = document.getElementById('ar-built-val');
        builtVal.innerHTML = 'Taranıyor...';
        builtVal.style.background = '#222';
        builtVal.style.color = '#888';

        const pcaRes = document.getElementById('ar-pca-result');
        pcaRes.innerHTML = 'BEKLENİYOR';
        pcaRes.style.background = '#222';
        pcaRes.style.color = '#888';
        pcaRes.style.borderColor = '#444';

        const stat = document.getElementById('ar-status-text');

        const tl = gsap.timeline({ onComplete: () => { isPlaying = false; btn.style.opacity = '1'; } });

        // Phase 1: FCA (Functional Audit)
        tl.call(() => { stat.innerText = "> FCA BAŞLATILIYOR: Makine işlevselliği test ediliyor..."; })
          .to('#ar-hud-fca', { opacity: 1, duration: 0.5 })
          .to({}, {
            duration: 1, onUpdate: function () {
              document.getElementById('ar-temp-val').innerText = Math.floor(this.progress() * 92) + ' °C';
              document.getElementById('ar-pres-val').innerText = Math.floor(this.progress() * 15) + ' BAR';
            }
          })
          .call(() => {
            document.getElementById('ar-temp-val').innerText = '92 °C';
            document.getElementById('ar-pres-val').innerText = '15 BAR';
            fcaRes.innerHTML = 'FCA: BAŞARILI (PASS)';
            fcaRes.style.background = 'rgba(46, 213, 115, 0.2)';
            fcaRes.style.color = '#2ed573';
            fcaRes.style.borderColor = '#2ed573';
            stat.innerText = "> FCA BAŞARILI: Makine teknik olarak kusursuz çalışıyor.";
          })
          .to({}, { duration: 1.5 });

        // Phase 2: PCA (Physical Audit via AR)
        tl.call(() => { stat.innerText = "> PCA BAŞLATILIYOR: Dijital İkiz (BOM) ile Fiziksel Donanım karşılaştırılıyor..."; })
          .to('#ar-hud-pca', { opacity: 1, x: -10, duration: 0.5 })
          .to('#ar-scanner', { opacity: 1, duration: 0.2 })
          .to('#ar-scanner', { top: '100%', duration: 2, ease: 'linear', repeat: 1, yoyo: true })
          .call(() => {
            document.getElementById('ar-physical-valve').style.opacity = '1';
          }, null, "-=1.5") // Highlight valve during scan
          .to('#ar-scanner', { opacity: 0, duration: 0.2 })
          .call(() => {
            builtVal.innerHTML = 'Valf V1.0';
            builtVal.style.background = 'rgba(255, 51, 51, 0.2)';
            builtVal.style.color = '#ff3333';

            pcaRes.innerHTML = 'PCA: BAŞARISIZ (FAIL)';
            pcaRes.style.background = 'rgba(255, 51, 51, 0.2)';
            pcaRes.style.color = '#ff3333';
            pcaRes.style.borderColor = '#ff3333';

            stat.innerText = "> PCA HATASI: Üretim hattında yanlış/eski versiyon parça (V1.0) kullanılmış!";
          })
          .to({}, { duration: 1 });

        // Phase 3: Lockdown
        tl.to('#ar-final-alert', { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.5)' })
          .call(() => { stat.innerText = "> SİSTEM KİLİDİ AKTİF: Form kabulü (Formal Acceptance) reddedildi."; })
          .to({}, { duration: 2 });
      });
    }
  },

  /* ─── CMP Defense UI Animation (Annex A) ─── */
  createCMPDefenseUI(containerId, data) {
    const c = document.getElementById(containerId);
    if (!c) return;

    c.innerHTML = `
      <div class="cmp-ui-container reveal" style="background: #0f1115; border: 1px solid #333; border-radius: 8px; overflow: hidden; position: relative; width: 100%; height: 600px; font-family: 'JetBrains Mono', monospace; display: flex; flex-direction: column;">
        
        <!-- Header -->
        <div style="background: #111a22; border-bottom: 1px solid #1f2e3d; padding: 12px 20px; display: flex; justify-content: space-between; align-items: center; z-index: 10;">
          <div style="display: flex; align-items: center; gap: 15px;">
            <div style="color: #4a9eff; font-size: 14px; font-weight: bold; letter-spacing: 1px;">DEFENSE-PLM // SECURE CORE</div>
            <div style="color: #666; font-size: 10px;">AĞ: GİZLİ (KAPALI DEVRE)</div>
          </div>
          <button id="cmp-play-btn" style="background: #4a9eff; color: #000; border: none; padding: 6px 16px; border-radius: 4px; font-weight: bold; font-size: 11px; cursor: pointer; transition: all 0.3s;">SİMÜLASYONU BAŞLAT</button>
        </div>

        <!-- Main Workspace -->
        <div style="flex: 1; display: flex; position: relative;">
          
          <!-- Left Panel: Rules (CMP Setup) -->
          <div style="flex: 1; border-right: 1px solid #1f2e3d; padding: 20px; display: flex; flex-direction: column; background: #0a0c10;">
            <div style="color: #aaa; font-size: 11px; margin-bottom: 20px; text-transform: uppercase;">Ana Yüklenici (Sistem Yöneticisi) Ekranı</div>
            
            <div style="background: #111a22; border: 1px solid #1f2e3d; border-radius: 6px; padding: 15px; margin-bottom: 15px;">
              <div style="color: #4a9eff; font-size: 13px; font-weight: bold; margin-bottom: 10px;">Konfigürasyon Yönetim Planı (CMP) Kuralları</div>
              
              <div style="display: flex; flex-direction: column; gap: 10px; font-size: 11px;">
                <div style="display: flex; justify-content: space-between;">
                  <span style="color: #666;">Kural 1.1:</span>
                  <span style="color: #fff;">Radar Değişiklik Onayı -> Alt Yüklenici</span>
                </div>
                <div style="display: flex; justify-content: space-between;">
                  <span style="color: #666;">Kural 1.2:</span>
                  <span style="color: #fff;">Sistem Değişiklik Onayı -> CCB (Müşteri)</span>
                </div>
                <div style="display: flex; justify-content: space-between; border-top: 1px dashed #333; padding-top: 10px;">
                  <span style="color: #666;">Madde 3.2 İsimlendirme Formatı:</span>
                  <span id="cmp-format-rule" style="color: #ffcc00; font-weight: bold; background: rgba(255, 204, 0, 0.1); padding: 2px 6px; border-radius: 3px; opacity: 0.3;">TANIMLANMADI</span>
                </div>
              </div>
            </div>
            
            <!-- Terminal Log -->
            <div style="flex: 1; background: #000; border: 1px solid #222; border-radius: 6px; padding: 10px; overflow: hidden; position: relative;">
              <div style="color: #444; font-size: 10px; margin-bottom: 5px;">>_ SYSTEM_LOG</div>
              <div id="cmp-sys-log" style="color: #00f3ff; font-size: 10px; white-space: pre-wrap;">Sistem Hazır. CMP kuralları bekleniyor...</div>
            </div>
          </div>

          <!-- Right Panel: Subcontractor Action -->
          <div style="flex: 1; padding: 20px; display: flex; flex-direction: column; background: #0a0c10; position: relative;">
            <div style="color: #aaa; font-size: 11px; margin-bottom: 20px; text-transform: uppercase;">Alt Yüklenici (Radar Firması) Ekranı</div>
            
            <div id="cmp-upload-box" style="border: 2px dashed #333; border-radius: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 150px; background: #111; opacity: 0.3; transition: all 0.3s;">
              <div style="font-size: 24px; margin-bottom: 10px;">📁</div>
              <div style="color: #888; font-size: 12px;">Yeni Tasarım / Yazılım Yükle</div>
            </div>

            <!-- Upload Attempt UI -->
            <div id="cmp-upload-progress" style="margin-top: 20px; opacity: 0;">
              <div style="display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 5px;">
                <span style="color: #ccc;">Yüklenen Dosya:</span>
                <span id="cmp-filename" style="color: #fff;">Radar_Son_Versiyon_Düzeltilmiş.zip</span>
              </div>
              <div style="width: 100%; height: 6px; background: #222; border-radius: 3px; overflow: hidden;">
                <div id="cmp-progress-bar" style="width: 0%; height: 100%; background: #4a9eff;"></div>
              </div>
            </div>

            <!-- Validation Result -->
            <div id="cmp-validation-result" style="margin-top: 20px; padding: 15px; border-radius: 6px; opacity: 0; transform: translateY(10px);">
              <div id="cmp-val-icon" style="font-size: 20px; margin-bottom: 5px;"></div>
              <div id="cmp-val-title" style="font-weight: bold; font-size: 13px; margin-bottom: 5px;"></div>
              <div id="cmp-val-desc" style="font-size: 11px;"></div>
            </div>
            
          </div>
        </div>
      </div>
    `;

    const btn = document.getElementById('cmp-play-btn');
    let isPlaying = false;

    if (typeof gsap !== 'undefined') {
      btn.addEventListener('click', () => {
        if (isPlaying) return;
        isPlaying = true;
        btn.style.opacity = '0.5';

        // Reset elements
        gsap.set('#cmp-format-rule', { innerHTML: 'TANIMLANMADI', opacity: 0.3 });
        gsap.set('#cmp-upload-box', { opacity: 0.3, borderColor: '#333' });
        gsap.set('#cmp-upload-progress', { opacity: 0 });
        gsap.set('#cmp-progress-bar', { width: '0%', background: '#4a9eff' });
        gsap.set('#cmp-validation-result', { opacity: 0, y: 10 });

        const sysLog = document.getElementById('cmp-sys-log');
        sysLog.innerHTML = 'Sistem Hazır. CMP kuralları bekleniyor...\n';

        const tl = gsap.timeline({ onComplete: () => { isPlaying = false; btn.style.opacity = '1'; } });

        // Phase 1: Rule Definition
        tl.call(() => {
          sysLog.innerHTML += '> Admin: CMP Madde 3.2 İsimlendirme formatı zorunlu kılındı.\n';
        })
          .to('#cmp-format-rule', { opacity: 1, duration: 0.5 })
          .call(() => {
            const ruleText = "XXX-RRR-YYY";
            gsap.to({}, {
              duration: 1, onUpdate: function () {
                const progress = Math.floor(this.progress() * ruleText.length);
                document.getElementById('cmp-format-rule').innerHTML = ruleText.substring(0, progress);
              }
            });
          })
          .to({}, { duration: 1.5 })
          .call(() => {
            sysLog.innerHTML += '> CMP Kuralları PLM motoruna gömüldü. Sistem kilitli.\n\n';
            document.getElementById('cmp-upload-box').style.opacity = '1';
            document.getElementById('cmp-upload-box').style.borderColor = '#4a9eff';
          });

        // Phase 2: Wrong Upload
        tl.to({}, { duration: 1 })
          .call(() => {
            sysLog.innerHTML += '> Alt Yüklenici yükleme başlattı...\n';
            document.getElementById('cmp-filename').innerHTML = 'Radar_Son_Versiyon_Düzeltilmiş.zip';
            document.getElementById('cmp-filename').style.color = '#ffaa00';
          })
          .to('#cmp-upload-progress', { opacity: 1, duration: 0.3 })
          .to('#cmp-progress-bar', { width: '100%', duration: 1.5, ease: 'power1.inOut' })
          .call(() => {
            sysLog.innerHTML += '> Kural Doğrulama (Rule Engine) çalışıyor...\n';
          })
          .to('#cmp-progress-bar', { background: '#ff3333', duration: 0.2 })
          .call(() => {
            sysLog.innerHTML += '> HATA: Uyumsuz format tespit edildi. İşlem reddedildi.\n\n';

            const valBox = document.getElementById('cmp-validation-result');
            valBox.style.background = 'rgba(255, 51, 51, 0.1)';
            valBox.style.border = '1px solid #ff3333';
            document.getElementById('cmp-val-icon').innerHTML = '❌';
            document.getElementById('cmp-val-title').innerHTML = 'YÜKLEME REDDEDİLDİ';
            document.getElementById('cmp-val-title').style.color = '#ff3333';
            document.getElementById('cmp-val-desc').innerHTML = 'CMP Madde 3.2 İsimlendirme Kurallarına Uyumsuzluk. Lütfen onaylı formatı (XXX-RRR-YYY) kullanın.';
            document.getElementById('cmp-val-desc').style.color = '#ffaaaa';
          })
          .to('#cmp-validation-result', { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.5)' })
          .to({}, { duration: 2.5 });

        // Phase 3: Correct Upload
        tl.to('#cmp-validation-result', { opacity: 0, y: 10, duration: 0.3 })
          .to('#cmp-upload-progress', { opacity: 0, duration: 0.3 })
          .set('#cmp-progress-bar', { width: '0%', background: '#4a9eff' })
          .call(() => {
            sysLog.innerHTML += '> Alt Yüklenici dosya adını düzelterek tekrar yüklüyor...\n';
            document.getElementById('cmp-filename').innerHTML = 'RDR-SUB-001.zip';
            document.getElementById('cmp-filename').style.color = '#2ed573';
          })
          .to('#cmp-upload-progress', { opacity: 1, duration: 0.3 })
          .to('#cmp-progress-bar', { width: '100%', duration: 1.5, ease: 'power1.inOut' })
          .call(() => {
            sysLog.innerHTML += '> Kural Doğrulama (Rule Engine) çalışıyor...\n';
          })
          .to('#cmp-progress-bar', { background: '#2ed573', duration: 0.2 })
          .call(() => {
            sysLog.innerHTML += '> BAŞARILI: Format doğrulandı. Yeni Temel Çizgi (Baseline) oluşturuldu.\n';

            const valBox = document.getElementById('cmp-validation-result');
            valBox.style.background = 'rgba(46, 213, 115, 0.1)';
            valBox.style.border = '1px solid #2ed573';
            document.getElementById('cmp-val-icon').innerHTML = '✅';
            document.getElementById('cmp-val-title').innerHTML = 'YÜKLEME KABUL EDİLDİ';
            document.getElementById('cmp-val-title').style.color = '#2ed573';
            document.getElementById('cmp-val-desc').innerHTML = 'Tasarım PLM sistemine eklendi. Yeni revizyon güvence altına alındı.';
            document.getElementById('cmp-val-desc').style.color = '#aaffcc';
          })
          .to('#cmp-validation-result', { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.5)' })
          .to({}, { duration: 3 }); // final hold
      });
    }
  },

  /* ─── PLM Single Source Animation (Ek.1) ─── */
  createPLMSingleSource(containerId, data) {
    const c = document.getElementById(containerId);
    if (!c) return;

    c.innerHTML = `
      <div class="plm-container reveal" style="background: #0d1117; border: 1px solid #30363d; border-radius: 8px; overflow: hidden; position: relative; width: 100%; height: 600px; font-family: 'Inter', sans-serif; display: flex; color: #c9d1d9;">
        
        <!-- Left Sidebar (Menu) -->
        <div style="width: 220px; background: #161b22; border-right: 1px solid #30363d; display: flex; flex-direction: column;">
          <div style="padding: 20px; font-weight: bold; font-size: 14px; border-bottom: 1px solid #30363d; color: #58a6ff;">PLM.CORE</div>
          <div style="padding: 15px 0;">
            <div style="padding: 10px 20px; font-size: 13px; color: #8b949e; cursor: pointer;">Gereksinimler</div>
            <div style="padding: 10px 20px; font-size: 13px; color: #8b949e; cursor: pointer;">Ürün Ağacı (BOM)</div>
            <div style="padding: 10px 20px; font-size: 13px; color: #8b949e; cursor: pointer;">Yazılım Sürümü</div>
            <div style="padding: 10px 20px; font-size: 13px; color: #8b949e; cursor: pointer;">Testler</div>
          </div>
          <div style="margin-top: auto; padding: 20px;">
            <div id="plm-baseline-btn" style="background: rgba(88, 166, 255, 0.1); border: 1px solid rgba(88, 166, 255, 0.4); padding: 8px; border-radius: 6px; text-align: center; color: #58a6ff; font-size: 12px; cursor: pointer; transition: all 0.3s; position: relative; overflow: hidden;">
              <span style="position: relative; z-index: 2;">Temel Çizgi: <span id="plm-version-text" style="font-family: monospace; font-weight: bold;">v1.0</span></span>
              <div id="plm-btn-glow" style="position: absolute; inset: 0; background: rgba(88, 166, 255, 0.2); opacity: 0;"></div>
            </div>
          </div>
        </div>

        <!-- Main Area -->
        <div style="flex: 1; position: relative; overflow: hidden; display: flex; flex-direction: column;">
          
          <!-- Top Bar -->
          <div style="height: 50px; border-bottom: 1px solid #30363d; display: flex; justify-content: flex-end; align-items: center; padding: 0 20px;">
            <button id="plm-play-btn" style="background: #238636; color: #fff; border: 1px solid rgba(240,246,252,0.1); padding: 6px 16px; border-radius: 6px; font-size: 12px; font-weight: bold; cursor: pointer;">Analisiz / İş Akışı Başlat</button>
          </div>

          <!-- Digital Thread / Node Graph -->
          <div style="flex: 1; position: relative;" id="plm-graph-area">
            
            <!-- Connection Lines (SVG) -->
            <svg style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;">
              <!-- Line: Req -> Hardware -->
              <path id="plm-line-hw" d="M 150 150 C 250 150, 250 100, 350 100" fill="none" stroke="#58a6ff" stroke-width="2" stroke-dasharray="4 4" style="opacity: 0.5;" />
              <!-- Line: Req -> Software -->
              <path id="plm-line-sw" d="M 150 150 C 250 150, 250 200, 350 200" fill="none" stroke="#58a6ff" stroke-width="2" stroke-dasharray="4 4" style="opacity: 0.5;" />
            </svg>

            <!-- Nodes -->
            <!-- 1. Requirement Node -->
            <div id="plm-node-req" style="position: absolute; top: 110px; left: 30px; width: 120px; background: #21262d; border: 1px solid #30363d; border-radius: 6px; padding: 10px; opacity: 0;">
              <div style="font-size: 10px; color: #8b949e; margin-bottom: 5px;">GEREKSİNİM (REQ-01)</div>
              <div style="font-size: 12px; color: #c9d1d9;">Motor Gücü:</div>
              <div id="plm-power-val" style="font-size: 18px; font-weight: bold; color: #3fb950; font-family: monospace;">100W</div>
            </div>

            <!-- 2. Hardware Node -->
            <div id="plm-node-hw" style="position: absolute; top: 60px; left: 350px; width: 140px; background: #21262d; border: 1px solid #30363d; border-radius: 6px; padding: 10px; opacity: 0; transition: border-color 0.3s;">
              <div style="font-size: 10px; color: #8b949e; margin-bottom: 5px;">DONANIM (BOM)</div>
              <div style="font-size: 12px; color: #c9d1d9;">Batarya Modülü</div>
              <div style="font-size: 10px; color: #58a6ff; margin-top: 5px;">Bağlı (Sync: Yes)</div>
            </div>

            <!-- 3. Software Node -->
            <div id="plm-node-sw" style="position: absolute; top: 160px; left: 350px; width: 140px; background: #21262d; border: 1px solid #30363d; border-radius: 6px; padding: 10px; opacity: 0; transition: border-color 0.3s;">
              <div style="font-size: 10px; color: #8b949e; margin-bottom: 5px;">YAZILIM KODU</div>
              <div style="font-size: 12px; color: #c9d1d9;">Güç Kontrol.c</div>
              <div style="font-size: 10px; color: #58a6ff; margin-top: 5px;">Bağlı (Sync: Yes)</div>
            </div>
            
          </div>

          <!-- Alert Pop-Up (Hidden) -->
          <div id="plm-alert" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%) scale(0.9); background: #21262d; border: 1px solid #f85149; border-radius: 8px; padding: 20px; width: 300px; box-shadow: 0 0 20px rgba(248,81,73,0.2); opacity: 0; pointer-events: none; z-index: 10;">
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
              <span style="color: #f85149; font-size: 18px;">⚠️</span>
              <span style="color: #c9d1d9; font-weight: bold; font-size: 14px;">Sistem Uyarısı</span>
            </div>
            <div style="color: #8b949e; font-size: 12px; line-height: 1.5;">Motor gücü değiştiği için <span style="color:#ff7b72;">Batarya</span> ve <span style="color:#ff7b72;">Güç Kontrol Kodu</span> uyumsuz hale geldi! Etki Analizi raporu oluşturuldu.</div>
          </div>

          <!-- Workflow & CCB (Bottom Panel) -->
          <div id="plm-workflow" style="height: 120px; background: #161b22; border-top: 1px solid #30363d; padding: 15px 20px; opacity: 0; display: flex; flex-direction: column;">
            <div style="font-size: 11px; color: #8b949e; margin-bottom: 15px;">DİJİTAL İŞ AKIŞI (CCB ONAYI)</div>
            <div style="display: flex; gap: 30px; justify-content: center;">
              
              <!-- Avatar 1 -->
              <div class="plm-avatar-card" style="display: flex; flex-direction: column; align-items: center; gap: 5px;">
                <div style="width: 30px; height: 30px; border-radius: 50%; background: #30363d; display: flex; align-items: center; justify-content: center; font-size: 14px; position: relative;">
                  👨‍🔧
                  <div class="plm-status-icon plm-status-1" style="position: absolute; bottom: -2px; right: -2px; width: 12px; height: 12px; background: #d29922; border-radius: 50%; border: 2px solid #161b22; opacity: 0;"></div>
                </div>
                <span style="font-size: 10px; color: #c9d1d9;">Sistem Müh.</span>
                <span class="plm-status-text plm-text-1" style="font-size: 9px; color: #8b949e;">Bekliyor</span>
              </div>

              <!-- Avatar 2 -->
              <div class="plm-avatar-card" style="display: flex; flex-direction: column; align-items: center; gap: 5px;">
                <div style="width: 30px; height: 30px; border-radius: 50%; background: #30363d; display: flex; align-items: center; justify-content: center; font-size: 14px; position: relative;">
                  👩‍💻
                  <div class="plm-status-icon plm-status-2" style="position: absolute; bottom: -2px; right: -2px; width: 12px; height: 12px; background: #d29922; border-radius: 50%; border: 2px solid #161b22; opacity: 0;"></div>
                </div>
                <span style="font-size: 10px; color: #c9d1d9;">Yazılım Lideri</span>
                <span class="plm-status-text plm-text-2" style="font-size: 9px; color: #8b949e;">Bekliyor</span>
              </div>

              <!-- Avatar 3 -->
              <div class="plm-avatar-card" style="display: flex; flex-direction: column; align-items: center; gap: 5px;">
                <div style="width: 30px; height: 30px; border-radius: 50%; background: #30363d; display: flex; align-items: center; justify-content: center; font-size: 14px; position: relative;">
                  🧑‍💼
                  <div class="plm-status-icon plm-status-3" style="position: absolute; bottom: -2px; right: -2px; width: 12px; height: 12px; background: #d29922; border-radius: 50%; border: 2px solid #161b22; opacity: 0;"></div>
                </div>
                <span style="font-size: 10px; color: #c9d1d9;">Kalite Yönet.</span>
                <span class="plm-status-text plm-text-3" style="font-size: 9px; color: #8b949e;">Bekliyor</span>
              </div>
              
              <!-- Upgrade Button -->
              <div style="display: flex; align-items: center; margin-left: 30px;">
                 <button id="plm-upgrade-btn" style="background: #238636; color: #fff; border: none; padding: 10px 20px; border-radius: 6px; font-size: 12px; font-weight: bold; cursor: pointer; opacity: 0.3; transition: all 0.3s; pointer-events: none;">Versiyonu Yükselt</button>
              </div>

            </div>
          </div>
          
          <!-- Final Overlay text -->
          <div id="plm-final-text" style="position: absolute; inset: 0; background: rgba(13, 17, 23, 0.85); backdrop-filter: blur(4px); display: flex; align-items: center; justify-content: center; opacity: 0; pointer-events: none; z-index: 20;">
            <div style="text-align: center;">
              <div style="font-size: 40px; margin-bottom: 10px;">🔒</div>
              <div style="color: #c9d1d9; font-size: 16px; font-weight: bold; margin-bottom: 10px;">SİSTEM DONDURULDU (BASELINED)</div>
              <div style="color: #8b949e; font-size: 13px;">Karmaşıklığı yönetin. Tüm ekipler, tüm veriler, tek bir doğru kaynakta.</div>
            </div>
          </div>

        </div>
      </div>
    `;

    const btn = document.getElementById('plm-play-btn');
    const upgradeBtn = document.getElementById('plm-upgrade-btn');
    let isPlaying = false;

    if (typeof gsap !== 'undefined') {
      btn.addEventListener('click', () => {
        if (isPlaying) return;
        isPlaying = true;
        btn.style.opacity = '0.5';

        // Reset
        gsap.set(['#plm-node-req', '#plm-node-hw', '#plm-node-sw'], { opacity: 0, y: 10, borderColor: '#30363d' });
        gsap.set(['#plm-line-hw', '#plm-line-sw'], { stroke: '#58a6ff', opacity: 0.5 });
        gsap.set('#plm-power-val', { innerHTML: '100W', color: '#3fb950' });
        gsap.set('#plm-alert', { opacity: 0, scale: 0.9 });
        gsap.set('#plm-workflow', { opacity: 0, y: 20 });
        gsap.set('.plm-status-icon', { opacity: 0, background: '#d29922' });
        gsap.set('.plm-status-text', { innerHTML: 'Bekliyor', color: '#8b949e' });
        gsap.set('#plm-upgrade-btn', { opacity: 0.3, pointerEvents: 'none' });
        gsap.set('#plm-final-text', { opacity: 0 });
        gsap.set('#plm-version-text', { innerHTML: 'v1.0' });

        const tl = gsap.timeline();

        // Step 1: Dashboard baseline view
        tl.call(() => {
          document.getElementById('plm-btn-glow').style.opacity = '1';
          gsap.to('#plm-btn-glow', { opacity: 0, duration: 1 });
        })
          .to(['#plm-node-req', '#plm-node-hw', '#plm-node-sw'], { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 })
          .to({}, { duration: 1 })

          // Step 2: Engineer changes Motor Power
          .call(() => {
            gsap.to('#plm-power-val', { color: '#f85149', duration: 0.2 });
          })
          .to({}, {
            duration: 0.5, onUpdate: function () {
              document.getElementById('plm-power-val').innerHTML = Math.floor(100 + (this.progress() * 50)) + 'W';
            }
          })
          // Blue lines turn red, shoot
          .to(['#plm-line-hw', '#plm-line-sw'], { stroke: '#f85149', strokeDasharray: 'none', opacity: 1, duration: 0.3 })
          .to(['#plm-node-hw', '#plm-node-sw'], { borderColor: '#f85149', duration: 0.3 }, "-=0.3")

          // Pop-up Alert
          .to('#plm-alert', { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.5)' })
          .to({}, { duration: 1.5 })

          // Step 3: Workflow & CCB appears
          .to('#plm-alert', { opacity: 0, scale: 0.9, duration: 0.3 })
          .to('#plm-workflow', { opacity: 1, y: 0, duration: 0.5 })

          // Avatars reviewing
          .to('.plm-status-icon', { opacity: 1, duration: 0.2 })
          .call(() => {
            document.querySelectorAll('.plm-status-text').forEach(el => { el.innerHTML = 'İnceliyor...'; el.style.color = '#d29922'; });
          })
          .to({}, { duration: 1.5 })

          // Approvals
          .to('.plm-status-1', { background: '#3fb950', duration: 0.2 })
          .call(() => { document.querySelector('.plm-text-1').innerHTML = 'Onaylandı'; document.querySelector('.plm-text-1').style.color = '#3fb950'; })
          .to({}, { duration: 0.5 })
          .to('.plm-status-2', { background: '#3fb950', duration: 0.2 })
          .call(() => { document.querySelector('.plm-text-2').innerHTML = 'Onaylandı'; document.querySelector('.plm-text-2').style.color = '#3fb950'; })
          .to({}, { duration: 0.5 })
          .to('.plm-status-3', { background: '#3fb950', duration: 0.2 })
          .call(() => { document.querySelector('.plm-text-3').innerHTML = 'Onaylandı'; document.querySelector('.plm-text-3').style.color = '#3fb950'; })

          // Enable Upgrade Button
          .to('#plm-upgrade-btn', { opacity: 1, duration: 0.3 })
          .call(() => {
            upgradeBtn.style.pointerEvents = 'auto';
            // Pulse effect on button
            gsap.to('#plm-upgrade-btn', { scale: 1.05, repeat: -1, yoyo: true, duration: 0.8 });
          });
      });

      upgradeBtn.addEventListener('click', () => {
        gsap.killTweensOf('#plm-upgrade-btn');
        gsap.to('#plm-upgrade-btn', { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 });

        const tl2 = gsap.timeline({ onComplete: () => { isPlaying = false; btn.style.opacity = '1'; } });

        // Step 4: Baselining
        tl2.to(['#plm-line-hw', '#plm-line-sw'], { stroke: '#3fb950', duration: 0.5 })
          .to(['#plm-node-hw', '#plm-node-sw'], { borderColor: '#30363d', duration: 0.5 }, "-=0.5")
          .to('#plm-power-val', { color: '#3fb950', duration: 0.5 }, "-=0.5")

          // Slot spin animation for version
          .to('#plm-version-text', { y: -10, opacity: 0, duration: 0.2 })
          .call(() => { document.getElementById('plm-version-text').innerHTML = 'v2.0'; document.getElementById('plm-version-text').style.color = '#3fb950'; })
          .fromTo('#plm-version-text', { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 })

          // Final Text Overlay
          .to('#plm-final-text', { opacity: 1, duration: 1 }, "+=0.5");
      });
    }
  }
});
