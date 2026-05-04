import re

new_js = """
  createF35Visualization(containerId, data) {
    const c = document.getElementById(containerId);
    if (!c) return;

    // We will inject the new UI which uses CSS 3D transforms
    c.innerHTML = `
      <div class="f35-sim-container reveal" style="position: relative; width: 100%; height: 800px; background: #0a0f1c; overflow: hidden; font-family: 'JetBrains Mono', monospace; border-radius: 12px; border: 1px solid #1a233a;">
        
        <!-- Çevresel Ambiyans Kaplaması (Vignette) -->
        <div style="pointer-events: none; position: absolute; inset: 0; background: radial-gradient(ellipse at center, transparent 0%, rgba(10,15,28,0.6) 50%, #0a0f1c 100%); z-index: 10;"></div>

        <!-- Üst HUD Filtre Paneli -->
        <div style="position: absolute; top: 30px; width: 100%; z-index: 50; display: flex; justify-content: center; gap: 20px; padding: 0 20px;">
          <button class="f35-btn" data-filter="missing" style="padding: 12px 30px; border-radius: 50px; border: 2px solid #4b5563; color: #9ca3af; font-size: 14px; letter-spacing: 2px; font-weight: bold; background: rgba(0,0,0,0.5); backdrop-filter: blur(8px); cursor: pointer; transition: all 0.3s;">
            KAYIP / DOĞRULANMAYAN PARÇALAR
          </button>
          <button class="f35-btn" data-filter="approved" style="padding: 12px 30px; border-radius: 50px; border: 2px solid #4b5563; color: #9ca3af; font-size: 14px; letter-spacing: 2px; font-weight: bold; background: rgba(0,0,0,0.5); backdrop-filter: blur(8px); cursor: pointer; transition: all 0.3s;">
            ONAYLI KONFİGÜRASYON
          </button>
          <button class="f35-btn" data-filter="supply" style="padding: 12px 30px; border-radius: 50px; border: 2px solid #4b5563; color: #9ca3af; font-size: 14px; letter-spacing: 2px; font-weight: bold; background: rgba(0,0,0,0.5); backdrop-filter: blur(8px); cursor: pointer; transition: all 0.3s;">
            ULUSLARARASI TEDARİK AĞI
          </button>
        </div>

        <!-- Merkez İzometrik 3D Simülasyon -->
        <div style="position: relative; width: 100%; height: 100%; display: flex; justify-content: center; align-items: center; perspective: 2000px; z-index: 5;">
          
          <div id="f35-3d-container" style="position: relative; width: 1000px; height: 1000px; display: flex; justify-content: center; align-items: center; transform: rotateX(60deg) rotateZ(-45deg); transform-style: preserve-3d; transition: transform 1s ease-out;">
            
            <svg viewBox="0 0 1000 1000" style="position: absolute; width: 100%; height: 100%; overflow: visible; transform: translateZ(0px);">
              <defs>
                <pattern id="f35-grid" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(255, 255, 255, 0.04)" stroke-width="1"/>
                </pattern>
                <filter id="f35-glow">
                  <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <!-- Alt Katman: Izgara ve Gölge -->
              <rect width="1000" height="1000" fill="url(#f35-grid)" />
              <g transform="translate(-30, 30)" fill="rgba(0,0,0,0.9)" filter="blur(20px)" style="pointer-events: none;">
                <polygon points="500,40 440,190 280,510 280,560 420,610 440,860 560,860 580,610 720,560 720,510 560,190" />
              </g>
            </svg>

            <!-- Orta Katman: İç Aksamlar (Z=60) -->
            <svg viewBox="0 0 1000 1000" style="position: absolute; width: 100%; height: 100%; overflow: visible; transform: translateZ(60px); pointer-events: none;">
              <!-- Bileşenler buraya eklenecek, pointer-events: auto ile -->
              
              <!-- AN/APG-81 Radar -->
              <g class="f35-part" data-category="missing" data-color="#ff003c" data-lcn="F35-R-01-A" data-title="AN/APG-81 AESA Radarı" data-status="KAYIP / EKSİK" data-rca="Aviyonik veri yolu haberleşme hatası, ana fiber optik omurga kopuğu." style="pointer-events: auto; cursor: crosshair; transition: all 0.4s;">
                <circle cx="500" cy="100" r="30" stroke="currentColor" fill="transparent" stroke-width="2" />
                <line x1="470" y1="100" x2="530" y2="100" stroke="currentColor" stroke-width="1" />
                <line x1="500" y1="70" x2="500" y2="130" stroke="currentColor" stroke-width="1" />
                <circle cx="500" cy="100" r="15" fill="currentColor" opacity="0.2" />
              </g>

              <!-- F135 Motor -->
              <g class="f35-part" data-category="missing" data-color="#ff003c" data-lcn="F35-E-44-M" data-title="F135 Turbofan Çekirdeği" data-status="ENVANTER EKSİĞİ" data-rca="Sensör telemetri bağlantı hatası, O-ring çevresi kablo deformasyonu." style="pointer-events: auto; cursor: crosshair; transition: all 0.4s;">
                <rect x="460" y="650" width="80" height="180" rx="10" stroke="currentColor" fill="transparent" stroke-width="2" />
                <line x1="460" y1="680" x2="540" y2="680" stroke="currentColor" stroke-width="2" />
                <line x1="460" y1="710" x2="540" y2="710" stroke="currentColor" stroke-width="2" />
                <line x1="460" y1="740" x2="540" y2="740" stroke="currentColor" stroke-width="2" />
                <line x1="460" y1="770" x2="540" y2="770" stroke="currentColor" stroke-width="2" />
                <line x1="460" y1="800" x2="540" y2="800" stroke="currentColor" stroke-width="2" />
              </g>

              <!-- Silah Bayı Aktüatörü -->
              <g class="f35-part" data-category="missing" data-color="#ff003c" data-lcn="F35-W-22-B" data-title="Silah Bayı Aktüatörü" data-status="MADDE 4 İHLALİ" data-rca="Yetkisiz donanım tespiti, dijital imza sertifikasının ALIS ile eşleşmemesi." style="pointer-events: auto; cursor: crosshair; transition: all 0.4s;">
                <rect x="440" y="450" width="20" height="100" stroke="currentColor" fill="transparent" stroke-width="2" />
                <circle cx="450" cy="450" r="8" stroke="currentColor" fill="transparent" stroke-width="2" />
                <circle cx="450" cy="550" r="8" stroke="currentColor" fill="transparent" stroke-width="2" />
                <rect x="540" y="450" width="20" height="100" stroke="currentColor" fill="transparent" stroke-width="2" />
                <circle cx="550" cy="450" r="8" stroke="currentColor" fill="transparent" stroke-width="2" />
                <circle cx="550" cy="550" r="8" stroke="currentColor" fill="transparent" stroke-width="2" />
              </g>

              <!-- EODAS -->
              <g class="f35-part" data-category="approved" data-color="#00f3ff" data-lcn="F35-S-10-X" data-title="EODAS Sensör Ağı" data-status="ONAYLI KONFİGÜRASYON" data-rca="Lojistik ağ ile birebir eşleşme, son kalibrasyon toleranslar dahilinde." style="pointer-events: auto; cursor: crosshair; transition: all 0.4s;">
                <polygon points="500,160 480,180 500,200 520,180" stroke="currentColor" fill="transparent" stroke-width="2" />
                <circle cx="500" cy="180" r="5" fill="currentColor" />
              </g>

              <!-- İniş Takımı -->
              <g class="f35-part" data-category="supply" data-color="#ffb700" data-lcn="F35-L-88-G" data-title="Ana İniş Takımı" data-status="TEDARİK SAPMASI" data-rca="İkincil tedarikçi (GSP) parça kullanımı, onaylı mühendislik varyasyonu." style="pointer-events: auto; cursor: crosshair; transition: all 0.4s;">
                <rect x="360" y="480" width="20" height="60" stroke="currentColor" fill="transparent" stroke-width="2" />
                <circle cx="370" cy="540" r="15" stroke="currentColor" fill="transparent" stroke-width="2" />
                <rect x="620" y="480" width="20" height="60" stroke="currentColor" fill="transparent" stroke-width="2" />
                <circle cx="630" cy="540" r="15" stroke="currentColor" fill="transparent" stroke-width="2" />
              </g>

            </svg>

            <!-- Üst Katman: Dış Zırh Tel Kafes (Z=120) -->
            <svg viewBox="0 0 1000 1000" style="position: absolute; width: 100%; height: 100%; overflow: visible; transform: translateZ(120px); pointer-events: none;">
              <g stroke="rgba(0, 243, 255, 0.4)" stroke-width="1.5" fill="transparent">
                <polygon points="500,40 440,190 280,510 280,560 420,610 440,860 560,860 580,610 720,560 720,510 560,190" />
                <polygon points="500,40 460,260 500,420 540,260" />
                <polygon points="460,260 280,510 420,610 500,420" />
                <polygon points="540,260 720,510 580,610 500,420" />
                <polygon points="500,420 440,860 560,860" />
                <polygon points="500,200 480,260 500,320 520,260" stroke-width="2"/>
                <polygon points="440,710 360,870 420,870 440,760" />
                <polygon points="560,710 640,870 580,870 560,760" />
                <polygon points="440,760 300,860 410,890 440,860" />
                <polygon points="560,760 700,860 590,890 560,860" />
                <line x1="460" y1="260" x2="350" y2="535" stroke-dasharray="4 8" />
                <line x1="540" y1="260" x2="650" y2="535" stroke-dasharray="4 8" />
              </g>
            </svg>
          </div>
        </div>

        <!-- Sağ Alt Sabit HUD Paneli -->
        <div id="f35-hud-panel" style="position: absolute; bottom: 40px; right: 40px; width: 420px; background: rgba(5, 8, 20, 0.9); border: 1px solid #374151; border-radius: 12px; padding: 28px; backdrop-filter: blur(16px); box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5); z-index: 50; opacity: 0; transform: translateX(50px) scale(0.95); transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
          <!-- Siberpunk Çizgiler ve Üst Glow Efekti -->
          <div style="position: absolute; top: 0; left: 0; width: 100%; height: 2px; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent); opacity: 0.3;"></div>
          
          <h2 style="color: #00f3ff; font-size: 14px; font-weight: bold; letter-spacing: 0.25em; margin-bottom: 20px; border-bottom: 1px solid rgba(0,243,255,0.2); padding-bottom: 12px;">GSP DENETİM RAPORU</h2>
          
          <div style="display: flex; flex-direction: column; gap: 20px;">
            <div>
              <p style="color: #6b7280; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 4px;">Bileşen ID / LCN</p>
              <p id="hud-lcn" style="font-size: 20px; font-weight: bold; letter-spacing: 0.1em; text-shadow: 0 2px 4px rgba(0,0,0,0.5);"></p>
              <p id="hud-title" style="font-size: 14px; color: #d1d5db; margin-top: 4px;"></p>
            </div>
            
            <div>
              <p style="color: #6b7280; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 4px;">Durum (ISO 10007)</p>
              <div style="display: flex; align-items: center; gap: 12px; margin-top: 4px; background: rgba(0,0,0,0.4); padding: 8px 12px; border-radius: 6px; border: 1px solid #1f2937;">
                <span id="hud-dot" style="display: inline-block; width: 12px; height: 12px; border-radius: 50%; box-shadow: 0 0 8px currentColor;"></span>
                <p id="hud-status" style="color: #ffffff; font-weight: 600; letter-spacing: 0.05em;"></p>
              </div>
            </div>

            <div style="background: #0a0f1c; padding: 16px; border-radius: 6px; border: 1px solid #1f2937; box-shadow: inset 0 2px 4px rgba(0,0,0,0.5);">
              <p style="color: #6b7280; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 8px; display: flex; align-items: center;">
                <svg style="width: 12px; height: 12px; margin-right: 8px;" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>
                Kök Neden (Root Cause)
              </p>
              <p id="hud-rca" style="color: #d1d5db; font-size: 14px; line-height: 1.6; font-weight: 500; min-height: 60px;"></p>
            </div>
          </div>
          
          <!-- Tarama Çizgisi Animasyonu (Radar Scanline Effect) -->
          <div id="hud-scanline" style="position: absolute; left: 0; top: 0; width: 100%; height: 2px; background: #ffffff; opacity: 0.15; pointer-events: none; box-shadow: 0 0 10px #ffffff;"></div>
        </div>
      </div>
    `;

    this._initF35Logic();
  },

  _initF35Logic() {
    const parts = document.querySelectorAll('.f35-part');
    const buttons = document.querySelectorAll('.f35-btn');
    const hud = document.getElementById('f35-hud-panel');
    const hudLcn = document.getElementById('hud-lcn');
    const hudTitle = document.getElementById('hud-title');
    const hudStatus = document.getElementById('hud-status');
    const hudRca = document.getElementById('hud-rca');
    const hudDot = document.getElementById('hud-dot');
    const scanline = document.getElementById('hud-scanline');
    
    let activeFilter = null;
    let hoveredPart = null;

    // Scanline animation
    if (typeof gsap !== 'undefined') {
      gsap.to(scanline, { top: '100%', duration: 3, repeat: -1, ease: 'linear' });
    }

    const updateVisibility = () => {
      parts.forEach(part => {
        const cat = part.getAttribute('data-category');
        const color = part.getAttribute('data-color');
        
        let opacity = 1;
        if (hoveredPart) {
          opacity = part === hoveredPart ? 1 : 0.15;
        } else if (activeFilter) {
          opacity = cat === activeFilter ? 1 : 0.15;
        } else {
          opacity = 0.5; // Default opacity when nothing is active
        }

        part.style.opacity = opacity;
        part.style.filter = opacity === 1 ? `drop-shadow(0 0 10px ${color})` : 'none';
        part.style.color = color;
      });
    };

    const typeWriter = (element, text, speed = 15) => {
      element.innerHTML = '';
      let i = 0;
      const type = () => {
        if (i < text.length) {
          element.innerHTML += text.charAt(i);
          i++;
          setTimeout(type, speed);
        }
      };
      type();
    };

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        if (activeFilter === filter) {
          activeFilter = null;
          btn.style.borderColor = '#4b5563';
          btn.style.color = '#9ca3af';
          btn.style.boxShadow = 'none';
        } else {
          buttons.forEach(b => {
            b.style.borderColor = '#4b5563';
            b.style.color = '#9ca3af';
            b.style.boxShadow = 'none';
          });
          activeFilter = filter;
          
          let color = '';
          if(filter === 'missing') color = '#ff003c';
          if(filter === 'approved') color = '#00f3ff';
          if(filter === 'supply') color = '#ffb700';
          
          btn.style.borderColor = color;
          btn.style.color = color;
          btn.style.boxShadow = `0 0 15px ${color}`;
        }
        updateVisibility();
      });
    });

    parts.forEach(part => {
      part.addEventListener('mouseenter', () => {
        hoveredPart = part;
        updateVisibility();
        
        const color = part.getAttribute('data-color');
        hud.style.boxShadow = `0 0 40px ${color}25`;
        hud.style.borderColor = color;
        hudDot.style.backgroundColor = color;
        hudDot.style.color = color;
        hudLcn.style.color = color;
        
        hud.style.opacity = '1';
        hud.style.transform = 'translateX(0) scale(1)';

        typeWriter(hudLcn, `[ ${part.getAttribute('data-lcn')} ]`, 20);
        typeWriter(hudTitle, part.getAttribute('data-title'), 20);
        typeWriter(hudStatus, part.getAttribute('data-status'), 20);
        typeWriter(hudRca, part.getAttribute('data-rca'), 10);
        
        if (typeof gsap !== 'undefined') {
          gsap.to(part, { z: 20, duration: 0.3 }); // Lift slightly on hover
        }
      });

      part.addEventListener('mouseleave', () => {
        hoveredPart = null;
        updateVisibility();
        
        hud.style.opacity = '0';
        hud.style.transform = 'translateX(50px) scale(0.95)';
        
        if (typeof gsap !== 'undefined') {
          gsap.to(part, { z: 0, duration: 0.3 });
        }
      });
    });

    // Initial state
    updateVisibility();
  }
"""

with open('js/diagrams-m4.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace everything from createF35Visualization to the end of the file
new_content = re.sub(
    r'  createF35Visualization\(containerId, data\) \{.*\}\);?\s*$',
    new_js + "\n});\n",
    content,
    flags=re.DOTALL
)

with open('js/diagrams-m4.js', 'w', encoding='utf-8') as f:
    f.write(new_content)

print("Applied UI patch to diagrams-m4.js")
