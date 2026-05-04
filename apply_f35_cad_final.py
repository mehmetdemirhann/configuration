import re
import math

fuselageLines = ""
for i in range(-220, 240, 20):
    width = 60 - abs(i) * 0.2
    if i < -100: width -= 20
    fuselageLines += f'<line x1="{-width}" y1="{i}" x2="{width}" y2="{i}" class="iso-line" stroke="rgba(74, 138, 255, 0.4)" />\n'
for i in range(-60, 80, 20):
    fuselageLines += f'<line x1="{i}" y1="-220" x2="{i}" y2="220" class="iso-line" stroke="rgba(74, 138, 255, 0.3)" />\n'

radarGrid = ""
for i in range(-15, 18, 3):
    radarGrid += f'<line x1="-15" y1="{-220+i}" x2="15" y2="{-220+i}" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />\n'
    radarGrid += f'<line x1="{i}" y1="-235" x2="{i}" y2="-205" stroke="#ff3333" stroke-width="0.5" opacity="0.7" />\n'

engineTurbine = ""
for i in range(0, 360, 10):
    r = math.radians(i)
    x1 = math.cos(r) * 5
    y1 = math.sin(r) * 5 + 150
    x2 = math.cos(r) * 20
    y2 = math.sin(r) * 20 + 150
    engineTurbine += f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="#ff3333" stroke-width="1" opacity="0.8" />\n'
for y in range(110, 195, 5):
    engineTurbine += f'<ellipse cx="0" cy="{y}" rx="25" ry="25" fill="none" stroke="#ff3333" stroke-width="0.8" opacity="0.6" />\n'

js_content = f"""
  createF35Visualization(containerId, data) {{
    const c = document.getElementById(containerId);
    if (!c) return;

    const partsData = [
      {{ id: 'SYS-RDR-81', title: 'AN/APG-81 AESA Radarı', lcn: 'F35-R-01-A', cat: 'missing', color: '#ff3333', status: 'KAYIP / EKSİK', rca: 'Aviyonik veri yolu haberleşme hatası, ana fiber optik omurga kopuğu.' }},
      {{ id: 'ENG-F135-CR', title: 'F135 Turbofan Motor', lcn: 'F35-E-44-M', cat: 'missing', color: '#ff3333', status: 'KRİTİK EKSİK', rca: 'Sensör telemetri bağlantı hatası, O-ring çevresi kablo deformasyonu.' }},
      {{ id: 'ACT-WB-02', title: 'Silah Bayı Aktüatörü', lcn: 'F35-W-22-B', cat: 'missing', color: '#ff3333', status: 'MADDE 4 İHLALİ', rca: 'Yetkisiz donanım tespiti, dijital imza sertifikasının ALIS ile eşleşmemesi.' }},
      {{ id: 'SN-DAS-04', title: 'DAS Sensörü', lcn: 'F35-S-10-X', cat: 'approved', color: '#00f3ff', status: 'DOĞRULANDI', rca: 'Lojistik ağ ile birebir eşleşme, son kalibrasyon toleranslar dahilinde.' }},
      {{ id: 'PNL-WING-R', title: 'CNI Haberleşme Sistemi', lcn: 'F35-C-88-R', cat: 'approved', color: '#00f3ff', status: 'DOĞRULANDI', rca: 'Haberleşme panelleri spektlere uygun.' }},
      {{ id: 'LND-GR-R', title: 'İniş Takımı Dikmesi', lcn: 'F35-L-88-G', cat: 'supply', color: '#ffb700', status: 'TEDARİK SAPMASI', rca: 'İkincil tedarikçi (GSP) parça kullanımı, onaylı mühendislik varyasyonu.' }}
    ];

    const cardsHTML = partsData.map(p => `
      <div class="f35-item-card" data-ref="${{p.id}}" data-cat="${{p.cat}}" style="background:rgba(255,255,255,0.02); border:1px solid #222; border-radius:8px; padding:15px; cursor:pointer; transition:all 0.3s; display:flex; align-items:flex-start; gap:10px;">
        <div style="width:8px; height:8px; border-radius:50%; background:${{p.color}}; margin-top:5px; box-shadow:0 0 8px ${{p.color}}; transition:all 0.3s;" class="card-dot"></div>
        <div>
           <div style="font-weight:bold; color:#fff; font-size:14px; margin-bottom:4px;">${{p.title}}</div>
           <div style="color:${{p.color}}; font-size:11px; letter-spacing:1px; font-weight:600;">${{p.lcn}} — ${{p.status}}</div>
        </div>
      </div>
    `).join('');

    c.innerHTML = `
      <div class="f35-sim-container reveal" style="position: relative; width: 100%; padding-bottom: 40px; background: #0a0f1c; overflow: hidden; font-family: 'JetBrains Mono', monospace; border-radius: 12px; border: 1px solid #1a233a;">
        
        <!-- Header -->
        <div style="padding: 40px 40px 0 40px; text-align: center; position: relative; z-index: 10;">
          <h3 style="color: #4a8aff; font-size: 12px; letter-spacing: 3px; font-weight: 600; display: flex; justify-content: center; align-items: center; gap: 10px;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            ISO 10007 - MADDE 4 SİMÜLASYONU
          </h3>
          <h2 style="color: #fff; font-size: 28px; font-family: 'Inter', sans-serif; font-weight: 700; margin-top: 15px;">F-35 Programı — Hesap Verebilirlik Krizi</h2>
          <p style="color: #9ca3af; font-family: 'Inter', sans-serif; margin-top: 10px; font-size: 15px;">Pentagon'un üst üste 8 yıldır geçemediği mali denetimin perde arkası</p>
        </div>

        <!-- Main CAD Area -->
        <div style="position: relative; width: 100%; height: 600px; display: flex; justify-content: center; align-items: center; margin-top: -20px;">
           
           <div style="width: 1000px; height: 1000px; position: absolute; pointer-events: none;">
              ${{this._buildF35SVG()}}
           </div>
           
           <!-- Right HUD Panel -->
           <div id="f35-hud-panel" style="position: absolute; right: 40px; top: 100px; width: 360px; background: rgba(5,8,20,0.95); border: 1px solid #ff3333; padding: 25px; border-radius: 8px; backdrop-filter: blur(10px); opacity: 0; transform: translateX(20px); transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); pointer-events: none; z-index: 50;">
              
              <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 12px; margin-bottom: 20px;">
                <h4 style="color: #fff; font-size: 13px; letter-spacing: 2px; font-weight: bold; margin: 0;">GSP DENETİM RAPORU</h4>
                <div style="display: flex; align-items: center; gap: 6px;">
                  <span id="hud-dot" style="display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: #ff3333; box-shadow: 0 0 8px #ff3333;"></span>
                  <span style="color: #ff3333; font-size: 10px; font-weight: bold; letter-spacing: 1px;" id="hud-live-text">LIVE</span>
                </div>
              </div>

              <div style="display: flex; flex-direction: column; gap: 16px;">
                <div>
                  <p style="color: #4a8aff; font-size: 10px; letter-spacing: 1px; margin-bottom: 4px;">ID: <span id="hud-lcn" style="font-weight: bold;"></span></p>
                  <p id="hud-title" style="color: #fff; font-size: 18px; font-weight: bold; font-family: 'Inter';"></p>
                </div>
                
                <div style="background: rgba(0,0,0,0.5); padding: 12px; border-radius: 6px; border-left: 3px solid #ff3333;" id="hud-status-box">
                  <p style="color: #6b7280; font-size: 10px; letter-spacing: 1px; margin-bottom: 4px;">DURUM</p>
                  <p id="hud-status" style="color: #ff3333; font-size: 14px; font-weight: bold; letter-spacing: 1px;"></p>
                </div>

                <div>
                  <p style="color: #6b7280; font-size: 10px; letter-spacing: 1px; margin-bottom: 4px;">DENETİM BULGUSU</p>
                  <p style="color: #fff; font-size: 13px; font-weight: 500;">Kritik Parça</p>
                </div>

                <div>
                  <p style="color: #6b7280; font-size: 10px; letter-spacing: 1px; margin-bottom: 4px;">KÖK NEDEN</p>
                  <p style="color: #d1d5db; font-size: 13px;">Madde 4 İhlali</p>
                </div>

                <div style="margin-top: 5px; border-top: 1px dotted #333; padding-top: 15px;">
                  <p style="color: #6b7280; font-size: 10px; letter-spacing: 1px; margin-bottom: 4px;">DENETÇİ NOTU</p>
                  <p id="hud-rca" style="color: #9ca3af; font-size: 12px; line-height: 1.5;"></p>
                </div>
              </div>
           </div>
        </div>

        <!-- Filter Buttons -->
        <div style="display: flex; justify-content: center; gap: 20px; position: relative; z-index: 20; padding: 0 20px;">
          <button class="f35-btn" data-filter="missing" style="display:flex; align-items:center; gap:10px; padding: 12px 25px; border-radius: 50px; border: 1px solid #333; color: #fff; font-size: 13px; font-weight: 600; background: rgba(0,0,0,0.6); backdrop-filter: blur(5px); cursor: pointer; transition: all 0.3s;">
            <span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:#ff3333; box-shadow:0 0 8px #ff3333;"></span> Kayıp / Doğrulanamayan Parçalar
          </button>
          <button class="f35-btn" data-filter="approved" style="display:flex; align-items:center; gap:10px; padding: 12px 25px; border-radius: 50px; border: 1px solid #333; color: #9ca3af; font-size: 13px; font-weight: 600; background: rgba(0,0,0,0.6); backdrop-filter: blur(5px); cursor: pointer; transition: all 0.3s;">
            <span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:#4b5563;"></span> Onaylı Konfigürasyon
          </button>
          <button class="f35-btn" data-filter="supply" style="display:flex; align-items:center; gap:10px; padding: 12px 25px; border-radius: 50px; border: 1px solid #333; color: #9ca3af; font-size: 13px; font-weight: 600; background: rgba(0,0,0,0.6); backdrop-filter: blur(5px); cursor: pointer; transition: all 0.3s;">
            <span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:#4b5563;"></span> Uluslararası Tedarik Ağı
          </button>
        </div>
        
        <div style="text-align:center; margin-top: 15px; color:#4b5563; font-size:10px; letter-spacing:2px; text-transform:uppercase;">
          Hover over components for GSP Audit Report - Click filters to highlight categories
        </div>

        <!-- Bottom Info Cards Grid -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 15px; max-width: 1000px; margin: 30px auto 0 auto; padding: 0 20px; position: relative; z-index: 20;">
           ${{cardsHTML}}
        </div>

      </div>
    `;

    this._initF35Logic(partsData);
  }},

  _buildF35SVG() {{
    return `
    <svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: 100%; display: block; overflow: visible;">
      <defs>
        <style>
          .iso-line {{ stroke-width: 0.8; fill: none; stroke-linecap: round; stroke-linejoin: round; pointer-events: none; }}
          .iso-thick {{ stroke-width: 1.5; fill: none; stroke-linecap: round; stroke-linejoin: round; pointer-events: none; }}
          .iso-grid {{ stroke: rgba(26, 38, 57, 0.5); stroke-width: 1; pointer-events: none; }}
          .iso-grid-thick {{ stroke: rgba(42, 59, 92, 0.5); stroke-width: 1.5; pointer-events: none; }}
          .f35-hitbox {{ fill: transparent; cursor: crosshair; pointer-events: all; }}
          .f35-wrapper {{ transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }}
          .fill-shape {{ stroke-width: 1.5; stroke-linejoin: round; pointer-events: none; }}
          .screw {{ fill: rgba(120, 150, 200, 0.4); pointer-events: none; }}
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
            {fuselageLines}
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
              {radarGrid}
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
              {engineTurbine}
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
    </svg>\`;
  }},

  _initF35Logic(partsData) {{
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
    filterBtns.forEach(btn => {{
      btn.addEventListener('click', () => {{
        const filter = btn.getAttribute('data-filter');
        if (activeFilter === filter) {{
          activeFilter = null; // Toggle off
        }} else {{
          activeFilter = filter;
        }}
        
        // Update Buttons UI
        filterBtns.forEach(b => {{
          const isFilterActive = b.getAttribute('data-filter') === activeFilter;
          const dot = b.querySelector('span');
          if (isFilterActive) {{
            b.style.color = '#fff';
            b.style.borderColor = dot.style.backgroundColor;
          }} else {{
            b.style.color = '#9ca3af';
            b.style.borderColor = '#333';
          }}
        }});

        updateVisibility();
      }});
    }});

    const activateItem = (id) => {{
      if (activePartId === id) return;
      activePartId = id;
      
      const partInfo = partsData.find(p => p.id === id);
      if (!partInfo) return;

      // Update SVG & Cards
      updateVisibility();

      // Lift SVG Part
      svgParts.forEach(sp => {{
        const wrapper = sp.querySelector('.f35-wrapper');
        if (sp.getAttribute('data-id') === id) {{
          wrapper.style.transform = 'translate(0, -50px)';
          wrapper.style.filter = `drop-shadow(0 20px 15px ${{partInfo.color}}50)`;
        }} else {{
          wrapper.style.transform = 'translate(0, 0)';
          wrapper.style.filter = 'none';
        }}
      }});

      // Update HUD
      hud.style.opacity = '1';
      hud.style.transform = 'translateX(0)';
      hud.style.borderColor = partInfo.color;
      hud.style.boxShadow = `0 10px 40px ${{partInfo.color}}20`;
      
      hudLcn.textContent = partInfo.lcn;
      hudLcn.style.color = partInfo.color;
      hudTitle.textContent = partInfo.title;
      hudStatus.textContent = partInfo.status;
      hudStatus.style.color = partInfo.color;
      hudRca.textContent = partInfo.rca;
      
      hudBox.style.borderLeftColor = partInfo.color;
      hudDot.style.background = partInfo.color;
      hudDot.style.boxShadow = `0 0 8px ${{partInfo.color}}`;
      hudLiveText.style.color = partInfo.color;
    }};

    const deactivateItem = () => {{
      activePartId = null;
      updateVisibility();
      
      svgParts.forEach(sp => {{
        const wrapper = sp.querySelector('.f35-wrapper');
        wrapper.style.transform = 'translate(0, 0)';
        wrapper.style.filter = 'none';
      }});

      hud.style.opacity = '0';
      hud.style.transform = 'translateX(20px)';
    }};

    const updateVisibility = () => {{
      // Update SVG Parts
      svgParts.forEach(sp => {{
        const id = sp.getAttribute('data-id');
        const pInfo = partsData.find(p => p.id === id);
        if (!pInfo) return;
        
        let opacity = 1;
        if (activePartId) {{
          opacity = id === activePartId ? 1 : 0.1;
        }} else if (activeFilter) {{
          opacity = pInfo.cat === activeFilter ? 1 : 0.1;
        }} else {{
          opacity = 0.8;
        }}
        
        sp.style.opacity = opacity;
        sp.style.transition = 'opacity 0.3s ease';
      }});

      // Update Item Cards
      itemCards.forEach(card => {{
        const id = card.getAttribute('data-ref');
        const cat = card.getAttribute('data-cat');
        
        let opacity = 1;
        let borderColor = '#222';
        let bg = 'rgba(255,255,255,0.02)';

        if (activePartId) {{
          opacity = id === activePartId ? 1 : 0.4;
          if (id === activePartId) {{
            const pInfo = partsData.find(p => p.id === id);
            borderColor = pInfo.color;
            bg = 'rgba(255,255,255,0.08)';
          }}
        }} else if (activeFilter) {{
          opacity = cat === activeFilter ? 1 : 0.4;
        }}

        card.style.opacity = opacity;
        card.style.borderColor = borderColor;
        card.style.background = bg;
      }});
    }};

    // Attach Event Listeners to Hitboxes and Cards
    svgParts.forEach(sp => {{
      const hitbox = sp.querySelector('.f35-hitbox');
      const id = sp.getAttribute('data-id');
      hitbox.addEventListener('mouseenter', () => activateItem(id));
      hitbox.addEventListener('mouseleave', () => deactivateItem());
    }});

    itemCards.forEach(card => {{
      const id = card.getAttribute('data-ref');
      card.addEventListener('mouseenter', () => activateItem(id));
      card.addEventListener('mouseleave', () => deactivateItem());
    }});

    updateVisibility();
  }}
"""

with open('js/diagrams-m4.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace everything from createF35Visualization to the end of the file
new_content = re.sub(
    r'  createF35Visualization\(containerId, data\) \{.*\}\);?\s*$',
    js_content + "\n});\n",
    content,
    flags=re.DOTALL
)

with open('js/diagrams-m4.js', 'w', encoding='utf-8') as f:
    f.write(new_content)

print("Restored detailed CAD SVG and added Item Cards grid")
