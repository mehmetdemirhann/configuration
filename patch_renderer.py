import re

new_checklist_html = r"""
            <!-- Checklist -->
            ${content.checklist ? `
            <div class="reveal">
              <div class="checklist-box" style="background: var(--bg-secondary); border: 1px solid var(--border); border-radius: var(--border-radius); padding: var(--space-xl); margin-top: var(--space-xl);">
                <h3 style="color: var(--text-accent); margin-bottom: var(--space-md);">${content.checklist.title}</h3>
                
                <h4 style="color: #ff4757; margin-top: var(--space-md); margin-bottom: var(--space-sm);">⚠️ Sık Yapılan Hatalar</h4>
                <ul style="list-style-type: none; padding-left: 0; margin-bottom: var(--space-lg);">
                  ${content.checklist.mistakes.map(m => `
                    <li style="margin-bottom: var(--space-sm); color: var(--text-secondary);">
                      <strong style="color: var(--text-primary);">${m.error}:</strong> ${m.description}
                    </li>
                  `).join('')}
                </ul>

                <h4 style="color: #2ed573; margin-bottom: var(--space-sm);">✅ "Hemen Uygula" Kontrol Listesi</h4>
                <ul style="list-style-type: none; padding-left: 0;">
                  ${content.checklist.items.map(item => `
                    <li style="margin-bottom: var(--space-sm); display: flex; align-items: flex-start; gap: 10px; color: var(--text-secondary);">
                      <div style="width: 16px; height: 16px; border: 2px solid var(--border); border-radius: 4px; flex-shrink: 0; margin-top: 4px; border-color: #2ed573;"></div>
                      ${item}
                    </li>
                  `).join('')}
                </ul>
              </div>
            </div>
            ` : ''}
"""

with open('js/renderer.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Insert checklist before story
content = content.replace("<!-- Story / Case Study -->", new_checklist_html.strip() + "\n\n            <!-- Story / Case Study -->")

# Update afterRender flowchart/animation dispatching
after_render_replace = r"""
          if (article.content.flowchart) {
            if (article.content.flowchart.type === 'cmp-algorithm') {
              if (Diagrams.createCMPAlgorithm) Diagrams.createCMPAlgorithm('article-flowchart', article.content.flowchart);
            } else {
              Diagrams.createFlowchart('article-flowchart', article.content.flowchart);
            }
          }
          if (article.content.decisionTree) {
            Diagrams.createDecisionTree('article-decision-tree', article.content.decisionTree);
          }
          if (article.content.illustration) {
            Diagrams.createIllustration('article-illustration', article.content.illustration);
          }
          if (article.content.animation) {
            if (article.content.animation.type === 'orchestra-simulation') {
              if (Diagrams.createOrchestraSimulation) Diagrams.createOrchestraSimulation('article-animation', article.content.animation);
            } else {
              Diagrams.createAnimation('article-animation', article.content.animation);
            }
          }
"""
content = re.sub(
    r'if \(article\.content\.flowchart\).*?Diagrams\.createAnimation\(\'article-animation\', article\.content\.animation\);\s*\}',
    after_render_replace.strip(),
    content,
    flags=re.DOTALL
)

with open('js/renderer.js', 'w', encoding='utf-8') as f:
    f.write(content)

print("Patched renderer.js")
