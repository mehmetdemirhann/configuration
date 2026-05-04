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

svg_content = f"""
  _buildF35SVG() {{
    return `
    <svg viewBox="0 0 1000 600" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: 100%; display: block; overflow: visible;">
      <defs>
        <style>
          .iso-line {{ stroke-width: 0.8; fill: none; stroke-linecap: round; stroke-linejoin: round; }}
          .iso-thick {{ stroke-width: 1.5; fill: none; stroke-linecap: round; stroke-linejoin: round; }}
          .iso-grid {{ stroke: rgba(26, 38, 57, 0.5); stroke-width: 1; }}
          .iso-grid-thick {{ stroke: rgba(42, 59, 92, 0.5); stroke-width: 1.5; }}
          .f35-part {{ cursor: crosshair; }}
          .fill-shape {{ stroke-width: 1.5; transition: all 0.3s; stroke-linejoin: round; }}
          .projection-line {{ stroke: #4a8aff; stroke-width: 1; stroke-dasharray: 4 4; opacity: 0.5; }}
          .screw {{ fill: rgba(120, 150, 200, 0.4); }}
        </style>
        <pattern id="iso-bg" width="40" height="40" patternUnits="userSpaceOnUse">
          <rect width="40" height="40" fill="none" class="iso-grid" />
          <path d="M 0 0 L 40 40 M 40 0 L 0 40" class="iso-grid" opacity="0.1" />
        </pattern>
      </defs>

      <g transform="translate(500, 350)">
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
        <g opacity="0.5">
          <g transform="scale(1, 0.5774) rotate(-45)">
            <!-- Complex Main Outline -->
            <path class="iso-thick" stroke="#4a8aff" d="M 0,-270 L 10,-240 L 35,-140 L 60,-30 L 230,50 L 230,100 L 180,110 L 80,130 L 120,200 L 120,220 L 35,200 L 15,230 L -15,230 L -35,200 L -120,220 L -120,200 L -80,130 L -180,110 L -230,100 L -230,50 L -60,-30 L -35,-140 L -10,-240 Z" />
            
            <!-- Internal Mesh/Ribs -->
            {fuselageLines}
            
            <!-- Wing Mesh Details -->
            <path class="iso-line" stroke="rgba(74, 138, 255, 0.6)" d="M 60,-30 L 230,50 M 65,-15 L 230,60 M 70,0 L 230,70 M 75,15 L 230,80 M 80,30 L 230,90" />
            <path class="iso-line" stroke="rgba(74, 138, 255, 0.6)" d="M -60,-30 L -230,50 M -65,-15 L -230,60 M -70,0 L -230,70 M -75,15 L -230,80 M -80,30 L -230,90" />
            
            <!-- Tail Flaps Mesh -->
            <path class="iso-line" stroke="rgba(74, 138, 255, 0.6)" d="M 80,130 L 120,200 M 90,135 L 120,205 M 100,140 L 120,210" />
            <path class="iso-line" stroke="rgba(74, 138, 255, 0.6)" d="M -80,130 L -120,200 M -90,135 L -120,205 M -100,140 L -120,210" />

            <!-- Cockpit Internal Geometry -->
            <path class="iso-line" stroke="#4a8aff" d="M 0,-180 L 15,-120 L 0,-80 L -15,-120 Z" />
            <path class="iso-line" stroke="#4a8aff" d="M 0,-160 L 10,-120 L 0,-90 L -10,-120 Z" />
            <circle cx="0" cy="-120" r="5" stroke="#4a8aff" fill="none" />
            
            <!-- Central Spine -->
            <line class="iso-thick" stroke="#4a8aff" x1="0" y1="-270" x2="0" y2="230" stroke-dasharray="8 4" />
            
            <!-- Fasteners / Screws -->
            <circle cx="60" cy="-30" r="2" class="screw"/><circle cx="145" cy="10" r="2" class="screw"/><circle cx="230" cy="50" r="2" class="screw"/>
            <circle cx="-60" cy="-30" r="2" class="screw"/><circle cx="-145" cy="10" r="2" class="screw"/><circle cx="-230" cy="50" r="2" class="screw"/>
          </g>
        </g>

        <!-- EXTERNAL WEAPONS (Floating aside for CAD exploded look) -->
        <g opacity="0.5">
          <g transform="scale(1, 0.5774) rotate(-45)">
             <!-- Right Missile -->
             <g transform="translate(280, 0)">
               <rect x="-5" y="-60" width="10" height="120" rx="5" class="iso-line" stroke="#8ab4f8" />
               <polygon points="-10,30 -5,40 -5,50 -10,60" class="iso-line" stroke="#8ab4f8" />
               <polygon points="10,30 5,40 5,50 10,60" class="iso-line" stroke="#8ab4f8" />
               <polygon points="-8,-30 -5,-20 -5,0 -8,10" class="iso-line" stroke="#8ab4f8" />
               <polygon points="8,-30 5,-20 5,0 8,10" class="iso-line" stroke="#8ab4f8" />
               <line x1="0" y1="-60" x2="0" y2="60" class="iso-line" stroke="#8ab4f8" stroke-dasharray="2 2" />
               <!-- Missile details -->
               <line x1="-5" y1="-40" x2="5" y2="-40" class="iso-line" stroke="#8ab4f8" />
               <line x1="-5" y1="-20" x2="5" y2="-20" class="iso-line" stroke="#8ab4f8" />
             </g>
             <!-- Left Missile -->
             <g transform="translate(-280, 0)">
               <rect x="-5" y="-60" width="10" height="120" rx="5" class="iso-line" stroke="#8ab4f8" />
               <polygon points="-10,30 -5,40 -5,50 -10,60" class="iso-line" stroke="#8ab4f8" />
               <polygon points="10,30 5,40 5,50 10,60" class="iso-line" stroke="#8ab4f8" />
               <polygon points="-8,-30 -5,-20 -5,0 -8,10" class="iso-line" stroke="#8ab4f8" />
               <polygon points="8,-30 5,-20 5,0 8,10" class="iso-line" stroke="#8ab4f8" />
               <line x1="0" y1="-60" x2="0" y2="60" class="iso-line" stroke="#8ab4f8" stroke-dasharray="2 2" />
               <!-- Missile details -->
               <line x1="-5" y1="-40" x2="5" y2="-40" class="iso-line" stroke="#8ab4f8" />
               <line x1="-5" y1="-20" x2="5" y2="-20" class="iso-line" stroke="#8ab4f8" />
             </g>
          </g>
        </g>

        <!-- ================= INTERACTIVE COMPONENTS ================= -->
        
        <!-- 1. AESA Radar -->
        <g class="f35-part" data-category="missing" data-color="#ff3333" data-id="SYS-RDR-81" data-title="AN/APG-81 AESA Radarı" data-status="KAYIP / EKSİK" data-notes="Radome içerisinde modül bulunamadı. Tedarik zinciri evrakları hatalı.">
          <g class="f35-wrapper" transform="translate(0, -30)">
            <g transform="scale(1, 0.5774) rotate(-45)">
              <ellipse cx="0" cy="-220" rx="15" ry="10" class="fill-shape" stroke="#ff3333" fill="rgba(0,0,0,0)" />
              <rect class="fill-shape" x="-15" y="-240" width="30" height="20" stroke="#ff3333" fill="rgba(0,0,0,0)" />
              {radarGrid}
            </g>
          </g>
        </g>

        <!-- 2. Weapon Bay Actuator -->
        <g class="f35-part" data-category="missing" data-color="#ff3333" data-id="ACT-WB-02" data-title="Silah Bayı Aktüatörü" data-status="KRİTİK HATA" data-notes="Aktüatör seri numarası as-built kayıtlarıyla uyuşmuyor.">
          <g class="f35-wrapper" transform="translate(0, -30)">
            <g transform="scale(1, 0.5774) rotate(-45)">
              <!-- Complex mechanical actuator -->
              <rect class="fill-shape" x="-50" y="0" width="12" height="90" stroke="#ff3333" fill="rgba(0,0,0,0)" />
              <line class="iso-thick" stroke="#ff3333" x1="-44" y1="-20" x2="-44" y2="110" />
              <circle cx="-44" cy="-20" r="4" class="fill-shape" stroke="#ff3333" fill="rgba(0,0,0,0)" />
              <circle cx="-44" cy="110" r="4" class="fill-shape" stroke="#ff3333" fill="rgba(0,0,0,0)" />
              <line class="iso-line" stroke="#ff3333" x1="-50" y1="30" x2="-38" y2="30" />
              <line class="iso-line" stroke="#ff3333" x1="-50" y1="60" x2="-38" y2="60" />
            </g>
          </g>
        </g>

        <!-- 3. F135 Engine Core -->
        <g class="f35-part" data-category="missing" data-color="#ff3333" data-id="ENG-F135-CR" data-title="F135 Turbofan Çekirdeği" data-status="ENVANTER EKSİĞİ" data-notes="Bakım kayıtlarında söküldüğü belirtilen motor depo envanterinde yok.">
          <g class="f35-wrapper" transform="translate(0, -30)">
            <g transform="scale(1, 0.5774) rotate(-45)">
              <!-- Extremely detailed engine core -->
              <rect class="fill-shape" x="-30" y="110" width="60" height="80" rx="5" stroke="#ff3333" fill="rgba(0,0,0,0)" />
              {engineTurbine}
            </g>
          </g>
        </g>

        <!-- 4. DAS Sensor -->
        <g class="f35-part" data-category="approved" data-color="#4a8aff" data-id="SN-DAS-04" data-title="DAS Sensörü" data-status="DOĞRULANDI" data-notes="Yazılım kalibrasyonları ve donanım eşleşmesi doğrulandı.">
          <g class="f35-wrapper" transform="translate(0, -30)">
            <g transform="scale(1, 0.5774) rotate(-45)">
              <polygon class="fill-shape" points="-20,-150 20,-150 0,-180" stroke="#4a8aff" fill="rgba(0,0,0,0)" />
              <polygon class="fill-shape" points="-10,-155 10,-155 0,-175" stroke="#4a8aff" fill="rgba(0,0,0,0)" />
              <circle cx="0" cy="-165" r="3" class="fill-shape" stroke="#4a8aff" fill="rgba(0,0,0,0)" />
            </g>
          </g>
        </g>

        <!-- 5. Right Wing Panel / CNI -->
        <g class="f35-part" data-category="approved" data-color="#4a8aff" data-id="PNL-WING-R" data-title="Sağ Kanat CNI Paneli" data-status="DOĞRULANDI" data-notes="Haberleşme panelleri spektlere uygun.">
          <g class="f35-wrapper" transform="translate(0, -30)">
            <g transform="scale(1, 0.5774) rotate(-45)">
              <polygon class="fill-shape" points="80,10 200,60 200,80 80,40" stroke="#4a8aff" fill="rgba(0,0,0,0)" />
              <line class="iso-line" stroke="#4a8aff" x1="100" y1="25" x2="180" y2="65" />
              <line class="iso-line" stroke="#4a8aff" x1="120" y1="35" x2="180" y2="65" />
              <circle cx="140" cy="45" r="5" class="fill-shape" stroke="#4a8aff" fill="none" />
            </g>
          </g>
        </g>

        <!-- 6. Left Tail Stabilizer -->
        <g class="f35-part" data-category="approved" data-color="#4a8aff" data-id="STR-TAIL-L" data-title="Sol Kuyruk Kanadı" data-status="DOĞRULANDI" data-notes="Tork değerleri ve yapısal bütünlük tam.">
          <g class="f35-wrapper" transform="translate(0, -30)">
            <g transform="scale(1, 0.5774) rotate(-45)">
              <polygon class="fill-shape" points="-35,140 -100,180 -100,210 -25,180" stroke="#4a8aff" fill="rgba(0,0,0,0)" />
              <line class="iso-line" stroke="#4a8aff" x1="-50" y1="155" x2="-90" y2="185" />
              <line class="iso-line" stroke="#4a8aff" x1="-60" y1="165" x2="-90" y2="195" />
            </g>
          </g>
        </g>

        <!-- 7. Landing Gear -->
        <g class="f35-part" data-category="supply" data-color="#ffffff" data-id="LND-GR-R" data-title="Sağ İniş Takımı" data-status="TEDARİK SAPMASI" data-notes="Alt-yüklenici malzeme sapması raporlandı.">
          <g class="f35-wrapper" transform="translate(0, -30)">
            <g transform="scale(1, 0.5774) rotate(-45)">
              <rect class="fill-shape" x="40" y="30" width="20" height="60" rx="3" stroke="#ffffff" fill="rgba(0,0,0,0)" />
              <circle cx="50" cy="90" r="15" class="fill-shape" stroke="#ffffff" fill="rgba(0,0,0,0)" />
              <circle cx="50" cy="90" r="8" class="fill-shape" stroke="#ffffff" fill="rgba(0,0,0,0)" />
              <line class="iso-line" stroke="#ffffff" x1="30" y1="30" x2="50" y2="30" />
              <line class="iso-line" stroke="#ffffff" x1="40" y1="40" x2="60" y2="40" />
              <line class="iso-line" stroke="#ffffff" x1="40" y1="50" x2="60" y2="50" />
              <line class="iso-line" stroke="#ffffff" x1="40" y1="60" x2="60" y2="60" />
              <line class="iso-line" stroke="#ffffff" x1="40" y1="70" x2="60" y2="70" />
              <!-- Strut brace -->
              <line class="iso-thick" stroke="#ffffff" x1="50" y1="30" x2="80" y2="10" />
            </g>
          </g>
        </g>

      </g>
    </svg>\`;
  }}
"""

with open('js/diagrams-m4.js', 'r', encoding='utf-8') as f:
    content = f.read()

import re
# Regex to replace the _buildF35SVG method completely
new_content = re.sub(
    r'  _buildF35SVG\(\) \{[\s\S]*?\n  \}',
    svg_content,
    content
)

with open('js/diagrams-m4.js', 'w', encoding='utf-8') as f:
    f.write(new_content)

print("Patch applied to js/diagrams-m4.js!")
