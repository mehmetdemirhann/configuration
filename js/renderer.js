/* ═══════════════════════════════════════════
   Content Renderer
   ═══════════════════════════════════════════ */

const Renderer = {

  /* ─── Home Page ─── */
  renderHome() {
    const { author } = SITE_CONFIG;
    const recentArticles = getPublishedArticles('ek-yazilar').map(a => ({ ...a, categoryId: 'ek-yazilar', category: getCategory('ek-yazilar') }));

    return `
      <!-- Hero Section -->
      <section class="section section--hero">
        <div class="hero-pattern"></div>
        <div class="container" style="text-align: center; position: relative; z-index: 1;">
          <div class="reveal">
            <h1 style="font-size: var(--fs-hero); font-weight: 800; letter-spacing: -0.04em; line-height: 1.05; margin-bottom: var(--space-lg); color: var(--text-accent);">
              ${author.name.split(' ').map((w, i, a) => i === a.length - 1 ? `<span style="display: block; color: var(--text-secondary); font-weight: 300;">${w}</span>` : w).join(' ')}
            </h1>
          </div>
          <div class="reveal" style="transition-delay: 0.2s;">
            <p style="font-size: var(--fs-md); color: var(--text-secondary); max-width: 540px; margin: 0 auto; line-height: 1.6; margin-bottom: var(--space-xl);">
              ${author.title}
            </p>
          </div>
          <div class="reveal" style="transition-delay: 0.4s;">
            <div class="flex justify-center gap-md" style="margin-top: var(--space-md);">
              <a href="${author.links.github}" target="_blank" class="btn btn--ghost">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                GitHub
              </a>
              <a href="${author.links.linkedin}" target="_blank" class="btn btn--ghost">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                LinkedIn
              </a>
            </div>
          </div>
        </div>
        <div class="scroll-indicator">
          <span>Keşfet</span>
          <div class="scroll-indicator__line"></div>
        </div>
      </section>

      <!-- About Section -->
      <section class="section" id="about">
        <div class="container container--narrow">
          <div class="reveal">
            <h2 style="font-size: var(--fs-xl); font-weight: 700; letter-spacing: -0.02em; margin-bottom: var(--space-2xl); color: var(--text-accent);">
              Hakkımda
            </h2>
          </div>
          <div class="reveal">
            ${author.bio.split('\n\n').map(p => `<p style="color: var(--text-secondary); line-height: 1.8; margin-bottom: var(--space-lg); font-size: var(--fs-base);">${p}</p>`).join('')}
          </div>
          <div class="reveal" style="margin-top: var(--space-xl);">
            <div class="flex flex-wrap gap-sm">
              ${author.skills.map(s => `<span class="tag">${s}</span>`).join('')}
            </div>
          </div>
        </div>
      </section>

      <div class="container"><div class="gradient-line"></div></div>

      <!-- Categories / Topics -->
      <section class="section" id="topics">
        <div class="container">
          <div class="reveal">
            <h2 style="font-size: var(--fs-xl); font-weight: 700; letter-spacing: -0.02em; margin-bottom: var(--space-sm); color: var(--text-accent);">
              Konular
            </h2>
            <p style="color: var(--text-secondary); margin-bottom: var(--space-2xl); font-size: var(--fs-base);">Üzerinde çalıştığım ve yazdığım konular</p>
          </div>
          <div class="bento-grid stagger-children">
            ${CATEGORIES.map((cat, i) => this._renderCategoryCard(cat, i)).join('')}
          </div>
        </div>
      </section>

      <!-- Recent Articles -->
      ${recentArticles.length > 0 ? `
      <section class="section" id="recent">
        <div class="container">
          <div class="reveal">
            <h2 style="font-size: var(--fs-xl); font-weight: 700; letter-spacing: -0.02em; margin-bottom: var(--space-sm); color: var(--text-accent);">
              Son Yazılar
            </h2>
            <p style="color: var(--text-secondary); margin-bottom: var(--space-2xl); font-size: var(--fs-base);">En son yayınlanan makaleler</p>
          </div>
          <div class="grid grid--2 stagger-children">
            ${recentArticles.map(a => this._renderArticleCard(a)).join('')}
          </div>
        </div>
      </section>
      ` : ''}

      <!-- Footer -->
      <footer class="footer">
        <div class="container">
          <p class="footer__text">© 2026 ${author.name}. Tüm hakları saklıdır.</p>
          <div class="footer__links">
            <a href="${author.links.github}" target="_blank">GitHub</a>
            <a href="${author.links.linkedin}" target="_blank">LinkedIn</a>
          </div>
        </div>
      </footer>
    `;
  },

  _renderCategoryCard(cat, index) {
    const sizeClass = index === 0 ? 'card--wide' : 'card--narrow';
    return `
      <div class="card ${sizeClass}" onclick="App.navigate('/category/${cat.id}')">
        <span class="card__tag">${cat.icon} ${cat.id.toUpperCase().replace('-', ' ')}</span>
        <h3 class="card__title">${cat.title}</h3>
        <p class="card__description">${cat.description}</p>
        ${cat.articleCount > 0 ? `
        <div class="card__progress">
          <div class="card__progress-bar">
            <div class="card__progress-fill" style="width: ${cat.progress}%"></div>
          </div>
          <span class="card__progress-text">${cat.articleCount} / ${cat.totalArticles} makale yayınlandı</span>
        </div>
        ` : `
        <div class="card__meta">
          <span>Yakında</span>
        </div>
        `}
        <div class="card__arrow">→</div>
      </div>
    `;
  },

  _renderArticleCard(article) {
    return `
      <div class="card" onclick="App.navigate('/article/${article.categoryId}/${article.id}')">
        <span class="card__tag">${article.category.icon} ${article.category.title}</span>
        <h3 class="card__title">${article.number}. ${article.title}</h3>
        <p class="card__description">${article.summary}</p>
        <div class="card__meta">
          <span>${article.date}</span>
          <span>·</span>
          <span>${article.readTime}</span>
        </div>
        <div class="card__arrow">→</div>
      </div>
    `;
  },


  /* ─── Category Page ─── */
  renderCategory(categoryId) {
    const category = getCategory(categoryId);
    const data = ARTICLES[categoryId];
    if (!category || !data) return this.render404();

    return `
      <section class="section" style="padding-top: var(--space-3xl);">
        <div class="container container--narrow">
          <nav class="breadcrumb reveal">
            <a href="#" onclick="App.navigate('/'); return false;">Ana Sayfa</a>
            <span class="breadcrumb__sep">›</span>
            <span>${category.title}</span>
          </nav>

          <div class="reveal">
            <div style="margin-bottom: var(--space-3xl);">
              <span class="card__tag" style="margin-bottom: var(--space-md);">${category.icon} ${category.id.toUpperCase().replace('-', ' ')}</span>
              <h1 style="font-size: var(--fs-2xl); font-weight: 800; letter-spacing: -0.03em; color: var(--text-accent); margin-bottom: var(--space-md);">
                ${category.title}
              </h1>
              <p style="font-size: var(--fs-md); color: var(--text-secondary); line-height: 1.6;">
                ${category.subtitle}
              </p>
              <p style="color: var(--text-muted); margin-top: var(--space-md); font-size: var(--fs-base);">
                ${category.description}
              </p>
            </div>
          </div>

          ${data.sections.length > 0 ? `
          <div class="reveal">
            <h2 style="font-size: var(--fs-lg); font-weight: 600; color: var(--text-primary); margin-bottom: var(--space-lg);">
              Bölümler
            </h2>
          </div>
          <div class="topic-list stagger-children">
            ${data.sections.map(s => `
              <div class="topic-item ${s.status === 'published' ? '' : 'topic-item--disabled'}" 
                   ${s.status === 'published' ? `onclick="App.navigate('/article/${categoryId}/${s.id}')"` : ''}
                   style="${s.status !== 'published' ? 'opacity: 0.5; cursor: default;' : ''}">
                <span class="topic-item__number">${s.number}</span>
                <span class="topic-item__title">${s.title}</span>
                <span style="font-size: var(--fs-xs); color: var(--text-muted); margin-right: var(--space-md);">
                  ${s.status === 'published' ? s.readTime : 'Yakında'}
                </span>
                <span class="topic-item__arrow">${s.status === 'published' ? '→' : ''}</span>
              </div>
            `).join('')}
          </div>
          ` : `
          <div class="reveal" style="text-align: center; padding: var(--space-4xl) 0;">
            <p style="font-size: var(--fs-lg); color: var(--text-muted);">Bu konu için henüz içerik eklenmedi.</p>
            <p style="color: var(--text-muted); margin-top: var(--space-md);">Yakında yeni makaleler yayınlanacak.</p>
          </div>
          `}
        </div>
      </section>

      <footer class="footer">
        <div class="container">
          <p class="footer__text">© 2026 ${SITE_CONFIG.author.name}</p>
        </div>
      </footer>
    `;
  },


  /* ─── Article Page ─── */
  renderArticle(categoryId, articleId) {
    const category = getCategory(categoryId);
    const article = getArticle(categoryId, articleId);
    if (!category || !article || !article.content) return this.render404();

    const { prev, next } = getAdjacentArticles(categoryId, articleId);
    const content = article.content;

    return `
      <section class="section" style="padding-top: var(--space-3xl);">
        <div class="container container--narrow">
          <nav class="breadcrumb reveal">
            <a href="#" onclick="App.navigate('/'); return false;">Ana Sayfa</a>
            <span class="breadcrumb__sep">›</span>
            <a href="#" onclick="App.navigate('/category/${categoryId}'); return false;">${category.title}</a>
            <span class="breadcrumb__sep">›</span>
            <span>${article.number}</span>
          </nav>

          <header class="article-header reveal">
            <div class="article-header__section">${category.title} — Bölüm ${article.number}</div>
            <h1 class="article-header__title">${article.title}</h1>
            <div class="article-header__meta">
              <span class="article-header__meta-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                ${article.date}
              </span>
              <span class="article-header__meta-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                ${article.readTime} okuma
              </span>
            </div>
          </header>

          <div class="article-body">
            <!-- Introduction -->
            <div class="reveal">
              <p>${content.intro}</p>
            </div>

            <!-- Standard Text Box -->
            <div class="reveal">
              <div class="standard-box">
                <div class="standard-box__label">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                  Standart Açıklaması — ISO 10007:2017
                </div>
                <div class="standard-box__content">
                  ${content.standardText.split('\n\n').map(p => `<p>${p}</p>`).join('')}
                </div>
                <div class="standard-box__source">Kaynak: ISO 10007:2017, Madde ${article.number}</div>
              </div>
            </div>

            <!-- Our Explanation -->
            <div class="reveal">
              <div class="explain-box">
                <div class="explain-box__label">
                  💡 Bizim Açıklamamız
                </div>
                <div class="explain-box__content">
                  ${content.explanation.split('\n\n').map(p => `<p>${this._formatText(p)}</p>`).join('')}
                </div>
              </div>
            </div>

            <!-- Key Terms -->
            ${content.keyTerms ? `
            <div class="reveal">
              <h3>Temel Kavramlar</h3>
              <div style="display: grid; gap: var(--space-md); margin-bottom: var(--space-2xl);">
                ${content.keyTerms.map(kt => `
                  <div style="padding: var(--space-md) var(--space-lg); background: var(--bg-secondary); border: 1px solid var(--border); border-radius: var(--border-radius);">
                    <strong style="color: var(--text-accent); font-size: var(--fs-sm);">${kt.term}</strong>
                    <p style="color: var(--text-secondary); font-size: var(--fs-sm); margin-top: var(--space-xs); margin-bottom: 0;">${kt.definition}</p>
                  </div>
                `).join('')}
              </div>
            </div>
            ` : ''}

            <!-- Flowchart -->
            ${content.flowchart ? `
            <div class="reveal">
              <h2>Algoritma / Akış Diyagramı</h2>
            </div>
            <div id="article-flowchart"></div>
            ` : ''}

            <!-- Code Block -->
            ${content.codeBlock ? `
            <div class="reveal">
              <h2>${content.codeBlock.title}</h2>
              <div class="code-block">
                <div class="code-block__header">
                  <span class="code-block__lang">${content.codeBlock.language}</span>
                  <span class="code-block__copy" onclick="navigator.clipboard.writeText(this.closest('.code-block').querySelector('code').textContent)">Kopyala</span>
                </div>
                <pre><code>${content.codeBlock.code.replace(/</g,'&lt;').replace(/>/g,'&gt;')}</code></pre>
              </div>
            </div>
            ` : ''}

            <!-- Decision Tree Diagram -->
            ${content.decisionTree ? `
            <div class="reveal">
              <h2>${content.decisionTree.title}</h2>
              <p style="color: var(--text-muted); margin-bottom: var(--space-lg); font-size: var(--fs-sm);">${content.decisionTree.subtitle}</p>
            </div>
            <div id="article-decision-tree"></div>
            ` : ''}

            <!-- CCB Algorithm -->
            ${content.ccbAlgorithm ? `
            <div class="reveal">
              <h2>${content.ccbAlgorithm.title}</h2>
              <p style="color: var(--text-muted); margin-bottom: var(--space-lg); font-size: var(--fs-sm);">${content.ccbAlgorithm.subtitle}</p>
            </div>
            <div id="article-ccb-algorithm"></div>
            ` : ''}

            <!-- War Room Animation -->
            ${content.warRoom ? `
            <div class="reveal">
              <h2>Animasyon — CCB Karar Süreci</h2>
            </div>
            <div id="article-war-room"></div>
            ` : ''}

            <!-- F35 Visualization -->
            ${content.f35Stats ? `
            <div class="reveal">
              <h2>Teknik Analiz — F-35 Programı</h2>
            </div>
            <div id="article-f35-stats"></div>
            ` : ''}

            <!-- Illustration -->
            ${content.illustration ? `
            <div class="reveal">
              <h2>Detaylı Görselleştirme</h2>
            </div>
            <div id="article-illustration"></div>
            ` : ''}

            <!-- Animation -->
            ${content.animation ? `
            <div class="reveal">
              <h2>Animasyon</h2>
            </div>
            <div id="article-animation"></div>
            ` : ''}

            <!-- Checklist -->
            ${content.checklist ? `
            <div class="reveal">
              <div class="checklist-box" style="background: var(--bg-secondary); border: 1px solid var(--border); border-radius: var(--border-radius); padding: var(--space-xl); margin-top: var(--space-xl);">
                <h3 style="color: var(--text-accent); margin-bottom: var(--space-md);">${content.checklist.title}</h3>
                
                ${content.checklist.mistakes && content.checklist.mistakes.length > 0 ? `
                <h4 style="color: #ff4757; margin-top: var(--space-md); margin-bottom: var(--space-sm);">⚠️ Sık Yapılan Hatalar</h4>
                <ul style="list-style-type: none; padding-left: 0; margin-bottom: var(--space-lg);">
                  ${content.checklist.mistakes.map(m => `
                    <li style="margin-bottom: var(--space-sm); color: var(--text-secondary);">
                      <strong style="color: var(--text-primary);">${m.error}:</strong> ${m.description}
                    </li>
                  `).join('')}
                </ul>
                ` : ''}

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

            <!-- Story / Case Study -->
            ${content.story ? `
            <div class="reveal">
              <div class="story-box">
                <div class="story-box__label">📖 ${content.story.title}</div>
                <div class="story-box__content">
                  ${content.story.content.split('\n\n').map(p => `<p>${p}</p>`).join('')}
                </div>
              </div>
            </div>
            ` : ''}

            <!-- Article Navigation -->
            <div class="article-nav reveal">
              ${prev ? `
              <div class="article-nav__link" onclick="App.navigate('/article/${categoryId}/${prev.id}')">
                <span class="article-nav__direction">← Önceki</span>
                <span class="article-nav__title">${prev.number}. ${prev.title}</span>
              </div>
              ` : '<div></div>'}
              ${next ? `
              <div class="article-nav__link article-nav__link--next" onclick="App.navigate('/article/${categoryId}/${next.id}')">
                <span class="article-nav__direction">Sonraki →</span>
                <span class="article-nav__title">${next.number}. ${next.title}</span>
              </div>
              ` : '<div></div>'}
            </div>
          </div>
        </div>
      </section>

      <footer class="footer">
        <div class="container">
          <p class="footer__text">© 2026 ${SITE_CONFIG.author.name}</p>
        </div>
      </footer>
    `;
  },

  _formatText(text) {
    // Bold
    text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Inline code
    text = text.replace(/`(.*?)`/g, '<code>$1</code>');
    // Line breaks within paragraph for list-like items
    text = text.replace(/^- (.+)$/gm, '<br>— $1');
    return text;
  },


  /* ─── 404 Page ─── */
  render404() {
    return `
      <section class="section section--hero">
        <div class="container" style="text-align: center;">
          <h1 style="font-size: var(--fs-hero); font-weight: 800; color: var(--text-muted);">404</h1>
          <p style="color: var(--text-secondary); font-size: var(--fs-lg); margin-top: var(--space-md);">Sayfa bulunamadı</p>
          <button class="btn btn--ghost" onclick="App.navigate('/')" style="margin-top: var(--space-xl);">
            Ana Sayfaya Dön
          </button>
        </div>
      </section>
    `;
  },


  /* ─── Post-render hooks (for diagrams etc.) ─── */
  afterRender(route) {
    // Initialize reveal animations
    setTimeout(() => {
      Animations.initReveals();
    }, 100);

    // Route-specific post-render
    if (route.type === 'article') {
      const article = getArticle(route.categoryId, route.articleId);
      if (article && article.content) {
        setTimeout(() => {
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
            } else if (article.content.animation.type === 'digital-butterfly') {
              if (Diagrams.createDigitalButterfly) Diagrams.createDigitalButterfly('article-animation', article.content.animation);
            } else if (article.content.animation.type === 'digital-twin') {
              if (Diagrams.createDigitalTwin) Diagrams.createDigitalTwin('article-animation', article.content.animation);
            } else if (article.content.animation.type === 'ar-audit') {
              if (Diagrams.createARAudit) Diagrams.createARAudit('article-animation', article.content.animation);
            } else if (article.content.animation.type === 'cmp-defense-ui') {
              if (Diagrams.createCMPDefenseUI) Diagrams.createCMPDefenseUI('article-animation', article.content.animation);
            } else if (article.content.animation.type === 'plm-single-source') {
              if (Diagrams.createPLMSingleSource) Diagrams.createPLMSingleSource('article-animation', article.content.animation);
            } else {
              Diagrams.createAnimation('article-animation', article.content.animation);
            }
          }
          if (article.content.ccbAlgorithm) {
            Diagrams.createCCBAlgorithm('article-ccb-algorithm', article.content.ccbAlgorithm);
          }
          if (article.content.warRoom) {
            Diagrams.createWarRoom('article-war-room', article.content.warRoom);
          }
          if (article.content.f35Stats) {
            Diagrams.createF35Visualization('article-f35-stats', article.content.f35Stats);
          }
          // Re-init reveals for dynamically added content
          Animations.initReveals();
        }, 200);
      }
    }
  }
};
