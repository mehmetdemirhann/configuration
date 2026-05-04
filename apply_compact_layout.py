import re

js_content = r"""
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
"""

with open('js/diagrams-m4.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace the createF35Visualization method
content = re.sub(
    r'  createF35Visualization\(containerId, data\) \{[\s\S]*?  \},(\n\n  _buildF35SVG)',
    js_content + r',\1',
    content
)

with open('js/diagrams-m4.js', 'w', encoding='utf-8') as f:
    f.write(content)

print("Applied compact layout to F-35 Visualization")
