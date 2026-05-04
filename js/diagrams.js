/* ═══════════════════════════════════════════
   SVG Diagrams — Flowcharts & Illustrations
   ═══════════════════════════════════════════ */

const Diagrams = {

  /* ─── Flowchart Generator ─── */
  createFlowchart(containerId, flowchartData) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const { title, steps } = flowchartData;
    const nodeWidth = 180;
    const nodeHeight = 56;
    const gap = 80;
    const startX = 300;
    const startY = 50;

    const totalHeight = steps.length * (nodeHeight + gap) + 60;

    let svg = `<svg viewBox="0 0 600 ${totalHeight}" xmlns="http://www.w3.org/2000/svg">`;

    // Draw connector lines first
    steps.forEach((step, i) => {
      if (i < steps.length - 1) {
        const y1 = startY + i * (nodeHeight + gap) + nodeHeight;
        const y2 = startY + (i + 1) * (nodeHeight + gap);
        svg += `<line class="flowchart-line" id="flow-line-${i}"
          x1="${startX}" y1="${y1}" x2="${startX}" y2="${y2}" />`;
        // Arrow
        const arrowY = y2 - 6;
        svg += `<polygon class="flowchart-arrow" id="flow-arrow-${i}"
          points="${startX - 5},${arrowY} ${startX + 5},${arrowY} ${startX},${y2}" />`;
      }
    });

    // Draw nodes
    steps.forEach((step, i) => {
      const y = startY + i * (nodeHeight + gap);
      const x = startX - nodeWidth / 2;

      svg += `<g class="flowchart-node" id="flow-node-${step.id}" data-step="${i}">`;

      if (step.type === 'decision') {
        // Diamond shape
        const cx = startX;
        const cy = y + nodeHeight / 2;
        const dx = nodeWidth / 2 + 10;
        const dy = nodeHeight / 2 + 10;
        svg += `<polygon points="${cx},${cy - dy} ${cx + dx},${cy} ${cx},${cy + dy} ${cx - dx},${cy}" rx="4" />`;
      } else if (step.type === 'end') {
        // Rounded rectangle (more rounded)
        svg += `<rect x="${x}" y="${y}" width="${nodeWidth}" height="${nodeHeight}" rx="28" ry="28" />`;
      } else {
        // Regular rectangle
        svg += `<rect x="${x}" y="${y}" width="${nodeWidth}" height="${nodeHeight}" rx="8" ry="8" />`;
      }

      // Step number
      svg += `<text class="node-number" x="${x + 14}" y="${y + 16}">${step.id}</text>`;

      // Step text (handle multiline)
      const lines = step.text.split('\n');
      const textY = y + nodeHeight / 2 - (lines.length - 1) * 8;
      lines.forEach((line, li) => {
        svg += `<text x="${startX}" y="${textY + li * 17}">${line}</text>`;
      });

      svg += `</g>`;
    });

    svg += `</svg>`;

    container.innerHTML = `
      <div class="flowchart-container reveal">
        <div class="flowchart-container__title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          ${title}
        </div>
        <div class="flowchart">${svg}</div>
      </div>
    `;

    // Setup scroll-triggered animation
    this.animateFlowchart(containerId, steps.length);
  },

  animateFlowchart(containerId, stepCount) {
    const container = document.getElementById(containerId);
    if (!container || typeof gsap === 'undefined') return;

    // Animate lines being drawn
    for (let i = 0; i < stepCount - 1; i++) {
      const line = container.querySelector(`#flow-line-${i}`);
      if (line) {
        const length = line.getTotalLength ? line.getTotalLength() : 80;
        line.style.strokeDasharray = length;
        line.style.strokeDashoffset = length;
      }
    }

    // Setup ScrollTrigger for each node
    setTimeout(() => {
      for (let i = 0; i < stepCount; i++) {
        const node = container.querySelector(`#flow-node-${i + 1}`);
        const line = container.querySelector(`#flow-line-${i}`);
        const arrow = container.querySelector(`#flow-arrow-${i}`);

        if (node) {
          gsap.fromTo(node,
            { opacity: 0, y: 20 },
            {
              opacity: 1, y: 0, duration: 0.6,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: node,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
                onEnter: () => {
                  node.classList.add('active');
                  if (line) {
                    line.style.strokeDashoffset = '0';
                    line.classList.add('active');
                  }
                  if (arrow) arrow.classList.add('active');
                },
                onLeaveBack: () => {
                  node.classList.remove('active');
                  if (line) {
                    const length = line.getTotalLength ? line.getTotalLength() : 80;
                    line.style.strokeDashoffset = length;
                    line.classList.remove('active');
                  }
                  if (arrow) arrow.classList.remove('active');
                }
              }
            }
          );
        }
      }
    }, 300);
  },


  /* ─── Illustration Router ─── */
  createIllustration(containerId, illustrationData) {
    switch (illustrationData.type) {
      case 'coffee-machine':
        this.createCoffeeMachine(containerId, illustrationData);
        break;
      case 'drone-exploded':
        this.createDroneExploded(containerId, illustrationData);
        break;
      case 'drone-timeline':
        this.createDroneTimeline(containerId, illustrationData);
        break;
      case 'terminology-matrix':
        this.createTerminologyMatrix(containerId, illustrationData);
        break;
      case 'f35-visualization':
        this.createF35Visualization(containerId, illustrationData);
        break;
      default:
        break;
    }
  },

  /* ─── Animation Router ─── */
  createAnimation(containerId, animationData) {
    switch (animationData.type) {
      case 'coffee-brewing':
        this.createBrewingAnimation(containerId);
        break;
      case 'drone-lifecycle':
        this.createDroneLifecycleAnimation(containerId);
        break;
      case 'drone-config-story':
        this.createDroneConfigStory(containerId);
        break;
      case 'war-room':
        this.createWarRoom(containerId, animationData);
        break;
      default:
        break;
    }
  },

  /* ═══════════════════════════════════════
     DRONE — Exploded View with CI Labels
     ═══════════════════════════════════════ */
  createDroneExploded(containerId, illustrationData) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div class="illustration-container reveal">
        <div class="illustration-container__title">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
          ${illustrationData.title}
        </div>
        <div class="illustration-container__subtitle">${illustrationData.subtitle}</div>
        <div class="illustration" id="${containerId}-svg">${this._buildDroneExplodedSVG()}</div>
        <div class="part-info" id="${containerId}-tooltip">
          <div class="part-info__name"></div>
          <div class="part-info__ci"></div>
          <div class="part-info__desc"></div>
        </div>
        <div class="diagram-legend" id="${containerId}-legend"></div>
      </div>
    `;
    this._setupIllustrationInteractions(containerId, illustrationData);
    this._buildLegend(containerId, illustrationData.parts);
  },

  _buildDroneExplodedSVG() {
    return `
    <svg viewBox="0 0 600 500" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="dgrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.03)" stroke-width="0.5"/>
        </pattern>
      </defs>
      <rect width="600" height="500" fill="url(#dgrid)"/>

      <!-- FRAME (center body) -->
      <g class="illustration-part" data-part="frame">
        <rect x="250" y="220" width="100" height="60" rx="8" fill="#1a1a1a" stroke="#444" stroke-width="1.5"/>
        <rect x="260" y="230" width="80" height="40" rx="4" fill="#111" stroke="#333" stroke-width="0.8"/>
        <text x="300" y="254" text-anchor="middle" font-size="8" fill="#555" font-family="monospace">FRAME</text>
      </g>

      <!-- ARMS (4 arms extending) -->
      <line x1="250" y1="235" x2="160" y2="145" stroke="#333" stroke-width="4" stroke-linecap="round"/>
      <line x1="350" y1="235" x2="440" y2="145" stroke="#333" stroke-width="4" stroke-linecap="round"/>
      <line x1="250" y1="265" x2="160" y2="355" stroke="#333" stroke-width="4" stroke-linecap="round"/>
      <line x1="350" y1="265" x2="440" y2="355" stroke="#333" stroke-width="4" stroke-linecap="round"/>

      <!-- MOTORS (4x) -->
      <g class="illustration-part" data-part="motors">
        <circle cx="145" cy="130" r="16" fill="#1a1a1a" stroke="#555" stroke-width="1.5"/>
        <circle cx="145" cy="130" r="6" fill="#222" stroke="#444" stroke-width="1"/>
        <circle cx="455" cy="130" r="16" fill="#1a1a1a" stroke="#555" stroke-width="1.5"/>
        <circle cx="455" cy="130" r="6" fill="#222" stroke="#444" stroke-width="1"/>
        <circle cx="145" cy="370" r="16" fill="#1a1a1a" stroke="#555" stroke-width="1.5"/>
        <circle cx="145" cy="370" r="6" fill="#222" stroke="#444" stroke-width="1"/>
        <circle cx="455" cy="370" r="16" fill="#1a1a1a" stroke="#555" stroke-width="1.5"/>
        <circle cx="455" cy="370" r="6" fill="#222" stroke="#444" stroke-width="1"/>
      </g>

      <!-- PROPELLERS (4x) -->
      <g class="illustration-part" data-part="propellers">
        <ellipse cx="145" cy="130" rx="40" ry="5" fill="none" stroke="#555" stroke-width="1" stroke-dasharray="4 2" transform="rotate(30 145 130)"/>
        <ellipse cx="145" cy="130" rx="40" ry="5" fill="none" stroke="#555" stroke-width="1" stroke-dasharray="4 2" transform="rotate(-30 145 130)"/>
        <ellipse cx="455" cy="130" rx="40" ry="5" fill="none" stroke="#555" stroke-width="1" stroke-dasharray="4 2" transform="rotate(30 455 130)"/>
        <ellipse cx="455" cy="130" rx="40" ry="5" fill="none" stroke="#555" stroke-width="1" stroke-dasharray="4 2" transform="rotate(-30 455 130)"/>
        <ellipse cx="145" cy="370" rx="40" ry="5" fill="none" stroke="#555" stroke-width="1" stroke-dasharray="4 2" transform="rotate(30 145 370)"/>
        <ellipse cx="145" cy="370" rx="40" ry="5" fill="none" stroke="#555" stroke-width="1" stroke-dasharray="4 2" transform="rotate(-30 145 370)"/>
        <ellipse cx="455" cy="370" rx="40" ry="5" fill="none" stroke="#555" stroke-width="1" stroke-dasharray="4 2" transform="rotate(30 455 370)"/>
        <ellipse cx="455" cy="370" rx="40" ry="5" fill="none" stroke="#555" stroke-width="1" stroke-dasharray="4 2" transform="rotate(-30 455 370)"/>
      </g>

      <!-- FLIGHT CONTROLLER (offset up) -->
      <g class="illustration-part" data-part="flight-controller">
        <rect x="270" y="160" width="60" height="35" rx="4" fill="#151515" stroke="#555" stroke-width="1.2"/>
        <rect x="278" y="168" width="44" height="19" rx="2" fill="#0a0a0a" stroke="#333" stroke-width="0.5"/>
        <text x="300" y="181" text-anchor="middle" font-size="7" fill="#555" font-family="monospace">FC v2.1</text>
        <circle cx="280" cy="190" r="2" fill="#2a5a2a"/>
        <line x1="300" y1="195" x2="300" y2="220" stroke="#333" stroke-width="0.8" stroke-dasharray="3 2"/>
      </g>

      <!-- BATTERY (offset down) -->
      <g class="illustration-part" data-part="battery">
        <rect x="265" y="305" width="70" height="30" rx="5" fill="#1a1a1a" stroke="#555" stroke-width="1.5"/>
        <rect x="335" y="313" width="6" height="14" rx="2" fill="#333" stroke="#444" stroke-width="0.5"/>
        <text x="300" y="324" text-anchor="middle" font-size="7" fill="#555" font-family="monospace">LiPo 4S</text>
        <rect x="272" y="311" width="55" height="3" rx="1" fill="#333"/>
        <rect x="272" y="311" width="35" height="3" rx="1" fill="#2a5a2a" opacity="0.6"/>
        <line x1="300" y1="305" x2="300" y2="280" stroke="#333" stroke-width="0.8" stroke-dasharray="3 2"/>
      </g>

      <!-- CAMERA (offset below center) -->
      <g class="illustration-part" data-part="camera">
        <rect x="280" y="390" width="40" height="28" rx="4" fill="#181818" stroke="#555" stroke-width="1.2"/>
        <circle cx="300" cy="402" r="8" fill="#111" stroke="#444" stroke-width="1"/>
        <circle cx="300" cy="402" r="4" fill="#0a0a0a" stroke="#333" stroke-width="0.5"/>
        <line x1="300" y1="390" x2="300" y2="345" stroke="#333" stroke-width="0.8" stroke-dasharray="3 2"/>
      </g>

      <!-- GPS (offset top) -->
      <g class="illustration-part" data-part="gps">
        <rect x="282" y="80" width="36" height="22" rx="4" fill="#181818" stroke="#555" stroke-width="1.2"/>
        <circle cx="300" cy="89" r="5" fill="none" stroke="#444" stroke-width="0.8"/>
        <circle cx="300" cy="89" r="2" fill="#333"/>
        <text x="300" y="98" text-anchor="middle" font-size="6" fill="#444">GPS</text>
        <line x1="300" y1="102" x2="300" y2="160" stroke="#333" stroke-width="0.8" stroke-dasharray="3 2"/>
      </g>

      <!-- BASELINE SEAL -->
      <g id="drone-baseline-seal" opacity="0.7">
        <rect x="410" y="420" width="170" height="55" rx="4" fill="none" stroke="#555" stroke-width="1.5" stroke-dasharray="6 3"/>
        <text x="495" y="442" text-anchor="middle" font-size="10" fill="#777" font-family="monospace" font-weight="bold">BASELINE v1.0</text>
        <text x="495" y="458" text-anchor="middle" font-size="8" fill="#555" font-family="monospace">STATUS: APPROVED ✓</text>
      </g>

      <!-- CI LABELS -->
      <line class="label-line" x1="90" y1="130" x2="60" y2="130" stroke="#333" stroke-width="0.5"/>
      <text x="55" y="127" text-anchor="end" font-size="8" fill="#555">Motorlar</text>
      <text x="55" y="138" text-anchor="end" font-size="6" fill="#444" font-family="monospace">CI-DRN-002</text>

      <line class="label-line" x1="505" y1="130" x2="540" y2="130" stroke="#333" stroke-width="0.5"/>
      <text x="545" y="127" font-size="8" fill="#555">Pervaneler</text>
      <text x="545" y="138" font-size="6" fill="#444" font-family="monospace">CI-DRN-003</text>

      <text x="25" y="247" text-anchor="end" font-size="8" fill="#555">Ana Gövde</text>
      <text x="25" y="258" text-anchor="end" font-size="6" fill="#444" font-family="monospace">CI-DRN-001</text>
      <line class="label-line" x1="30" y1="250" x2="250" y2="250" stroke="#333" stroke-width="0.5"/>

      <text x="575" y="314" font-size="8" fill="#555">Batarya</text>
      <text x="575" y="325" font-size="6" fill="#444" font-family="monospace">CI-DRN-005</text>
      <line class="label-line" x1="570" y1="318" x2="341" y2="318" stroke="#333" stroke-width="0.5"/>

      <text x="220" y="405" text-anchor="end" font-size="8" fill="#555">Kamera</text>
      <text x="220" y="416" text-anchor="end" font-size="6" fill="#444" font-family="monospace">CI-DRN-006</text>
      <line class="label-line" x1="225" y1="408" x2="280" y2="408" stroke="#333" stroke-width="0.5"/>

      <text x="220" y="86" text-anchor="end" font-size="8" fill="#555">GPS Modülü</text>
      <text x="220" y="97" text-anchor="end" font-size="6" fill="#444" font-family="monospace">CI-DRN-007</text>
      <line class="label-line" x1="225" y1="90" x2="282" y2="90" stroke="#333" stroke-width="0.5"/>

      <text x="220" y="172" text-anchor="end" font-size="8" fill="#555">Uçuş Kontrol Kartı</text>
      <text x="220" y="183" text-anchor="end" font-size="6" fill="#444" font-family="monospace">CI-DRN-004</text>
      <line class="label-line" x1="225" y1="176" x2="270" y2="176" stroke="#333" stroke-width="0.5"/>
    </svg>`;
  },

  /* ═══════════════════════════════════════
     DRONE — Timeline (Concept to Disposal)
     ═══════════════════════════════════════ */
  createDroneTimeline(containerId, illustrationData) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div class="illustration-container reveal">
        <div class="illustration-container__title">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          ${illustrationData.title}
        </div>
        <div class="illustration-container__subtitle">${illustrationData.subtitle}</div>
        <div class="illustration">${this._buildTimelineSVG()}</div>
      </div>
    `;
  },

  _buildTimelineSVG() {
    const stages = [
      { label: 'Konsept', sub: 'Fikir & Tasarım', icon: '✏️' },
      { label: 'Geliştirme', sub: 'Prototip & Test', icon: '⚙️' },
      { label: 'Üretim', sub: 'Seri Üretim', icon: '🏭' },
      { label: 'Operasyon', sub: 'Saha Kullanımı', icon: '✈️' },
      { label: 'Bakım', sub: 'Destek & Güncelleme', icon: '🔧' },
      { label: 'Bertaraf', sub: 'Emeklilik & İmha', icon: '♻️' }
    ];
    const w = 700, h = 200, pad = 60;
    const lineY = 100;
    const gap = (w - 2 * pad) / (stages.length - 1);

    let svg = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">`;
    // Main line
    svg += `<line x1="${pad}" y1="${lineY}" x2="${w - pad}" y2="${lineY}" stroke="#333" stroke-width="2"/>`;
    // Glow line
    svg += `<line x1="${pad}" y1="${lineY}" x2="${w - pad}" y2="${lineY}" stroke="#555" stroke-width="1" opacity="0.3"/>`;

    stages.forEach((s, i) => {
      const x = pad + i * gap;
      // Node circle
      svg += `<circle cx="${x}" cy="${lineY}" r="8" fill="#1a1a1a" stroke="#555" stroke-width="1.5"/>`;
      svg += `<circle cx="${x}" cy="${lineY}" r="3" fill="#555"/>`;
      // Labels
      const above = i % 2 === 0;
      const textY = above ? lineY - 22 : lineY + 32;
      const subY = above ? lineY - 10 : lineY + 44;
      svg += `<text x="${x}" y="${textY}" text-anchor="middle" font-size="11" fill="#ccc" font-weight="600">${s.label}</text>`;
      svg += `<text x="${x}" y="${subY}" text-anchor="middle" font-size="8" fill="#666">${s.sub}</text>`;
      // Connector
      const connY1 = above ? lineY - 8 : lineY + 8;
      const connY2 = above ? textY + 6 : textY - 12;
    });
    // Arrow at end
    svg += `<polygon points="${w - pad + 5},${lineY} ${w - pad - 5},${lineY - 5} ${w - pad - 5},${lineY + 5}" fill="#555"/>`;
    // "Scope" bracket
    svg += `<text x="${w / 2}" y="${h - 15}" text-anchor="middle" font-size="10" fill="#444" font-family="monospace">← ISO 10007 SCOPE: Concept to Disposal →</text>`;

    svg += `</svg>`;
    return svg;
  },

  /* ═══════════════════════════════════════
     Terminology Matrix (Madde 2)
     ═══════════════════════════════════════ */
  createTerminologyMatrix(containerId, data) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const rows = data.rows || [];
    let tableRows = rows.map((r, i) => `
      <tr class="tm-row" style="animation-delay: ${i * 0.1}s">
        <td class="tm-cell tm-discipline">${r.discipline}</td>
        <td class="tm-cell tm-term-cell">
          <span class="tm-term">${r.term}</span>
          <span class="tm-meaning">"${r.meaning}"</span>
        </td>
        <td class="tm-cell tm-arrow-cell">
          <svg width="40" height="20" viewBox="0 0 40 20"><line x1="0" y1="10" x2="32" y2="10" stroke="#555" stroke-width="1.5"/><polygon points="32,6 40,10 32,14" fill="#555"/></svg>
        </td>
        <td class="tm-cell tm-iso-cell">
          <span class="tm-iso-term">${r.isoTerm}</span>
          <span class="tm-iso-def">${r.isoDefinition}</span>
        </td>
      </tr>
    `).join('');

    container.innerHTML = `
      <div class="illustration-container reveal">
        <div class="illustration-container__title">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
          ${data.title}
        </div>
        <div class="illustration-container__subtitle">${data.subtitle}</div>
        <div class="tm-wrapper">
          <table class="tm-table">
            <thead>
              <tr>
                <th class="tm-th">Disiplin</th>
                <th class="tm-th">Kullandığı Terim & Kastettiği</th>
                <th class="tm-th"></th>
                <th class="tm-th">ISO 9000 Standardı Tanımı</th>
              </tr>
            </thead>
            <tbody>${tableRows}</tbody>
          </table>
          <div class="tm-footer">
            <div class="tm-footer-icon">📖</div>
            <div class="tm-footer-text">Aynı kelime, farklı anlamlar — ISO 9000 hepsine <strong>tek bir teknik tanım</strong> verir.<br><span style="color:var(--text-muted)">Bu sayede farklı ekipler arasındaki iletişim kopukluğu ortadan kalkar.</span></div>
          </div>
        </div>
      </div>
    `;
  },

  /* ═══════════════════════════════════════
     Decision Tree Diagram (Madde 3)
     ═══════════════════════════════════════ */
  createDecisionTree(containerId, treeData) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const { nodes, edges } = treeData;
    const w = 750, h = 580;
    let svg = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">`;

    // Defs
    svg += `<defs>
      <marker id="dt-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <polygon points="0,1 8,4 0,7" fill="#666"/>
      </marker>
    </defs>`;

    // Draw edges first
    edges.forEach(e => {
      const from = nodes.find(n => n.id === e.from);
      const to = nodes.find(n => n.id === e.to);
      if (!from || !to) return;
      const nw = from.type === 'decision' ? 80 : 90;
      const nh = from.type === 'decision' ? 50 : 40;

      let x1, y1, x2, y2;
      if (e.direction === 'right') {
        x1 = from.x + nw; y1 = from.y; x2 = to.x - 90; y2 = to.y;
      } else if (e.direction === 'left') {
        x1 = from.x - nw; y1 = from.y; x2 = to.x + 90; y2 = to.y;
      } else {
        x1 = from.x; y1 = from.y + nh; x2 = to.x; y2 = to.y - (to.type === 'decision' ? 50 : 30);
      }

      // Draw line
      if (e.direction === 'right' || e.direction === 'left') {
        svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#444" stroke-width="1.5" marker-end="url(#dt-arrow)"/>`;
      } else {
        svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#555" stroke-width="1.5" marker-end="url(#dt-arrow)"/>`;
      }

      // Edge label
      if (e.label) {
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        const isHoriz = e.direction === 'right' || e.direction === 'left';
        const lx = isHoriz ? mx : mx + 14;
        const ly = isHoriz ? my - 8 : my;
        const col = e.label === 'EVET' ? '#4a8a5a' : '#8a4a4a';
        svg += `<text x="${lx}" y="${ly}" text-anchor="middle" font-size="10" fill="${col}" font-weight="600" font-family="monospace">${e.label}</text>`;
      }
    });

    // Draw nodes
    nodes.forEach(n => {
      const lines = n.text.split('\\n');
      svg += `<g class="dt-node dt-${n.type}">`;

      if (n.type === 'decision') {
        const dx = 78, dy = 48;
        svg += `<polygon points="${n.x},${n.y - dy} ${n.x + dx},${n.y} ${n.x},${n.y + dy} ${n.x - dx},${n.y}" fill="#111" stroke="#666" stroke-width="1.5"/>`;
        if (n.ref) {
          svg += `<text x="${n.x}" y="${n.y - dy - 6}" text-anchor="middle" font-size="8" fill="#888" font-family="monospace">${n.ref}</text>`;
        }
      } else if (n.type === 'start') {
        svg += `<rect x="${n.x - 90}" y="${n.y - 24}" width="180" height="48" rx="24" fill="#1a1a1a" stroke="#888" stroke-width="2"/>`;
      } else if (n.type === 'end-success') {
        svg += `<rect x="${n.x - 85}" y="${n.y - 22}" width="170" height="44" rx="8" fill="#0d1a0d" stroke="#4a8a5a" stroke-width="1.5"/>`;
      } else if (n.type === 'end-error') {
        svg += `<rect x="${n.x - 85}" y="${n.y - 22}" width="170" height="44" rx="8" fill="#1a0d0d" stroke="#8a4a4a" stroke-width="1.5"/>`;
      } else if (n.type === 'end-warn') {
        svg += `<rect x="${n.x - 85}" y="${n.y - 22}" width="170" height="44" rx="8" fill="#1a1a0d" stroke="#8a8a4a" stroke-width="1.5"/>`;
      }

      // Text
      const textColor = n.type === 'end-success' ? '#6abf7a' : n.type === 'end-error' ? '#bf6a6a' : n.type === 'end-warn' ? '#bfbf6a' : '#ccc';
      lines.forEach((line, li) => {
        const ty = n.y + (li - (lines.length - 1) / 2) * 16;
        svg += `<text x="${n.x}" y="${ty + 4}" text-anchor="middle" font-size="11" fill="${textColor}" font-weight="${n.type.startsWith('end') ? '600' : '500'}">${line}</text>`;
      });

      svg += `</g>`;
    });

    svg += `</svg>`;

    container.innerHTML = `
      <div class="flowchart-container reveal">
        <div class="flowchart-container__title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
          ${treeData.title}
        </div>
        <div class="flowchart" style="overflow-x:auto">${svg}</div>
      </div>
    `;
  },

  /* ═══════════════════════════════════════
     DRONE Config Story — Large Animation (Madde 3)
     ═══════════════════════════════════════ */
  createDroneConfigStory(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div class="animation-scene reveal">
        <div class="animation-scene__header">
          <span class="animation-scene__title">🛩️ Drone Konfigürasyon Hikayesi — Adım Adım</span>
          <div class="animation-scene__controls">
            <button class="animation-scene__btn" id="${containerId}-play" title="Oynat">▶</button>
            <button class="animation-scene__btn" id="${containerId}-reset" title="Sıfırla">↺</button>
          </div>
        </div>
        <div class="animation-scene__canvas" style="min-height:660px;">
          ${this._buildDroneStorySVG()}
        </div>
      </div>
    `;

    let isPlaying = false;
    const playBtn = document.getElementById(`${containerId}-play`);
    const resetBtn = document.getElementById(`${containerId}-reset`);
    playBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      playBtn.textContent = isPlaying ? '⏸' : '▶';
      playBtn.classList.toggle('active', isPlaying);
      if (isPlaying) this._startDroneStory();
      else { const tl = gsap.getById('drone-story'); if(tl) tl.pause(); }
    });
    resetBtn.addEventListener('click', () => {
      isPlaying = false;
      playBtn.textContent = '▶';
      playBtn.classList.remove('active');
      this._resetDroneStory();
    });
  },

  _buildDroneStorySVG() {
    return `
    <svg viewBox="0 0 800 620" xmlns="http://www.w3.org/2000/svg" id="ds-svg" style="max-width:800px">
      <!-- Step label -->
      <text id="ds-step" x="400" y="24" text-anchor="middle" font-size="14" fill="#999" font-weight="700" opacity="0"></text>

      <!-- ═══ DRONE LINE-ART (center, white blueprint style) ═══ -->
      <g id="ds-drone" transform="translate(400,260)" opacity="0">
        <!-- Frame -->
        <rect x="-50" y="-18" width="100" height="36" rx="6" fill="none" stroke="#ccc" stroke-width="1.8"/>
        <text x="0" y="4" text-anchor="middle" font-size="8" fill="#888" font-family="monospace">FRAME</text>
        <!-- Arms -->
        <line x1="-50" y1="-10" x2="-120" y2="-80" stroke="#aaa" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="50" y1="-10" x2="120" y2="-80" stroke="#aaa" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="-50" y1="10" x2="-120" y2="80" stroke="#aaa" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="50" y1="10" x2="120" y2="80" stroke="#aaa" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Motors (4x) -->
        <circle cx="-125" cy="-85" r="14" fill="none" stroke="#bbb" stroke-width="1.5"/>
        <circle cx="125" cy="-85" r="14" fill="none" stroke="#bbb" stroke-width="1.5"/>
        <circle cx="-125" cy="85" r="14" fill="none" stroke="#bbb" stroke-width="1.5"/>
        <circle cx="125" cy="85" r="14" fill="none" stroke="#bbb" stroke-width="1.5"/>
        <!-- Propellers -->
        <ellipse cx="-125" cy="-85" rx="35" ry="4" fill="none" stroke="#999" stroke-width="0.8" stroke-dasharray="4 2"/>
        <ellipse cx="125" cy="-85" rx="35" ry="4" fill="none" stroke="#999" stroke-width="0.8" stroke-dasharray="4 2"/>
        <ellipse cx="-125" cy="85" rx="35" ry="4" fill="none" stroke="#999" stroke-width="0.8" stroke-dasharray="4 2"/>
        <ellipse cx="125" cy="85" rx="35" ry="4" fill="none" stroke="#999" stroke-width="0.8" stroke-dasharray="4 2"/>
        <!-- Camera below -->
        <rect x="-12" y="22" width="24" height="16" rx="3" fill="none" stroke="#bbb" stroke-width="1.2"/>
        <circle cx="0" cy="30" r="5" fill="none" stroke="#999" stroke-width="1"/>
        <!-- GPS top -->
        <rect x="-14" y="-34" width="28" height="12" rx="3" fill="none" stroke="#bbb" stroke-width="1.2"/>
        <text x="0" y="-26" text-anchor="middle" font-size="6" fill="#888">GPS</text>
      </g>

      <!-- ═══ CI LABELS (appear in scene 1) ═══ -->
      <g id="ds-ci-labels" opacity="0">
        <g class="ds-ci-tag" transform="translate(160,165)">
          <rect x="-55" y="-10" width="110" height="20" rx="3" fill="#111" stroke="#666" stroke-width="1"/>
          <text x="0" y="4" text-anchor="middle" font-size="8" fill="#ccc" font-family="monospace">CI-DRN-002 Motor</text>
        </g>
        <g class="ds-ci-tag" transform="translate(640,165)">
          <rect x="-55" y="-10" width="110" height="20" rx="3" fill="#111" stroke="#666" stroke-width="1"/>
          <text x="0" y="4" text-anchor="middle" font-size="8" fill="#ccc" font-family="monospace">CI-DRN-003 Pervane</text>
        </g>
        <g class="ds-ci-tag" transform="translate(400,160)">
          <rect x="-55" y="-10" width="110" height="20" rx="3" fill="#111" stroke="#666" stroke-width="1"/>
          <text x="0" y="4" text-anchor="middle" font-size="8" fill="#ccc" font-family="monospace">CI-DRN-007 GPS</text>
        </g>
        <g class="ds-ci-tag" transform="translate(400,370)">
          <rect x="-55" y="-10" width="110" height="20" rx="3" fill="#111" stroke="#666" stroke-width="1"/>
          <text x="0" y="4" text-anchor="middle" font-size="8" fill="#ccc" font-family="monospace">CI-DRN-006 Kamera</text>
        </g>
        <g class="ds-ci-tag" transform="translate(400,230)">
          <rect x="-55" y="-10" width="110" height="20" rx="3" fill="#111" stroke="#666" stroke-width="1"/>
          <text x="0" y="4" text-anchor="middle" font-size="8" fill="#ccc" font-family="monospace">CI-DRN-001 Gövde</text>
        </g>
      </g>

      <!-- ═══ SCENE 1 BADGE: 3.1 + 3.3 ═══ -->
      <g id="ds-badge1" opacity="0">
        <rect x="30" y="420" width="170" height="50" rx="6" fill="#111" stroke="#444" stroke-width="1"/>
        <text x="115" y="442" text-anchor="middle" font-size="10" fill="#aaa" font-weight="600">3.1 Konfigürasyon</text>
        <text x="115" y="459" text-anchor="middle" font-size="9" fill="#666">Fonksiyonel + Fiziksel</text>
      </g>
      <g id="ds-badge1b" opacity="0">
        <rect x="220" y="420" width="170" height="50" rx="6" fill="#111" stroke="#444" stroke-width="1"/>
        <text x="305" y="442" text-anchor="middle" font-size="10" fill="#aaa" font-weight="600">3.3 Config. Item (CI)</text>
        <text x="305" y="459" text-anchor="middle" font-size="9" fill="#666">Yönetilebilir birim</text>
      </g>

      <!-- ═══ SCENE 2: BASELINE SEAL ═══ -->
      <g id="ds-baseline" opacity="0">
        <rect x="250" y="420" width="300" height="60" rx="6" fill="none" stroke="#4a8a5a" stroke-width="2" stroke-dasharray="8 4"/>
        <text x="400" y="448" text-anchor="middle" font-size="14" fill="#6abf7a" font-weight="700" font-family="monospace">BASELINE v1.0 ✓</text>
        <text x="400" y="468" text-anchor="middle" font-size="10" fill="#4a8a5a" font-family="monospace">ONAYLANDI — 2026-04-05</text>
      </g>
      <g id="ds-badge2" opacity="0">
        <rect x="580" y="425" width="180" height="50" rx="6" fill="#111" stroke="#444" stroke-width="1"/>
        <text x="670" y="447" text-anchor="middle" font-size="10" fill="#aaa" font-weight="600">3.2 Baseline</text>
        <text x="670" y="464" text-anchor="middle" font-size="9" fill="#666">Geri dönüş noktası</text>
      </g>

      <!-- ═══ SCENE 3: MOTOR CHANGE ═══ -->
      <g id="ds-motor-flash" opacity="0">
        <circle cx="275" cy="175" r="20" fill="none" stroke="#cc4444" stroke-width="2" stroke-dasharray="4 3"/>
      </g>
      <g id="ds-changelog" opacity="0">
        <rect x="40" y="500" width="280" height="80" rx="6" fill="#0d0d0d" stroke="#8a4a4a" stroke-width="1.2"/>
        <text x="55" y="522" font-size="10" fill="#bf6a6a" font-weight="600" font-family="monospace">Değişiklik Kaydı</text>
        <text x="55" y="540" font-size="9" fill="#666" font-family="monospace">Motor: CI-DRN-002 v1.0 → v2.0</text>
        <text x="55" y="555" font-size="9" fill="#666" font-family="monospace">Sebep: Performans yükseltmesi</text>
        <text x="55" y="570" font-size="9" fill="#666" font-family="monospace">Onaylayan: M. D. Demir</text>
      </g>
      <g id="ds-badge3" opacity="0">
        <rect x="350" y="510" width="220" height="50" rx="6" fill="#111" stroke="#444" stroke-width="1"/>
        <text x="460" y="532" text-anchor="middle" font-size="10" fill="#aaa" font-weight="600">3.4 Durum Muhasebesi</text>
        <text x="460" y="549" text-anchor="middle" font-size="9" fill="#666">Kim, neyi, ne zaman değiştirdi?</text>
      </g>

      <!-- ═══ SCENE 4: DOCUMENTS ═══ -->
      <g id="ds-docs" opacity="0">
        <g transform="translate(100,500)">
          <rect x="0" y="0" width="80" height="60" rx="4" fill="#0d0d0d" stroke="#555" stroke-width="1"/>
          <rect x="8" y="10" width="35" height="3" rx="1" fill="#444"/><rect x="8" y="17" width="55" height="2" rx="1" fill="#333"/>
          <rect x="8" y="23" width="45" height="2" rx="1" fill="#333"/><rect x="8" y="29" width="50" height="2" rx="1" fill="#333"/>
          <text x="40" y="52" text-anchor="middle" font-size="7" fill="#666">Tasarım Dok.</text>
        </g>
        <g transform="translate(200,500)">
          <rect x="0" y="0" width="80" height="60" rx="4" fill="#0d0d0d" stroke="#555" stroke-width="1"/>
          <rect x="8" y="10" width="35" height="3" rx="1" fill="#444"/><rect x="8" y="17" width="55" height="2" rx="1" fill="#333"/>
          <rect x="8" y="23" width="45" height="2" rx="1" fill="#333"/>
          <text x="40" y="52" text-anchor="middle" font-size="7" fill="#666">Test Raporu</text>
        </g>
        <g transform="translate(300,500)">
          <rect x="0" y="0" width="80" height="60" rx="4" fill="#0d0d0d" stroke="#555" stroke-width="1"/>
          <rect x="8" y="10" width="35" height="3" rx="1" fill="#444"/><rect x="8" y="17" width="55" height="2" rx="1" fill="#333"/>
          <text x="40" y="52" text-anchor="middle" font-size="7" fill="#666">Kullanım Klvz.</text>
        </g>
      </g>
      <g id="ds-badge4" opacity="0">
        <rect x="420" y="510" width="220" height="50" rx="6" fill="#111" stroke="#444" stroke-width="1"/>
        <text x="530" y="532" text-anchor="middle" font-size="10" fill="#aaa" font-weight="600">3.5 Konfig. Bilgisi</text>
        <text x="530" y="549" text-anchor="middle" font-size="9" fill="#666">Tüm dokümanlar & bilgiler</text>
      </g>

      <!-- Summary bar -->
      <g id="ds-summary" opacity="0">
        <line x1="30" y1="590" x2="770" y2="590" stroke="#333" stroke-width="1"/>
        <text x="400" y="612" text-anchor="middle" font-size="10" fill="#555" font-family="monospace">ISO 10007:2017 — Madde 3: Terimler ve Tarifler — Drone Örneği</text>
      </g>
    </svg>`;
  },

  _startDroneStory() {
    if (typeof gsap === 'undefined') return;
    const tl = gsap.timeline({ id: 'drone-story' });

    // Scene 1: Drone appears, CI labels
    tl.to('#ds-step', { opacity: 1, duration: 0.1 })
      .call(() => { document.getElementById('ds-step').textContent = 'Sahne 1 — Ürün Tanımlama: Parçalar ve CI Kodları'; })
      .to('#ds-drone', { opacity: 1, duration: 1, ease: 'power2.out' })
      .to('#ds-ci-labels', { opacity: 1, duration: 0.8 }, '+=0.3')
      .to('#ds-badge1', { opacity: 1, duration: 0.5 }, '+=0.2')
      .to('#ds-badge1b', { opacity: 1, duration: 0.5 }, '+=0.1');

    // Scene 2: Baseline seal
    tl.call(() => { document.getElementById('ds-step').textContent = 'Sahne 2 — Baseline Mühürleme: v1.0 Onaylandı'; }, null, '+=1')
      .to(['#ds-badge1','#ds-badge1b'], { opacity: 0, duration: 0.3 })
      .to('#ds-baseline', { opacity: 1, duration: 0.8, ease: 'back.out(1.4)' })
      .to('#ds-badge2', { opacity: 1, duration: 0.5 }, '+=0.2');

    // Scene 3: Motor change
    tl.call(() => { document.getElementById('ds-step').textContent = 'Sahne 3 — Değişiklik! Motor Yükseltmesi'; }, null, '+=1')
      .to(['#ds-baseline','#ds-badge2'], { opacity: 0, duration: 0.3 })
      .to('#ds-motor-flash', { opacity: 1, duration: 0.3 })
      .to('#ds-motor-flash', { opacity: 0.3, duration: 0.3, repeat: 3, yoyo: true })
      .to('#ds-changelog', { opacity: 1, duration: 0.6 })
      .to('#ds-badge3', { opacity: 1, duration: 0.5 }, '+=0.2');

    // Scene 4: Documentation
    tl.call(() => { document.getElementById('ds-step').textContent = 'Sahne 4 — Dokümantasyon: Tüm Bilgiler Kayıt Altında'; }, null, '+=1')
      .to(['#ds-motor-flash','#ds-changelog','#ds-badge3'], { opacity: 0, duration: 0.3 })
      .to('#ds-docs', { opacity: 1, duration: 0.6 })
      .to('#ds-badge4', { opacity: 1, duration: 0.5 }, '+=0.2');

    // Summary
    tl.call(() => { document.getElementById('ds-step').textContent = 'Özet — Tüm Terimler Bir Arada'; }, null, '+=1')
      .to('#ds-summary', { opacity: 1, duration: 0.8 });
  },

  _resetDroneStory() {
    const tl = gsap.getById('drone-story');
    if (tl) { tl.pause(); tl.seek(0); tl.kill(); }
    const ids = ['#ds-step','#ds-drone','#ds-ci-labels','#ds-badge1','#ds-badge1b',
      '#ds-baseline','#ds-badge2','#ds-motor-flash','#ds-changelog','#ds-badge3',
      '#ds-docs','#ds-badge4','#ds-summary'];
    gsap.set(ids, { opacity: 0 });
  },

  /* ═══════════════════════════════════════
     DRONE — 3-Scene Lifecycle Animation
     ═══════════════════════════════════════ */
  createDroneLifecycleAnimation(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div class="animation-scene reveal">
        <div class="animation-scene__header">
          <span class="animation-scene__title">⚙️ Konfigürasyon Terimleri — Adım Adım Animasyon</span>
          <div class="animation-scene__controls">
            <button class="animation-scene__btn" id="${containerId}-play" title="Oynat">▶</button>
            <button class="animation-scene__btn" id="${containerId}-reset" title="Sıfırla">↺</button>
          </div>
        </div>
        <div class="animation-scene__canvas" style="min-height:520px;">
          ${this._buildTermsAnimSVG()}
        </div>
      </div>
    `;

    let isPlaying = false;
    const playBtn = document.getElementById(`${containerId}-play`);
    const resetBtn = document.getElementById(`${containerId}-reset`);
    playBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      playBtn.textContent = isPlaying ? '⏸' : '▶';
      playBtn.classList.toggle('active', isPlaying);
      if (isPlaying) this._startTermsAnim();
      else { const tl = gsap.getById('terms-anim'); if(tl) tl.pause(); }
    });
    resetBtn.addEventListener('click', () => {
      isPlaying = false;
      playBtn.textContent = '▶';
      playBtn.classList.remove('active');
      this._resetTermsAnim();
    });
  },

  _buildTermsAnimSVG() {
    return `
    <svg viewBox="0 0 700 500" xmlns="http://www.w3.org/2000/svg" id="terms-svg">
      <defs>
        <pattern id="ta-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.02)" stroke-width="0.5"/>
        </pattern>
      </defs>
      <rect width="700" height="500" fill="url(#ta-grid)"/>

      <!-- ═══ STEP 1: Product appears + Configuration (3.1) + CI (3.3) ═══ -->
      <g id="ta-step1" opacity="0">
        <!-- Product box -->
        <rect id="ta-product" x="80" y="60" width="160" height="90" rx="8" fill="#1a1a1a" stroke="#555" stroke-width="1.5"/>
        <text x="160" y="95" text-anchor="middle" font-size="12" fill="#999" font-family="monospace">ÜRÜN</text>
        <text x="160" y="115" text-anchor="middle" font-size="8" fill="#555">Fonksiyonel + Fiziksel</text>
        <text x="160" y="130" text-anchor="middle" font-size="8" fill="#555">Özellikler</text>
      </g>

      <!-- CI Label on product -->
      <g id="ta-ci-label" opacity="0">
        <rect x="250" y="72" width="100" height="26" rx="4" fill="#111" stroke="#666" stroke-width="1"/>
        <text x="300" y="89" text-anchor="middle" font-size="9" fill="#ccc" font-family="monospace">CI-DRN-001</text>
      </g>

      <!-- Arrow from product to CI -->
      <line id="ta-arrow1" x1="240" y1="85" x2="248" y2="85" stroke="#555" stroke-width="1" marker-end="url(#ta-arrowhead)" opacity="0"/>

      <!-- 3.1 + 3.3 badges -->
      <g id="ta-badge-31-33" opacity="0">
        <rect x="360" y="60" width="190" height="24" rx="4" fill="#111" stroke="#444" stroke-width="0.8"/>
        <text x="370" y="76" font-size="9" fill="#888" font-weight="bold">3.1</text>
        <text x="395" y="76" font-size="8" fill="#666">Configuration</text>
        <rect x="360" y="92" width="190" height="24" rx="4" fill="#111" stroke="#444" stroke-width="0.8"/>
        <text x="370" y="108" font-size="9" fill="#888" font-weight="bold">3.3</text>
        <text x="395" y="108" font-size="8" fill="#666">Configuration Item (CI)</text>
      </g>

      <!-- ═══ STEP 2: Version v1.0 + Baseline (3.2) ═══ -->
      <g id="ta-step2" opacity="0">
        <!-- Version badge -->
        <rect id="ta-v10-box" x="100" y="175" width="80" height="28" rx="5" fill="#1a1a1a" stroke="#555" stroke-width="1.5"/>
        <text id="ta-v10-text" x="140" y="194" text-anchor="middle" font-size="12" fill="#ccc" font-family="monospace" font-weight="bold">v1.0</text>
      </g>

      <!-- Baseline seal -->
      <g id="ta-baseline" opacity="0">
        <!-- Arrow -->
        <line x1="185" y1="189" x2="218" y2="189" stroke="#555" stroke-width="1"/>
        <polygon points="218,186 224,189 218,192" fill="#555"/>
        <!-- Seal -->
        <rect x="225" y="170" width="150" height="38" rx="4" fill="none" stroke="#777" stroke-width="1.5" stroke-dasharray="5 3"/>
        <text x="300" y="186" text-anchor="middle" font-size="10" fill="#aaa" font-family="monospace" font-weight="bold">BASELINE v1.0</text>
        <text x="300" y="200" text-anchor="middle" font-size="8" fill="#666" font-family="monospace">STATUS: APPROVED ✓</text>
      </g>

      <!-- 3.2 badge -->
      <g id="ta-badge-32" opacity="0">
        <rect x="400" y="175" width="190" height="24" rx="4" fill="#111" stroke="#444" stroke-width="0.8"/>
        <text x="410" y="191" font-size="9" fill="#888" font-weight="bold">3.2</text>
        <text x="435" y="191" font-size="8" fill="#666">Configuration Baseline</text>
      </g>

      <!-- ═══ STEP 3: Change → v1.0 crossed → v1.1 + Status Accounting (3.4) ═══ -->
      <!-- Strikethrough on v1.0 -->
      <line id="ta-v10-strike" x1="105" y1="189" x2="175" y2="189" stroke="#cc4444" stroke-width="2" opacity="0"/>

      <!-- v1.1 badge -->
      <g id="ta-v11" opacity="0">
        <rect x="100" y="240" width="80" height="28" rx="5" fill="#1a1a1a" stroke="#888" stroke-width="1.5"/>
        <text x="140" y="259" text-anchor="middle" font-size="12" fill="#fff" font-family="monospace" font-weight="bold">v1.1</text>
        <!-- Arrow down -->
        <line x1="140" y1="203" x2="140" y2="235" stroke="#555" stroke-width="1"/>
        <polygon points="137,235 140,241 143,235" fill="#555"/>
      </g>

      <!-- Change log panel -->
      <g id="ta-changelog" opacity="0">
        <line x1="185" y1="254" x2="218" y2="254" stroke="#555" stroke-width="1"/>
        <polygon points="218,251 224,254 218,257" fill="#555"/>
        <rect x="225" y="228" width="190" height="55" rx="4" fill="#0d0d0d" stroke="#444" stroke-width="1"/>
        <text x="235" y="244" font-size="8" fill="#888" font-family="monospace">Değişiklik Kaydı:</text>
        <text x="235" y="258" font-size="7" fill="#666" font-family="monospace">Tarih: 2026-04-05</text>
        <text x="235" y="270" font-size="7" fill="#666" font-family="monospace">Değiştiren: M. D. Demir</text>
        <text x="235" y="282" font-size="7" fill="#666" font-family="monospace">Sebep: Motor yükseltmesi</text>
      </g>

      <!-- 3.4 badge -->
      <g id="ta-badge-34" opacity="0">
        <rect x="440" y="247" width="220" height="24" rx="4" fill="#111" stroke="#444" stroke-width="0.8"/>
        <text x="450" y="263" font-size="9" fill="#888" font-weight="bold">3.4</text>
        <text x="475" y="263" font-size="8" fill="#666">Configuration Status Accounting</text>
      </g>

      <!-- ═══ STEP 4: v1.2 Plan + Config Information (3.5) ═══ -->
      <g id="ta-v12-plan" opacity="0">
        <!-- Arrow down from v1.1 -->
        <line x1="140" y1="268" x2="140" y2="310" stroke="#555" stroke-width="1"/>
        <polygon points="137,310 140,316 143,310" fill="#555"/>
        <!-- v1.2 badge -->
        <rect x="100" y="320" width="80" height="28" rx="5" fill="#1a1a1a" stroke="#555" stroke-width="1" stroke-dasharray="4 2"/>
        <text x="140" y="339" text-anchor="middle" font-size="12" fill="#888" font-family="monospace">v1.2</text>
        <text x="140" y="360" text-anchor="middle" font-size="7" fill="#555">(Planlanan)</text>
      </g>

      <!-- Document icon -->
      <g id="ta-doc" opacity="0">
        <line x1="185" y1="334" x2="218" y2="334" stroke="#555" stroke-width="1"/>
        <polygon points="218,331 224,334 218,337" fill="#555"/>
        <!-- Document -->
        <rect x="228" y="312" width="100" height="56" rx="3" fill="#0d0d0d" stroke="#444" stroke-width="1"/>
        <rect x="236" y="320" width="40" height="3" rx="1" fill="#333"/>
        <rect x="236" y="328" width="70" height="2" rx="1" fill="#222"/>
        <rect x="236" y="334" width="55" height="2" rx="1" fill="#222"/>
        <rect x="236" y="340" width="65" height="2" rx="1" fill="#222"/>
        <rect x="236" y="346" width="45" height="2" rx="1" fill="#222"/>
        <rect x="236" y="352" width="60" height="2" rx="1" fill="#222"/>
        <text x="278" y="370" text-anchor="middle" font-size="7" fill="#555">Tasarım Dokümanı</text>
      </g>

      <!-- 3.5 badge -->
      <g id="ta-badge-35" opacity="0">
        <rect x="440" y="326" width="220" height="24" rx="4" fill="#111" stroke="#444" stroke-width="0.8"/>
        <text x="450" y="342" font-size="9" fill="#888" font-weight="bold">3.5</text>
        <text x="475" y="342" font-size="8" fill="#666">Configuration Information</text>
      </g>

      <!-- ═══ BOTTOM: Summary arrows showing all terms ═══ -->
      <g id="ta-summary" opacity="0">
        <line x1="50" y1="420" x2="650" y2="420" stroke="#333" stroke-width="1"/>
        <rect x="30" y="435" width="120" height="20" rx="3" fill="#111" stroke="#444"/>
        <text x="90" y="449" text-anchor="middle" font-size="7" fill="#888" font-weight="bold">3.1 Configuration</text>
        <rect x="160" y="435" width="120" height="20" rx="3" fill="#111" stroke="#444"/>
        <text x="220" y="449" text-anchor="middle" font-size="7" fill="#888" font-weight="bold">3.2 Baseline</text>
        <rect x="290" y="435" width="80" height="20" rx="3" fill="#111" stroke="#444"/>
        <text x="330" y="449" text-anchor="middle" font-size="7" fill="#888" font-weight="bold">3.3 CI</text>
        <rect x="380" y="435" width="140" height="20" rx="3" fill="#111" stroke="#444"/>
        <text x="450" y="449" text-anchor="middle" font-size="7" fill="#888" font-weight="bold">3.4 Status Accounting</text>
        <rect x="530" y="435" width="140" height="20" rx="3" fill="#111" stroke="#444"/>
        <text x="600" y="449" text-anchor="middle" font-size="7" fill="#888" font-weight="bold">3.5 Config Information</text>
        <text x="350" y="480" text-anchor="middle" font-size="9" fill="#555" font-family="monospace">ISO 10007:2017 — Madde 3: Terimler ve Tarifler</text>
      </g>

      <!-- Current step indicator -->
      <text id="ta-step-label" x="350" y="15" text-anchor="middle" font-size="11" fill="#777" opacity="0" font-weight="600"></text>

      <!-- Arrow marker definition -->
      <defs>
        <marker id="ta-arrowhead" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <polygon points="0,0 6,3 0,6" fill="#555"/>
        </marker>
      </defs>
    </svg>`;
  },

  _startTermsAnim() {
    if (typeof gsap === 'undefined') return;
    const tl = gsap.timeline({ id: 'terms-anim' });

    // Step 1: Product + Configuration (3.1) + CI (3.3)
    tl.to('#ta-step-label', { opacity: 1, duration: 0.1 })
      .call(() => { document.getElementById('ta-step-label').textContent = 'Adım 1 — Ürün ve Konfigürasyon Tanımlama'; })
      .to('#ta-step1', { opacity: 1, duration: 0.6, ease: 'power2.out' })
      .to('#ta-ci-label', { opacity: 1, duration: 0.4 }, '+=0.3')
      .to('#ta-arrow1', { opacity: 1, duration: 0.3 }, '<')
      .to('#ta-badge-31-33', { opacity: 1, duration: 0.5 }, '+=0.2');

    // Step 2: v1.0 + Baseline (3.2)
    tl.call(() => { document.getElementById('ta-step-label').textContent = 'Adım 2 — v1.0 Onayı ve Baseline Mühürleme'; }, null, '+=0.8')
      .to('#ta-step2', { opacity: 1, duration: 0.5 })
      .to('#ta-baseline', { opacity: 1, duration: 0.6, ease: 'back.out(1.4)' }, '+=0.3')
      .to('#ta-badge-32', { opacity: 1, duration: 0.4 }, '+=0.2');

    // Step 3: Change → v1.0 crossed → v1.1 + Status Accounting (3.4)
    tl.call(() => { document.getElementById('ta-step-label').textContent = 'Adım 3 — Değişiklik! v1.0 → v1.1'; }, null, '+=0.8')
      .to('#ta-v10-strike', { opacity: 1, duration: 0.4, ease: 'power2.in' })
      .to('#ta-v11', { opacity: 1, duration: 0.5 }, '+=0.2')
      .to('#ta-changelog', { opacity: 1, duration: 0.5 }, '+=0.2')
      .to('#ta-badge-34', { opacity: 1, duration: 0.4 }, '+=0.2');

    // Step 4: v1.2 Plan + Config Information (3.5)
    tl.call(() => { document.getElementById('ta-step-label').textContent = 'Adım 4 — Gelecek Planı: v1.2 Dokümanı'; }, null, '+=0.8')
      .to('#ta-v12-plan', { opacity: 1, duration: 0.5 })
      .to('#ta-doc', { opacity: 1, duration: 0.5 }, '+=0.2')
      .to('#ta-badge-35', { opacity: 1, duration: 0.4 }, '+=0.2');

    // Summary
    tl.call(() => { document.getElementById('ta-step-label').textContent = 'Özet — Tüm Terimler Bir Arada'; }, null, '+=0.8')
      .to('#ta-summary', { opacity: 1, duration: 0.8, ease: 'power2.out' });
  },

  _resetTermsAnim() {
    const tl = gsap.getById('terms-anim');
    if (tl) { tl.pause(); tl.seek(0); tl.kill(); }
    const ids = ['#ta-step1','#ta-ci-label','#ta-arrow1','#ta-badge-31-33',
      '#ta-step2','#ta-baseline','#ta-badge-32',
      '#ta-v10-strike','#ta-v11','#ta-changelog','#ta-badge-34',
      '#ta-v12-plan','#ta-doc','#ta-badge-35','#ta-summary','#ta-step-label'];
    gsap.set(ids, { opacity: 0 });
  },

  /* ─── Coffee Machine Illustration ─── */
  createCoffeeMachine(containerId, illustrationData) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const svg = this._buildCoffeeMachineSVG();

    container.innerHTML = `
      <div class="illustration-container reveal">
        <div class="illustration-container__title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
          </svg>
          ${illustrationData.title}
        </div>
        <div class="illustration-container__subtitle">${illustrationData.subtitle}</div>
        <div class="illustration" id="${containerId}-svg">${svg}</div>
        <div class="part-info" id="${containerId}-tooltip">
          <div class="part-info__name"></div>
          <div class="part-info__ci"></div>
          <div class="part-info__desc"></div>
        </div>
        <div class="diagram-legend" id="${containerId}-legend"></div>
      </div>
    `;

    // Setup interactions
    this._setupIllustrationInteractions(containerId, illustrationData);
    this._buildLegend(containerId, illustrationData.parts);
  },

  _buildCoffeeMachineSVG() {
    return `
    <svg viewBox="0 0 500 520" xmlns="http://www.w3.org/2000/svg">
      <!-- Background grid -->
      <defs>
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.03)" stroke-width="0.5"/>
        </pattern>
        <linearGradient id="steamGrad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="rgba(200,200,200,0.4)"/>
          <stop offset="100%" stop-color="rgba(200,200,200,0)"/>
        </linearGradient>
        <linearGradient id="coffeeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4a3728"/>
          <stop offset="100%" stop-color="#2d1f14"/>
        </linearGradient>
        <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(120,160,200,0.3)"/>
          <stop offset="100%" stop-color="rgba(80,120,160,0.15)"/>
        </linearGradient>
        <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#2a2a2a"/>
          <stop offset="100%" stop-color="#1a1a1a"/>
        </linearGradient>
      </defs>
      <rect width="500" height="520" fill="url(#grid)"/>

      <!-- ═══ MAIN BODY (Housing) ═══ -->
      <g class="illustration-part" data-part="housing">
        <rect x="130" y="60" width="240" height="380" rx="12" fill="url(#bodyGrad)" stroke="#3a3a3a" stroke-width="1.5"/>
        <!-- Front panel inset -->
        <rect x="145" y="75" width="210" height="350" rx="6" fill="#161616" stroke="#2a2a2a" stroke-width="1"/>
        <!-- Brand area -->
        <rect x="195" y="85" width="110" height="20" rx="3" fill="#1e1e1e"/>
        <text x="250" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" fill="#555" letter-spacing="3">COFFEE PRO</text>
      </g>

      <!-- ═══ BEAN HOPPER ═══ -->
      <g class="illustration-part" data-part="bean-hopper">
        <!-- Hopper body (trapezoid-ish) -->
        <path d="M200,60 L300,60 L280,20 Q250,8 220,20 Z" fill="#222" stroke="#3a3a3a" stroke-width="1.5"/>
        <!-- Lid -->
        <path d="M218,20 Q250,6 282,20" fill="none" stroke="#444" stroke-width="2" stroke-linecap="round"/>
        <!-- Beans (small circles) -->
        <circle cx="235" cy="38" r="4" fill="#3d2b1f" opacity="0.8"/>
        <circle cx="250" cy="32" r="4.5" fill="#4a3322" opacity="0.8"/>
        <circle cx="265" cy="40" r="3.5" fill="#3d2b1f" opacity="0.8"/>
        <circle cx="245" cy="48" r="3" fill="#4a3322" opacity="0.7"/>
        <circle cx="258" cy="50" r="4" fill="#3d2b1f" opacity="0.7"/>
        <circle cx="240" cy="42" r="2.5" fill="#4a3322" opacity="0.6"/>
      </g>

      <!-- ═══ WATER TANK ═══ -->
      <g class="illustration-part" data-part="water-tank">
        <rect x="375" y="80" width="55" height="180" rx="6" fill="#181818" stroke="#333" stroke-width="1.5"/>
        <!-- Water level -->
        <rect x="380" y="120" width="45" height="135" rx="3" fill="url(#waterGrad)"/>
        <!-- Level markers -->
        <line x1="378" y1="140" x2="373" y2="140" stroke="#444" stroke-width="1"/>
        <line x1="378" y1="180" x2="373" y2="180" stroke="#444" stroke-width="1"/>
        <line x1="378" y1="220" x2="373" y2="220" stroke="#444" stroke-width="1"/>
        <text x="370" y="143" text-anchor="end" font-size="7" fill="#555">MAX</text>
        <text x="370" y="223" text-anchor="end" font-size="7" fill="#555">MIN</text>
        <!-- Tank cap -->
        <rect x="380" y="78" width="45" height="8" rx="3" fill="#2a2a2a" stroke="#3a3a3a" stroke-width="1"/>
      </g>

      <!-- ═══ GRINDER ═══ -->
      <g class="illustration-part" data-part="grinder">
        <rect x="195" y="115" width="110" height="50" rx="4" fill="#1a1a1a" stroke="#2a2a2a" stroke-width="1"/>
        <!-- Burr representation -->
        <circle cx="250" cy="140" r="15" fill="none" stroke="#333" stroke-width="1.5"/>
        <circle cx="250" cy="140" r="8" fill="none" stroke="#333" stroke-width="1"/>
        <!-- Gear teeth -->
        <line x1="250" y1="125" x2="250" y2="129" stroke="#444" stroke-width="1"/>
        <line x1="265" y1="140" x2="261" y2="140" stroke="#444" stroke-width="1"/>
        <line x1="250" y1="155" x2="250" y2="151" stroke="#444" stroke-width="1"/>
        <line x1="235" y1="140" x2="239" y2="140" stroke="#444" stroke-width="1"/>
        <!-- Grind setting -->
        <rect x="310" y="130" width="30" height="20" rx="3" fill="#1e1e1e" stroke="#2a2a2a" stroke-width="1"/>
        <text x="325" y="143" text-anchor="middle" font-size="7" fill="#666">FINE</text>
      </g>

      <!-- ═══ BREW GROUP ═══ -->
      <g class="illustration-part" data-part="brew-group">
        <rect x="185" y="175" width="130" height="80" rx="6" fill="#151515" stroke="#2a2a2a" stroke-width="1.5"/>
        <!-- Internal mechanism -->
        <rect x="200" y="190" width="100" height="50" rx="3" fill="#111" stroke="#222" stroke-width="1"/>
        <!-- Pressure gauge -->
        <circle cx="325" cy="215" r="12" fill="#1a1a1a" stroke="#333" stroke-width="1"/>
        <text x="325" y="218" text-anchor="middle" font-size="7" fill="#666">BAR</text>
        <line x1="325" y1="208" x2="328" y2="215" stroke="#888" stroke-width="1" stroke-linecap="round"/>
        <!-- Coffee outlet -->
        <rect x="235" y="255" width="30" height="8" rx="2" fill="#222" stroke="#333" stroke-width="1"/>
        <!-- Drip nozzles -->
        <rect x="240" y="263" width="8" height="12" rx="2" fill="#1a1a1a" stroke="#2a2a2a" stroke-width="0.8"/>
        <rect x="252" y="263" width="8" height="12" rx="2" fill="#1a1a1a" stroke="#2a2a2a" stroke-width="0.8"/>
      </g>

      <!-- ═══ CONTROL PANEL ═══ -->
      <g class="illustration-part" data-part="control-panel">
        <rect x="160" y="290" width="180" height="65" rx="6" fill="#181818" stroke="#2a2a2a" stroke-width="1.5"/>
        <!-- Screen -->
        <rect x="175" y="300" width="80" height="30" rx="3" fill="#0a0a0a" stroke="#222" stroke-width="1"/>
        <text x="215" y="318" text-anchor="middle" font-family="monospace" font-size="9" fill="#4a4a4a">READY</text>
        <!-- Buttons -->
        <circle cx="280" cy="310" r="8" fill="#1e1e1e" stroke="#333" stroke-width="1"/>
        <circle cx="300" cy="310" r="8" fill="#1e1e1e" stroke="#333" stroke-width="1"/>
        <circle cx="320" cy="310" r="8" fill="#1e1e1e" stroke="#333" stroke-width="1"/>
        <!-- Button icons -->
        <text x="280" y="313" text-anchor="middle" font-size="8" fill="#666">☕</text>
        <text x="300" y="313" text-anchor="middle" font-size="8" fill="#666">🔥</text>
        <text x="320" y="313" text-anchor="middle" font-size="8" fill="#666">⚡</text>
        <!-- LED indicator -->
        <circle cx="175" cy="345" r="3" fill="#2a5a2a" class="led-light"/>
        <text x="185" y="348" font-size="7" fill="#444">PWR</text>
      </g>

      <!-- ═══ DRIP TRAY ═══ -->
      <g class="illustration-part" data-part="drip-tray">
        <rect x="150" y="420" width="200" height="20" rx="4" fill="#1e1e1e" stroke="#2a2a2a" stroke-width="1.5"/>
        <!-- Grill pattern -->
        <line x1="170" y1="424" x2="170" y2="436" stroke="#2a2a2a" stroke-width="0.8"/>
        <line x1="190" y1="424" x2="190" y2="436" stroke="#2a2a2a" stroke-width="0.8"/>
        <line x1="210" y1="424" x2="210" y2="436" stroke="#2a2a2a" stroke-width="0.8"/>
        <line x1="230" y1="424" x2="230" y2="436" stroke="#2a2a2a" stroke-width="0.8"/>
        <line x1="250" y1="424" x2="250" y2="436" stroke="#2a2a2a" stroke-width="0.8"/>
        <line x1="270" y1="424" x2="270" y2="436" stroke="#2a2a2a" stroke-width="0.8"/>
        <line x1="290" y1="424" x2="290" y2="436" stroke="#2a2a2a" stroke-width="0.8"/>
        <line x1="310" y1="424" x2="310" y2="436" stroke="#2a2a2a" stroke-width="0.8"/>
        <line x1="330" y1="424" x2="330" y2="436" stroke="#2a2a2a" stroke-width="0.8"/>
        <!-- Tray base -->
        <rect x="140" y="440" width="220" height="12" rx="3" fill="#161616" stroke="#2a2a2a" stroke-width="1"/>
      </g>

      <!-- ═══ CUP ═══ -->
      <g class="cup-group">
        <!-- Cup -->
        <path d="M220,370 L220,410 Q220,420 230,420 L270,420 Q280,420 280,410 L280,370 Z" fill="#2a2a2a" stroke="#444" stroke-width="1.2"/>
        <!-- Cup handle -->
        <path d="M280,380 Q300,380 300,395 Q300,410 280,410" fill="none" stroke="#444" stroke-width="1.5"/>
        <!-- Coffee in cup -->
        <rect x="224" y="385" width="52" height="32" rx="2" fill="url(#coffeeGrad)" opacity="0.9"/>
        <!-- Coffee surface highlight -->
        <ellipse cx="250" cy="386" rx="24" ry="3" fill="#5a4030" opacity="0.6"/>
      </g>

      <!-- ═══ STEAM ANIMATION ═══ -->
      <g class="steam-group">
        <path class="steam-particle" d="M240,368 Q237,358 242,348" fill="none" stroke="url(#steamGrad)" stroke-width="1.5" stroke-linecap="round" opacity="0"/>
        <path class="steam-particle" d="M250,365 Q253,355 248,345" fill="none" stroke="url(#steamGrad)" stroke-width="1.5" stroke-linecap="round" opacity="0"/>
        <path class="steam-particle" d="M260,368 Q257,356 262,346" fill="none" stroke="url(#steamGrad)" stroke-width="1.5" stroke-linecap="round" opacity="0"/>
      </g>

      <!-- ═══ COFFEE DRIP ANIMATION ═══ -->
      <g class="drip-group">
        <circle class="coffee-drip" cx="244" cy="275" r="2" fill="#3d2b1f" opacity="0"/>
        <circle class="coffee-drip" cx="256" cy="275" r="2" fill="#3d2b1f" opacity="0"/>
      </g>

      <!-- ═══ LABEL LINES ═══ -->
      <!-- Housing label -->
      <line class="label-line" x1="130" y1="250" x2="80" y2="250"/>
      <text x="75" y="247" text-anchor="end" font-size="9" fill="#555">Ana Gövde</text>
      <text x="75" y="259" text-anchor="end" font-family="monospace" font-size="7" fill="#444">CM-KM-001</text>

      <!-- Bean Hopper label -->
      <line class="label-line" x1="220" y1="20" x2="100" y2="20"/>
      <text x="95" y="17" text-anchor="end" font-size="9" fill="#555">Kahve Haznesi</text>
      <text x="95" y="29" text-anchor="end" font-family="monospace" font-size="7" fill="#444">CM-KM-003</text>

      <!-- Water Tank label -->
      <line class="label-line" x1="430" y1="160" x2="465" y2="160"/>
      <text x="470" y="157" font-size="9" fill="#555">Su Tankı</text>
      <text x="470" y="169" font-family="monospace" font-size="7" fill="#444">CM-KM-002</text>

      <!-- Grinder label -->
      <line class="label-line" x1="195" y1="140" x2="80" y2="140"/>
      <text x="75" y="137" text-anchor="end" font-size="9" fill="#555">Öğütücü</text>
      <text x="75" y="149" text-anchor="end" font-family="monospace" font-size="7" fill="#444">CM-KM-004</text>

      <!-- Brew Group label -->
      <line class="label-line" x1="315" y1="215" x2="445" y2="280"/>
      <text x="448" y="277" font-size="9" fill="#555">Demleme Grubu</text>
      <text x="448" y="289" font-family="monospace" font-size="7" fill="#444">CM-KM-005</text>

      <!-- Control Panel label -->
      <line class="label-line" x1="160" y1="320" x2="60" y2="340"/>
      <text x="55" y="337" text-anchor="end" font-size="9" fill="#555">Kontrol Paneli</text>
      <text x="55" y="349" text-anchor="end" font-family="monospace" font-size="7" fill="#444">CM-KM-006</text>

      <!-- Drip Tray label -->
      <line class="label-line" x1="350" y1="435" x2="445" y2="435"/>
      <text x="448" y="432" font-size="9" fill="#555">Damlama Tablası</text>
      <text x="448" y="444" font-family="monospace" font-size="7" fill="#444">CM-KM-007</text>
    </svg>`;
  },

  _setupIllustrationInteractions(containerId, data) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const tooltip = container.querySelector('.part-info');
    const parts = container.querySelectorAll('.illustration-part');

    parts.forEach(part => {
      const partId = part.getAttribute('data-part');
      const partData = data.parts.find(p => p.id === partId);
      if (!partData) return;

      part.addEventListener('mouseenter', (e) => {
        tooltip.querySelector('.part-info__name').textContent = partData.name;
        tooltip.querySelector('.part-info__ci').textContent = partData.ci;
        tooltip.querySelector('.part-info__desc').textContent = partData.desc;

        const rect = container.getBoundingClientRect();
        const partRect = part.getBoundingClientRect();
        tooltip.style.left = (partRect.left - rect.left + partRect.width / 2 - 140) + 'px';
        tooltip.style.top = (partRect.top - rect.top - 10) + 'px';
        tooltip.classList.add('visible');
        part.classList.add('highlighted');
      });

      part.addEventListener('mouseleave', () => {
        tooltip.classList.remove('visible');
        part.classList.remove('highlighted');
      });
    });
  },

  _buildLegend(containerId, parts) {
    const container = document.getElementById(containerId);
    const legendEl = container.querySelector('.diagram-legend');
    if (!legendEl) return;

    legendEl.innerHTML = parts.map(p => `
      <div class="diagram-legend__item" data-part="${p.id}">
        <div class="diagram-legend__color" style="background: #333;"></div>
        <span>${p.ci}: ${p.name}</span>
      </div>
    `).join('');

    // Click to highlight
    legendEl.querySelectorAll('.diagram-legend__item').forEach(item => {
      item.addEventListener('click', () => {
        const partId = item.getAttribute('data-part');
        const svgPart = container.querySelector(`[data-part="${partId}"]`);

        // Toggle
        const isActive = item.classList.contains('active');
        legendEl.querySelectorAll('.diagram-legend__item').forEach(i => i.classList.remove('active'));
        container.querySelectorAll('.illustration-part').forEach(p => p.classList.remove('highlighted'));

        if (!isActive) {
          item.classList.add('active');
          if (svgPart) svgPart.classList.add('highlighted');
        }
      });
    });
  },

  /* ─── Coffee Brewing Animation Scene ─── */
  createBrewingAnimation(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let isPlaying = false;
    let animationInterval = null;

    container.innerHTML = `
      <div class="animation-scene reveal">
        <div class="animation-scene__header">
          <span class="animation-scene__title">☕ Kahve Demleme Süreci — Canlı Animasyon</span>
          <div class="animation-scene__controls">
            <button class="animation-scene__btn" id="${containerId}-play" title="Oynat / Durdur">▶</button>
            <button class="animation-scene__btn" id="${containerId}-reset" title="Sıfırla">↺</button>
          </div>
        </div>
        <div class="animation-scene__canvas">
          ${this._buildBrewingAnimSVG()}
        </div>
      </div>
    `;

    const playBtn = document.getElementById(`${containerId}-play`);
    const resetBtn = document.getElementById(`${containerId}-reset`);

    playBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      playBtn.textContent = isPlaying ? '⏸' : '▶';
      playBtn.classList.toggle('active', isPlaying);

      if (isPlaying) {
        this._startBrewingAnimation(containerId);
      } else {
        this._pauseBrewingAnimation(containerId);
      }
    });

    resetBtn.addEventListener('click', () => {
      isPlaying = false;
      playBtn.textContent = '▶';
      playBtn.classList.remove('active');
      this._resetBrewingAnimation(containerId);
    });
  },

  _buildBrewingAnimSVG() {
    return `
    <svg viewBox="0 0 400 380" xmlns="http://www.w3.org/2000/svg" id="brewing-svg">
      <defs>
        <linearGradient id="brewSteamGrad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="rgba(200,200,200,0.5)"/>
          <stop offset="100%" stop-color="rgba(200,200,200,0)"/>
        </linearGradient>
      </defs>

      <!-- Machine body simplified -->
      <rect x="100" y="30" width="200" height="280" rx="10" fill="#1a1a1a" stroke="#333" stroke-width="1.5"/>
      <rect x="112" y="42" width="176" height="256" rx="5" fill="#111" stroke="#222" stroke-width="0.8"/>

      <!-- Water indicator -->
      <rect x="310" y="50" width="35" height="120" rx="4" fill="#151515" stroke="#333" stroke-width="1"/>
      <rect id="brew-water" x="314" y="60" width="27" height="106" rx="2" fill="rgba(100,140,200,0.2)"/>

      <!-- Water flow path -->
      <path id="brew-water-flow" d="M310,110 L290,110 L290,150 L220,150" fill="none" stroke="rgba(100,140,200,0.3)" stroke-width="2" stroke-dasharray="6 4" opacity="0"/>

      <!-- Grinder area -->
      <rect x="150" y="60" width="100" height="35" rx="3" fill="#161616" stroke="#2a2a2a" stroke-width="1"/>
      <text x="200" y="82" text-anchor="middle" font-size="9" fill="#444">GRINDER</text>
      <circle id="brew-grinder-wheel" cx="200" cy="75" r="10" fill="none" stroke="#333" stroke-width="1"/>

      <!-- Brew group -->
      <rect x="145" y="110" width="110" height="60" rx="4" fill="#151515" stroke="#2a2a2a" stroke-width="1"/>
      <text x="200" y="145" text-anchor="middle" font-size="9" fill="#444">BREW GROUP</text>

      <!-- Pressure gauge -->
      <circle x="265" y="140" r="15" cx="270" cy="140" fill="#1a1a1a" stroke="#333" stroke-width="1"/>
      <text x="270" y="143" text-anchor="middle" font-size="7" fill="#555">0 bar</text>
      <line id="brew-pressure-needle" x1="270" y1="145" x2="270" y2="133" stroke="#666" stroke-width="1" stroke-linecap="round"/>

      <!-- Coffee output -->
      <rect x="185" y="170" width="30" height="6" rx="1" fill="#222"/>
      <rect x="192" y="176" width="6" height="10" rx="1" fill="#1a1a1a" stroke="#2a2a2a" stroke-width="0.5"/>
      <rect x="202" y="176" width="6" height="10" rx="1" fill="#1a1a1a" stroke="#2a2a2a" stroke-width="0.5"/>

      <!-- Coffee drips -->
      <circle id="brew-drip-1" cx="195" cy="190" r="1.5" fill="#3d2b1f" opacity="0"/>
      <circle id="brew-drip-2" cx="205" cy="190" r="1.5" fill="#3d2b1f" opacity="0"/>

      <!-- Cup -->
      <path d="M170,280 L170,320 Q170,335 182,335 L218,335 Q230,335 230,320 L230,280 Z" fill="#2a2a2a" stroke="#444" stroke-width="1.2"/>
      <path d="M230,290 Q248,290 248,305 Q248,320 230,320" fill="none" stroke="#444" stroke-width="1.5"/>
      
      <!-- Coffee level in cup -->
      <rect id="brew-coffee-level" x="174" y="330" width="52" height="0" rx="2" fill="url(#coffeeGrad)" opacity="0.9"/>

      <!-- Steam in cup -->
      <g id="brew-steam-group" opacity="0">
        <path class="steam-particle" d="M190,278 Q187,268 192,258" fill="none" stroke="url(#brewSteamGrad)" stroke-width="1.5" stroke-linecap="round"/>
        <path class="steam-particle" d="M200,275 Q203,265 198,255" fill="none" stroke="url(#brewSteamGrad)" stroke-width="1.5" stroke-linecap="round"/>
        <path class="steam-particle" d="M210,278 Q207,266 212,256" fill="none" stroke="url(#brewSteamGrad)" stroke-width="1.5" stroke-linecap="round"/>
      </g>

      <!-- Status display -->
      <rect x="140" y="225" width="120" height="30" rx="3" fill="#0a0a0a" stroke="#222" stroke-width="1"/>
      <text id="brew-status" x="200" y="244" text-anchor="middle" font-family="monospace" font-size="10" fill="#4a4a4a">HAZIR</text>

      <!-- LED -->
      <circle id="brew-led" cx="135" cy="240" r="3" fill="#2a5a2a"/>

      <!-- Step labels -->
      <g id="brew-step-labels">
        <text id="brew-step-1-label" x="200" y="370" text-anchor="middle" font-size="10" fill="#555" opacity="0">Adım 1: Çekirdekleri Öğütme</text>
        <text id="brew-step-2-label" x="200" y="370" text-anchor="middle" font-size="10" fill="#555" opacity="0">Adım 2: Su Isıtma ve Basınç</text>
        <text id="brew-step-3-label" x="200" y="370" text-anchor="middle" font-size="10" fill="#555" opacity="0">Adım 3: Demleme</text>
        <text id="brew-step-4-label" x="200" y="370" text-anchor="middle" font-size="10" fill="#555" opacity="0">Adım 4: Kahveniz Hazır!</text>
      </g>
    </svg>`;
  },

  _startBrewingAnimation(containerId) {
    if (typeof gsap === 'undefined') return;

    const tl = gsap.timeline({ id: `brew-${containerId}` });

    // Step 1: Grinding
    tl.to('#brew-step-1-label', { opacity: 1, duration: 0.3 })
      .to('#brew-grinder-wheel', { rotation: 720, duration: 2, ease: 'none', transformOrigin: 'center' })
      .to('#brew-status', { textContent: 'ÖĞÜTÜYOR...', duration: 0, attr: {} }, '<')
      .to('#brew-led', { fill: '#5a8a2a', duration: 0.3 }, '<')
      .to('#brew-step-1-label', { opacity: 0, duration: 0.3 });

    // Step 2: Water heating & pressure
    tl.to('#brew-step-2-label', { opacity: 1, duration: 0.3 })
      .to('#brew-water-flow', { opacity: 1, strokeDashoffset: -100, duration: 2 })
      .to('#brew-status', { textContent: 'ISINIYOR...', duration: 0, attr: {} }, '<')
      .to('#brew-pressure-needle', { rotation: -45, duration: 1.5, transformOrigin: 'bottom center', ease: 'power2.out' }, '<0.5')
      .to('#brew-step-2-label', { opacity: 0, duration: 0.3 });

    // Step 3: Brewing (drips)
    tl.to('#brew-step-3-label', { opacity: 1, duration: 0.3 })
      .to('#brew-status', { textContent: 'DEMLENIYOR...', duration: 0, attr: {} })
      .to('#brew-drip-1', { opacity: 1, y: 90, duration: 0.8, repeat: 5, ease: 'power1.in' }, '<')
      .to('#brew-drip-2', { opacity: 1, y: 90, duration: 0.8, repeat: 5, ease: 'power1.in', delay: 0.4 }, '<')
      .to('#brew-coffee-level', { height: 42, y: -42, duration: 4, ease: 'none' }, '<')
      .to('#brew-step-3-label', { opacity: 0, duration: 0.3 });

    // Step 4: Done
    tl.to('#brew-step-4-label', { opacity: 1, duration: 0.3 })
      .to('#brew-steam-group', { opacity: 1, duration: 0.5 })
      .to('#brew-status', { textContent: 'HAZIR ☕', duration: 0, attr: {} })
      .to('#brew-led', { fill: '#2a5a2a', duration: 0.5 })
      .to('#brew-drip-1', { opacity: 0, duration: 0.3 }, '<')
      .to('#brew-drip-2', { opacity: 0, duration: 0.3 }, '<')
      .to('#brew-water-flow', { opacity: 0, duration: 0.5 }, '<');
  },

  _pauseBrewingAnimation(containerId) {
    const tl = gsap.getById(`brew-${containerId}`);
    if (tl) tl.pause();
  },

  _resetBrewingAnimation(containerId) {
    const tl = gsap.getById(`brew-${containerId}`);
    if (tl) {
      tl.pause();
      tl.seek(0);
      tl.kill();
    }
    // Reset elements
    gsap.set(['#brew-water-flow', '#brew-drip-1', '#brew-drip-2', '#brew-steam-group',
      '#brew-step-1-label', '#brew-step-2-label', '#brew-step-3-label', '#brew-step-4-label'],
      { opacity: 0, y: 0 });
    gsap.set('#brew-coffee-level', { height: 0, y: 0 });
    gsap.set('#brew-grinder-wheel', { rotation: 0 });
    gsap.set('#brew-pressure-needle', { rotation: 0 });
    gsap.set('#brew-led', { fill: '#2a5a2a' });
    const status = document.querySelector('#brew-status');
    if (status) status.textContent = 'HAZIR';
  }
};
