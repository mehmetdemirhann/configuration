/* ═══════════════════════════════════════════
   Data Layer — Articles & Content
   ═══════════════════════════════════════════ */

const SITE_CONFIG = {
  title: 'Mehmet Demirhan Demir',
  subtitle: 'Bilişim Teknolojileri & Konfigürasyon Yönetimi',
  description: 'Öğrendiklerimi, deneyimlerimi ve teknik notlarımı paylaştığım kişisel blog.',
  author: {
    name: 'Mehmet Demirhan Demir',
    title: 'Bilişim Teknolojileri Uzmanı',
    bio: `Yazılım geliştirme ve ağ teknolojileri ile ilgileniyorum. ASP.NET Core, C# ve Python başlıca çalışma alanlarım arasında yer alıyor.

Proday Bilişim Teknolojileri'nde bir yıl boyunca Network Specialist olarak görev yaptıktan sonra, kariyerime Configuration Management alanında devam ediyorum. Bu alanda sistemlerin yapılandırılması ve yönetimi üzerine kendimi geliştirmekteyim.

İngilizce seviyem C1 olup, ekip çalışmasına yatkın ve öğrenmeye istekli biriyim. Karşılaştığım problemlere hızlı ve etkili çözümler üretmeye odaklanırım.

Bu blogda; öğrendiklerimi, deneyimlerimi ve teknik notlarımı paylaşmayı hedefliyorum.`,
    skills: ['ASP.NET Core', 'C#', 'Python', 'Network', 'Configuration Management', 'ISO 10007', 'CM2'],
    links: {
      github: 'https://github.com/',
      linkedin: 'https://linkedin.com/'
    }
  }
};

const CATEGORIES = [
  {
    id: 'iso-10007',
    title: 'ISO 10007',
    subtitle: 'Konfigürasyon Yönetimi Kılavuzu',
    description: 'Kalite yönetimi kapsamında konfigürasyon yönetimi prensipleri ve süreçleri. ISO 10007:2017 standardının detaylı incelenmesi.',
    icon: '📋',
    color: '#ffffff',
    progress: 100,
    articleCount: 8,
    totalArticles: 8
  },
  {
    id: 'ek-yazilar',
    title: 'Ek Yazılar',
    subtitle: 'Makaleler & Sık Sorulan Sorular',
    description: 'Konfigürasyon yönetimi, PLM yazılımları ve sektörel iyi uygulamalar üzerine bağımsız makaleler.',
    icon: '📝',
    color: '#4a9eff',
    progress: 100,
    articleCount: 1,
    totalArticles: 1
  },
  {
    id: 'cm2',
    title: 'CM2',
    subtitle: 'Configuration Management II',
    description: 'IpX CM2 metodolojisi ve modern konfigürasyon yönetimi yaklaşımları. Enterprise seviyede CM uygulamaları.',
    icon: '⚙️',
    color: '#cccccc',
    progress: 0,
    articleCount: 0,
    totalArticles: 0
  },
  {
    id: 'network',
    title: 'Network',
    subtitle: 'Ağ Teknolojileri',
    description: 'CCNA, ağ protokolleri, routing & switching ve network yönetimi konularında teknik notlar.',
    icon: '🌐',
    color: '#aaaaaa',
    progress: 0,
    articleCount: 0,
    totalArticles: 0
  }
];

const ARTICLES = {
  'iso-10007': {
    sections: [
      /* ══════════════════════════════════════════
         GİRİŞ — Konfigürasyon Yönetimine Giriş
         ══════════════════════════════════════════ */
      {
        id: 'giris',
        number: '0',
        title: 'Konfigürasyon Yönetimine Giriş',
        status: 'published',
        date: '2026-04-05',
        readTime: '6 dk',
        summary: 'Konfigürasyon yönetiminin ne olduğu, neden gerekli olduğu ve temel felsefesi.',
        content: {
          intro: 'Modern mühendislik ve yönetim dünyasında karşılaştığımız en büyük düşman, "değişim" değil; kontrol edilemeyen değişimdir. Bir sistem ne kadar büyürse, onu oluşturan parçaların takibi o kadar zorlaşır. İşte Konfigürasyon Yönetimi (KY), tam bu noktada devreye giren bir disiplindir.',
          standardText: `Konfigürasyon Yönetimi (KY / CM — Configuration Management), bir ürünün veya hizmetin yaşam döngüsü boyunca fonksiyonel ve fiziksel özelliklerinin tutarlı bir şekilde tanımlanması, kontrol edilmesi ve kaydedilmesini sağlayan bir idari ve teknik yönetim disiplinidir.

ISO 10007:2017 standardı, bu disiplinin sistematik bir şekilde uygulanması için kılavuzluk sağlar.`,
          explanation: `**Konfigürasyon Kelimesinin Derinliği**

"Konfigürasyon" kelimesi çoğu zaman sadece bir bilgisayar ayarı gibi algılansa da, aslında bir sistemin **Karakteristik DNA'sıdır**. Bir uçağın kanat yapısından, bir bankacılık yazılımının güvenlik protokollerine kadar her şey o sistemin konfigürasyonunu oluşturur. Konfigürasyon Yönetimi ise; bir ürünün tüm yaşam döngüsü boyunca fonksiyonel ve fiziksel özelliklerinin tutarlı kalmasını sağlayan bir "idari ve teknik yönetim disiplini"dir.

**Neden bu zahmete katlanıyoruz?** Çünkü elindeki sistemin dün ne olduğunu, bugün neye dönüştüğünü ve yarın ne olacağını bilmiyorsan; o sistemi ne güvenle büyütebilir ne de hatasız işletebilirsin.

Konfigürasyon Yönetimi beş temel sütun üzerine kuruludur:
- **KY Planlama** — Yol haritasının çizilmesi
- **Konfigürasyon Tanımlama** — "Neyi yönetiyoruz?" sorusunun cevabı
- **Değişiklik Kontrolü** — "Neyi, neden, nasıl değiştiriyoruz?"
- **Durum Muhasebesi** — "Bugün elimizde ne var?"
- **Konfigürasyon Denetimi** — "Gerçekten elimizdeki, olması gereken mi?"`,
          keyTerms: [
            { term: 'Konfigürasyon Yönetimi (CM)', definition: 'Bir ürünün yaşam döngüsü boyunca fonksiyonel ve fiziksel özelliklerinin tutarlı bir şekilde tanımlanması, kontrol edilmesi ve kaydedilmesini sağlayan idari ve teknik yönetim disiplini.' },
            { term: 'Yaşam Döngüsü (Lifecycle)', definition: 'Bir ürünün fikir aşamasından (concept) bertaraf edilmesine (disposal) kadar geçtiği tüm evreler.' }
          ],
          flowchart: {
            title: 'Konfigürasyon Yönetiminin 5 Temel Sütunu',
            steps: [
              { id: 1, text: 'KY\nPlanlama', type: 'process' },
              { id: 2, text: 'Konfigürasyon\nTanımlama', type: 'process' },
              { id: 3, text: 'Değişiklik\nKontrolü', type: 'decision' },
              { id: 4, text: 'Durum\nMuhasebesi', type: 'process' },
              { id: 5, text: 'Konfigürasyon\nDenetimi', type: 'end' }
            ]
          }
        }
      },

      /* ══════════════════════════════════════════
         MADDE 1 — Kapsam (Scope)
         ══════════════════════════════════════════ */
      {
        id: '1',
        number: '1',
        title: 'Kapsam (Scope)',
        status: 'published',
        date: '2026-04-05',
        readTime: '7 dk',
        summary: 'ISO 10007 standardının kapsamı: Fikirden bertarafa kadar uzanan yönetim disiplini.',
        content: {
          intro: 'ISO 10007, bu maddeyle oyunun sınırlarını en geniş haliyle çizer. Burada en kritik ifade "Concept to Disposal" (Fikirden Bertarafa) dır.',
          standardText: `This document gives guidance on the use of configuration management within an organization. It is applicable to the support of products and services from concept to disposal.

Bu doküman, bir kuruluş bünyesinde konfigürasyon yönetiminin (KY) uygulanması için kılavuzluk sağlar. Ürünlerin ve hizmetlerin, kavram aşamasından bertaraf edilmesine kadar geçen süreçteki destek faaliyetleri için uygulanabilir.`,
          explanation: `Konfigürasyon yönetimi, ürün piyasaya çıktığında başlayan bir süreç değildir; **ilk tasarım çizgisinin kağıda değdiği an başlar** ve ürün artık kullanılmayıp imha edildiği güne kadar devam eder.

Bu, dökümantasyonun bir "yük" değil, **ürünün ayrılmaz bir parçası** olduğunun tescilidir.

Bir otonom drone düşünelim. Konfigürasyon yönetimi, o drone'un ilk konsept çiziminden başlayarak, prototipleme, test, seri üretim, saha operasyonu ve nihayetinde emeklilik aşamasına kadar her adımda devreye girer. Her aşamada "bu drone şu an ne durumda?" sorusuna net bir cevap verebilmeniz gerekir.`,
          keyTerms: [
            { term: 'Concept to Disposal', definition: 'Ürünün ilk fikir aşamasından, kullanım ömrünün sonunda bertaraf edilmesine kadar geçen tüm yaşam döngüsü sürecini ifade eder.' },
            { term: 'Kılavuzluk (Guidance)', definition: 'ISO 10007 zorunlu bir sertifikasyon standardı değildir; organizasyonlara KY süreçlerini kurmak için yol gösterici bir dokümandır.' }
          ],
          // Drone Timeline Animation
          illustration: {
            type: 'drone-timeline',
            title: 'Yaşam Döngüsü: Concept to Disposal',
            subtitle: 'Konfigürasyon yönetiminin kapsadığı tüm aşamalar'
          },
          story: {
            title: 'Neden "Fikirden Bertarafa" Bu Kadar Önemli?',
            content: `Bir savunma projesinde görev yaptığınızı düşünün. Üretilen bir İHA (İnsansız Hava Aracı) sahaya çıktıktan 5 yıl sonra bir arıza yaşıyor. Bakım ekibi "bu parçanın orijinal özelliği neydi?" diye soruyor.

Eğer konfigürasyon yönetimi sadece üretim aşamasında uygulandıysa, tasarım aşamasındaki kararların kaydı yoktur. Belki de o parça tasarım aşamasında farklı bir malzemeyle planlanmıştı ama maliyet nedeniyle değiştirildi. Bu değişikliğin kaydı olmadan, arızanın kök nedenini bulmak neredeyse imkansız hale gelir.

İşte Madde 1'in "concept to disposal" vurgusu tam olarak bunu çözer: her aşamadaki her karar, kayıt altındadır.`
          }
        }
      },

      /* ══════════════════════════════════════════
         MADDE 2 — Atıf Yapılan Standartlar
         ══════════════════════════════════════════ */
      {
        id: '2',
        number: '2',
        title: 'Atıf Yapılan Standartlar (Normative References)',
        status: 'published',
        date: '2026-04-05',
        readTime: '5 dk',
        summary: 'ISO 9000 ile ortak dil oluşturma: Kavram karmaşasını engelleyen "Dil Pasaportu".',
        content: {
          intro: 'Mühendislikte en çok zaman, kavram karmaşasında kaybolur. Madde 2, bir "Dil Pasaportu" sunar.',
          standardText: `ISO 9000:2015, Quality management systems — Fundamentals and vocabulary.

ISO 9000:2015, Kalite yönetim sistemleri — Temel esaslar ve terimler.

Bu doküman, ISO 9000:2015 standardına normatif atıfta bulunur. Atıf yapılan standardın tüm hükümleri, bu dokümanın hükümleri olarak kabul edilir.`,
          explanation: `Eğer bu döküman içerisinde **"Kalite"**, **"Süreç"** veya **"Ürün"** gibi kavramlar geçiyorsa; bunun anlamı ISO 9000 sözlüğündeki teknik tanımdır. Günlük dilde "kalite" dediğimizde herkes farklı bir şey anlar; ama ISO dünyasında bu kelimenin tek bir anlamı vardır.

Bu madde, farklı ekiplerin aynı kelimeden farklı anlamlar çıkarmasını engelleyerek, **sistemin kavramsal bütünlüğünü korur**.

Drone örneğimize dönelim: Bir tasarım mühendisi "performans" dediğinde uçuş süresini kastederken, bir yazılım mühendisi işlemci hızını kastediyor olabilir. ISO 9000 sözlüğü, bu tür karışıklıkları ortadan kaldırır.`,
          keyTerms: [
            { term: 'Normatif Atıf', definition: 'Başka bir standarda zorunlu referans. Atıf yapılan standardın hükümleri, mevcut dokümanın ayrılmaz parçası kabul edilir.' },
            { term: 'ISO 9000:2015', definition: 'Kalite yönetim sistemleri için temel kavramları ve terminolojiyi tanımlayan sözlük standardı. KY için ortak dil kaynağıdır.' }
          ],
          // Terminology Matrix — meaningful visualization
          illustration: {
            type: 'terminology-matrix',
            title: 'Ortak Dilin İnşası: ISO 9000 Terminoloji Matrisi',
            subtitle: 'Farklı disiplinlerin aynı kavrama verdiği farklı anlamlar → ISO 9000 ile tek bir tanım',
            rows: [
              {
                discipline: 'Tasarım Müh.',
                term: 'Performans',
                meaning: 'Uçuş süresi & menzil',
                isoTerm: 'Performans',
                isoDefinition: 'Ölçülebilir sonuç (ISO 9000:2015, 3.7.8)'
              },
              {
                discipline: 'Yazılım Müh.',
                term: 'Performans',
                meaning: 'İşlemci hızı & FPS',
                isoTerm: 'Performans',
                isoDefinition: 'Ölçülebilir sonuç (ISO 9000:2015, 3.7.8)'
              },
              {
                discipline: 'Üretim Müh.',
                term: 'Kalite',
                meaning: 'Hatasız üretim oranı',
                isoTerm: 'Kalite',
                isoDefinition: 'Doğal karakteristikler bütününün gereksinimleri karşılama derecesi (ISO 9000:2015, 3.6.2)'
              },
              {
                discipline: 'Test Müh.',
                term: 'Kalite',
                meaning: 'Test geçme yüzdesi',
                isoTerm: 'Kalite',
                isoDefinition: 'Doğal karakteristikler bütününün gereksinimleri karşılama derecesi (ISO 9000:2015, 3.6.2)'
              },
              {
                discipline: 'Proje Yön.',
                term: 'Süreç',
                meaning: 'Proje zaman çizelgesi',
                isoTerm: 'Süreç',
                isoDefinition: 'Girdileri çıktılara dönüştüren birbiriyle ilişkili faaliyetler dizisi (ISO 9000:2015, 3.4.1)'
              },
              {
                discipline: 'Kalite Müh.',
                term: 'Süreç',
                meaning: 'Denetim prosedürü',
                isoTerm: 'Süreç',
                isoDefinition: 'Girdileri çıktılara dönüştüren birbiriyle ilişkili faaliyetler dizisi (ISO 9000:2015, 3.4.1)'
              }
            ]
          }
        }
      },

      /* ══════════════════════════════════════════
         MADDE 3 — Terimler ve Tarifler
         ══════════════════════════════════════════ */
      {
        id: '3',
        number: '3',
        title: 'Terimler ve Tarifler (Terms and Definitions)',
        status: 'published',
        date: '2026-04-05',
        readTime: '15 dk',
        summary: 'Sistemin atomik birimleri: Konfigürasyon, Baseline, CI, Durum Muhasebesi ve Konfigürasyon Bilgisi.',
        content: {
          intro: 'Bu bölüm, sistemin atomik birimlerini tanımlar. Bir yönetici veya mühendis için bu terimler, yönetim masasında kullanılan temel araçlardır.',
          standardText: `Bu standart kapsamında, ISO 9000:2015 ile birlikte aşağıdaki terimler ve tarifler geçerlidir:

3.1 Konfigürasyon (Configuration): Bir ürünün fonksiyonel ve fiziksel özellikleri arasındaki karşılıklı ilişki.
3.2 Konfigürasyon Temel Hattı (Configuration Baseline): Resmi olarak belirlenen ve onaylanan, bir ürünün belirli bir zamandaki konfigürasyon bilgisi.
3.3 Konfigürasyon Birimi (Configuration Item — CI): Konfigürasyon yönetimi uygulamak üzere seçilen bir varlık.
3.4 Konfigürasyon Durum Muhasebesi (Configuration Status Accounting): Konfigürasyon bilgisinin resmi kaydı ve raporlanması.
3.5 Konfigürasyon Bilgisi (Configuration Information): Ürünün tasarımı, gerçekleştirilmesi, doğrulanması ve işletimi için gereksinimler ve diğer bilgiler.`,
          explanation: `**3.1 — Konfigürasyon (Configuration)**
Bir ürünün hem **Fonksiyonel** (ne işe yaradığı) hem de **Fiziksel** (neye benzediği) özelliklerinin birbirleriyle olan ilişkisidir. Örneğin, otonom bir dronun pervane açısı (fiziksel) ile bu açıya göre motor devrini ayarlayan yazılım (fonksiyonel) birleştiğinde o dronun konfigürasyonunu oluşturur.

**3.2 — Konfigürasyon Temel Hattı (Configuration Baseline)**
Projenin **"Geri Dönüş Noktası"** veya **"Güvenli Limanı"** dır. Belirli bir zamandaki özelliklerin onaylanıp "mühürlendiği" andır. Bu hat oluştuktan sonra yapılan her değişiklik, bu sabit noktaya göre ölçülür ve analiz edilir.

**3.3 — Konfigürasyon Birimi (Configuration Item — CI)**
Sistemin yönetilebilir, takip edilebilir ve kimlik verilebilir en küçük birimidir. Karmaşık bir sistemde her vida bir CI değildir; ancak sistemin performansını doğrudan etkileyen her modül, donanım veya döküman birer CI olarak tanımlanmalıdır.

**3.4 — Konfigürasyon Durum Muhasebesi (Status Accounting)**
Sistemin **"Kurumsal Hafızası"** dır. "Kim, neyi, ne zaman değiştirdi? Bu değişikliğe kim onay verdi? Şu an elimizdeki parçanın sürümü nedir?" sorularının resmi dökümüdür. Eğer durum muhasebesi tutulmuyorsa, sistemin izlenebilirliği (traceability) kaybolmuş demektir.

**3.5 — Konfigürasyon Bilgisi (Configuration Information)**
Ürünün teknik tasarımı, gerçekleştirilmesi, doğrulanması ve operasyonu için gereken tüm dökümanlardır. Ürünün sadece kendisi değil, onun **"nasıl olması gerektiğini"** anlatan her türlü bilgi bu tanıma girer.`,
          keyTerms: [
            { term: 'Konfigürasyon (3.1)', definition: 'Bir ürünün fonksiyonel ve fiziksel özelliklerinin birbirleriyle olan karşılıklı ilişkisi.' },
            { term: 'Baseline (3.2)', definition: 'Resmi olarak belirlenen ve onaylanan, bir ürünün belirli bir zamandaki konfigürasyon durumu. Projenin "geri dönüş noktası".' },
            { term: 'Configuration Item — CI (3.3)', definition: 'Konfigürasyon yönetimi uygulamak üzere seçilen, yönetilebilir ve takip edilebilir en küçük varlık birimi.' },
            { term: 'Durum Muhasebesi (3.4)', definition: 'Konfigürasyon bilgisinin resmi kaydı ve raporlanması. Sistemin "kurumsal hafızası".' },
            { term: 'Konfigürasyon Bilgisi (3.5)', definition: 'Ürünün tasarımı, gerçekleştirilmesi, doğrulanması ve işletimi için gerekli olan tüm dokümanlar ve bilgiler.' }
          ],
          // Drone Exploded View with CI labels and Baseline seal
          illustration: {
            type: 'drone-exploded',
            title: 'Drone — Konfigürasyon Birimleri (Exploded View)',
            subtitle: 'Parçaların üzerine gelerek CI bilgilerini görüntüleyin',
            parts: [
              { id: 'frame', name: 'Ana Gövde (Frame)', ci: 'CI-DRN-001', desc: 'Drone\'un yapısal ana iskeleti. Karbon fiber veya alüminyum alaşımdan üretilir. Tüm bileşenlerin montaj noktasıdır.' },
              { id: 'motors', name: 'Motorlar (x4)', ci: 'CI-DRN-002', desc: 'Brushless DC motorlar. Pervane devrini ve kaldırma kuvvetini belirler. Performans kritik CI.' },
              { id: 'propellers', name: 'Pervaneler (x4)', ci: 'CI-DRN-003', desc: 'Karbon fiber pervaneler. Açıları ve boyutları uçuş karakteristiğini doğrudan etkiler.' },
              { id: 'flight-controller', name: 'Uçuş Kontrol Kartı', ci: 'CI-DRN-004', desc: 'Drone\'un "beyni". Sensör verilerini işler, motor hızlarını ayarlar. Yazılım güncellemelerine tabidir.' },
              { id: 'battery', name: 'Batarya', ci: 'CI-DRN-005', desc: 'LiPo batarya paketi. Kapasite ve voltaj özellikleri uçuş süresini belirler.' },
              { id: 'camera', name: 'Kamera Modülü', ci: 'CI-DRN-006', desc: 'Görüntü yakalama ünitesi. Çözünürlük, FOV ve stabilizasyon özellikleri CI olarak takip edilir.' },
              { id: 'gps', name: 'GPS Modülü', ci: 'CI-DRN-007', desc: 'Uydu bazlı konum belirleme. Otonom uçuş ve rota takibi için kritik bileşen.' }
            ]
          },
          // Decision Tree Diagram (replaces Python code block)
          decisionTree: {
            title: 'Mantıksal Özet Algoritması — Karar Ağacı',
            subtitle: 'Konfigürasyon bütünlük kontrolünün mantıksal akışı',
            nodes: [
              { id: 'start', text: 'Konfigürasyon\nBütünlük Kontrolü', type: 'start', x: 350, y: 40 },
              { id: 'q1', text: 'Ürün yaşam\ndöngüsünde mi?', type: 'decision', x: 350, y: 140, ref: 'Madde 1' },
              { id: 'r1', text: 'Arşivleme\nModuna Geç', type: 'end-warn', x: 580, y: 140, label: 'HAYIR' },
              { id: 'q2', text: 'CI\'lar\ntanımlı mı?', type: 'decision', x: 350, y: 260, ref: 'Madde 3.3', label: 'EVET' },
              { id: 'r2', text: 'KRİTİK HATA!\nCI tanımsız', type: 'end-error', x: 580, y: 260, label: 'HAYIR' },
              { id: 'q3', text: 'Baseline ile\nuyumlu mu?', type: 'decision', x: 350, y: 380, ref: 'Madde 3.2', label: 'EVET' },
              { id: 'r3', text: '✓ BAŞARILI\nBütünlük doğrulandı', type: 'end-success', x: 120, y: 380, label: 'EVET' },
              { id: 'q4', text: 'Değişiklik\nkaydı var mı?', type: 'decision', x: 350, y: 500, ref: 'Madde 3.4', label: 'HAYIR' },
              { id: 'r4', text: '⚠ UYARI!\nİzinsiz değişiklik', type: 'end-error', x: 580, y: 500, label: 'HAYIR' },
              { id: 'r5', text: '✓ BAŞARILI\nKayıtlı değişiklik', type: 'end-success', x: 120, y: 500, label: 'EVET' }
            ],
            edges: [
              { from: 'start', to: 'q1' },
              { from: 'q1', to: 'r1', label: 'HAYIR', direction: 'right' },
              { from: 'q1', to: 'q2', label: 'EVET', direction: 'down' },
              { from: 'q2', to: 'r2', label: 'HAYIR', direction: 'right' },
              { from: 'q2', to: 'q3', label: 'EVET', direction: 'down' },
              { from: 'q3', to: 'r3', label: 'EVET', direction: 'left' },
              { from: 'q3', to: 'q4', label: 'HAYIR', direction: 'down' },
              { from: 'q4', to: 'r4', label: 'HAYIR', direction: 'right' },
              { from: 'q4', to: 'r5', label: 'EVET', direction: 'left' }
            ]
          },
          // Animated Scene — Large drone line-art
          animation: {
            type: 'drone-config-story',
            title: 'Drone Konfigürasyon Hikayesi — Adım Adım'
          },
          story: {
            title: 'Terimler Neden Bu Kadar Önemli?',
            content: `Bir havacılık projesinde, tasarım ekibi ve üretim ekibi arasında basit bir terim anlaşmazlığı düşünün. Tasarım ekibi "konfigürasyon" derken ürünün yazılım ayarlarını kastederken, üretim ekibi fiziksel montaj şemasını anlıyor.

Bu tür bir kopukluk, üretim hattında yanlış parçanın monte edilmesine, test aşamasında beklenmeyen hatalara ve nihayetinde projenin gecikmesine yol açabilir. Madde 3'ün bu detaylı terim tanımları, tam olarak bu tür karışıklıkları önlemek için vardır.

Herkesin aynı dili konuşması, hatasız yönetimin birinci şartıdır.`
          }
        }
      },

      /* ══════════════════════════════════════════
         MADDE 4 — Konfigürasyon Yönetimi Sorumluluğu
         ══════════════════════════════════════════ */
      {
        id: '4',
        number: '4',
        title: 'Konfigürasyon Yönetimi Sorumluluğu',
        status: 'published',
        date: '2026-04-25',
        readTime: '12 dk',
        summary: 'Konfigürasyon yönetimi sorumluluklarının ve yetkilerinin atanması; Düzenleme Makamı (CCB) ve değişiklik onay süreçleri.',
        content: {
          intro: 'Eğer bir süreç sahipsizse, o süreç felakete açılan kapıdır. ISO 10007\'nin 4. Maddesi tam bu noktada devreye girer ve şu temel soruyu sorar: "Bu değişiklikleri kim yapacak, kim onaylayacak ve bir şeyler ters giderse kim hesap verecek?"',
          standardText: `4.1 Sorumluluklar ve yetkiler
Kuruluş, konfigürasyon yönetimi süreci ile ilgili hesap verebilirlik de dahil olmak üzere sorumlulukları ve yetkileri belirlemeli, tanımlamalı ve atamalıdır. Aşağıdakiler dikkate alınmalıdır:
— ürün veya hizmetin karmaşıklığı ve doğası;
— farklı ürün veya hizmet yaşam döngüsü aşamalarının ihtiyaçları;
— konfigürasyon yönetimi sürecine doğrudan dahil olan faaliyetler arasındaki arayüzler;
— uygulama faaliyetlerini doğrulamaktan sorumlu makamın belirlenmesi;
— düzenleme/karar (dispositioning) makamının belirlenmesi.

4.2 Düzenleme (Karar/Onay) makamı
Bir değişikliğin onaylanmasından önce, karar makamı aşağıdakileri doğrulamalıdır:
— önerilen değişikliğin gerekli olduğu ve sonuçlarının kabul edilebilir olacağı;
— değişikliğin uygun şekilde dokümante edildiği ve kategorize edildiği;
— değişikliğin dokümante edilmiş bilgiye, donanıma ve/veya yazılıma uygulanması için planlanan faaliyetlerin tatmin edici olduğu.`,
          explanation: `**Sahipsiz Süreç = Felaket**

Bu madde aslında bize çok temel bir şey söylüyor: Sahipsiz bir süreç, felakete açılan kapıdır. Bir ürünü tasarlarken veya üretirken işler her zaman planlandığı gibi gitmez. Müşteri yeni bir özellik ister, mühendis bir hata fark eder veya tedarikçi bir parçayı değiştirir.

Eskiden fabrikalarda ve yazılım ekiplerinde bir **"Kahramanlık Kültürü" (Hero Culture)** vardı. Bir sorun çıktığında, bir mühendis hemen koda girer veya üretim bandında bir parçayı değiştirip sorunu çözerdi. Ancak bu bireysel çözümler, devasa sistemlerde kimsenin haberi olmayan "gizli değişiklikler" yaratır.

**Madde 4, bu kahramanlık kültürünü reddeder.**

**4.1 — Sorumlulukları Kime Atıyoruz?**
Madde 4.1, organizasyonun konfigürasyon yönetimi sürecindeki tüm sorumlulukları ve yetkileri açıkça belirlemesini şart koşar. Burada dikkate alınması gereken dört kritik boyut vardır: ürünün karmaşıklığı, farklı yaşam döngüsü aşamalarının ihtiyaçları, faaliyetler arasındaki arayüzler ve doğrulama makamının kim olduğu.

**4.2 — Karar Makamı (Dispositioning Authority)**
Bu makam genellikle **Konfigürasyon Kontrol Kurulu (CCB — Configuration Control Board)** olarak adlandırılır. Bir değişikliğe onay vermeden önce üç filtreden geçirir:
- **Gereklilik Testi:** Bu değişiklik gerçekten gerekli mi?
- **Etki Testi:** Donanımı değiştiriyorsak, yazılım ekibinin haberi var mı?
- **Risk Testi:** Değişikliğin riskleri, maliyet ve takvim gecikmeleri kabul edilebilir mi?

Modern ve çevik (agile) şirketlerde bu kurul hantal bir bürokrasi olmak zorunda değildir. Bazen bu yetki, tasarımı yapan ve sonuçlarına doğrudan katlanacak olan "Sorumlu Mühendise" (Responsible Engineer) devredilir. Önemli olan, yetkinin kimde olduğunun baştan **net bir şekilde tanımlanmasıdır.**`,
          keyTerms: [
            { term: 'Dispositioning Authority (Karar Makamı)', definition: 'Bir değişiklik talebini inceleyerek onaylayan, reddeden veya erteleyebilen yetkili organ. Konfigürasyon Kontrol Kurulu (CCB) bu makamın en yaygın kurumsal biçimidir.' },
            { term: 'CCB — Configuration Control Board', definition: 'Konfigürasyon Kontrol Kurulu. Değişiklik tekliflerini değerlendiren, etkilerini analiz eden ve onay kararı veren çok disiplinli kurul.' },
            { term: 'Hesap Verebilirlik (Accountability)', definition: 'Bir kararın veya sürecin sonuçlarından kişisel olarak sorumlu tutulma durumu. Madde 4, bu sorumluluğun organizasyon içinde açıkça atanmasını zorunlu kılar.' },
            { term: 'Sorumlu Mühendis (Responsible Engineer)', definition: 'Çevik ortamlarda CCB\'nin yetki devrettiği ve tasarım kararlarının doğrudan sonuçlarını üstlenen bireysel mühendis.' }
          ],
          // CCB Karar Algoritması Diyagramı
          ccbAlgorithm: {
            title: 'CCB Onay Algoritması — Karar Makamı Mantığı',
            subtitle: 'Madde 4.2 gereği, bir değişiklik talebi aşağıdaki filtrelerden geçer'
          },
          // Savaş Odası Animasyonu
          warRoom: {
            type: 'war-room',
            title: '🎯 Kaptanın Karar Anı — CCB Savaş Odası Simülasyonu',
            subtitle: 'Bir değişiklik talebi geldi. Kurul oturuma geçiyor...'
          },
          // F-35 Veri Görselleştirmesi
          f35Stats: {
            type: 'f35-visualization',
            title: 'F-35 Programı — Hesap Verebilirlik Krizi',
            subtitle: 'Pentagon\'un üst üste 8 yıldır geçemediği mali denetimin perde arkası'
          },
          story: {
            title: 'Dünyanın En Pahalı Uçağı ve Kayıp Parçalar (F-35 Projesi)',
            content: `Bu maddenin önemini anlamak için, dünyanın en büyük savunma organizasyonlarından biri olan ABD Savunma Bakanlığı'nın (Pentagon) başına gelen güncel bir olaya bakalım.

Pentagon, 2018 yılından bu yana girdiği mali denetimlerin hiçbirini geçemedi ve 2025 yılı sonlarında üst üste 8. kez denetimden kaldı. Bu başarısızlığın altındaki en büyük sebeplerden biri, trilyonlarca dolarlık dünyanın en gelişmiş savaş uçağı projesi olan F-35 (Müşterek Taarruz Uçağı) programıydı.

Denetçiler, F-35 programının "Küresel Yedek Parça Havuzu"ndaki (Global Spares Pool) varlıkların değerini ve tam olarak nerede olduklarını doğrulayamadılar. Neden mi? Çünkü bu kadar devasa bir projede parçalar, birden fazla uluslararası ortak ve yüklenici firma arasında dünyayı dolaşıyordu. Ancak "Konfigürasyon Yönetimi Sorumluluğu" (Madde 4) tek bir çatı altında net bir şekilde atanmamıştı.

Açık bir "Düzenleme/Karar Makamı" (Dispositioning Authority) ve hesap verebilirlik yapısı (accountability) kurulmadığı için, fiziksel parçalar 40 farklı ülkedeki depolarda durmasına rağmen sistemde kimin sorumluluğunda oldukları ve konfigürasyonlarının hangi versiyonda olduğu bilinemiyordu. Bu durum, yüz milyonlarca dolarlık bir sistem hatasına ve koskoca Pentagon'un mali raporlarının yanlış çıkmasına neden oldu.

Kıssadan Hisse: İster basit bir mobil uygulama yapın, ister dünyanın en gelişmiş savaş uçağını tasarlayın; eğer değişiklikleri yönetecek, kayıtları tutacak ve onayları verecek yetkililer (Madde 4.1 ve 4.2) net olarak belirlenmemişse, sisteminizdeki en ufak bir büyümede kontrolü tamamen kaybedersiniz.`
          }
        }
      },
      {
        id: '5.1',
        number: '5',
        title: 'Konfigürasyon Yönetimi Süreci ve Planlama',
        status: 'published',
        date: '2026-04-26',
        readTime: '20 dk',
        summary: 'Konfigürasyon yönetimi sürecinin genel yapısı ve CMP (Konfigürasyon Yönetim Planı) oluşturulması.',
        content: {
          intro: 'Madde 5, bize konfigürasyon yönetiminin tesadüflere, kişilerin hafızasına veya "kervan yolda düzülür" mantığına bırakılamayacak kadar kritik bir iş olduğunu söyler. Bu madde, Konfigürasyon Yönetim Planı (CMP - Configuration Management Plan) adını verdiğimiz bir "Proje Anayasası" oluşturmamızı emreder.',
          standardText: `**5.1 Genel:** Kuruluş, bir konfigürasyon yönetimi süreci oluşturmalı, uygulamalı ve sürdürmelidir. Kuruluş, etkili olabilmesi için konfigürasyon yönetimi sürecinin faaliyetlerini koordine etmelidir. Konfigürasyon yönetimi süreci, gerçekleştirileceği bağlamı dikkate alırken, yasal ve düzenleyici şartların uygulanmasının yanı sıra ürün veya hizmet gereksinimlerine (müşterilerin veya ilgili taraflarınkiler dâhil) odaklanmalıdır. Konfigürasyon yönetimi süreci bir konfigürasyon yönetim planında detaylandırılmalıdır.

**5.2 Konfigürasyon yönetimi planlaması:** Konfigürasyon yönetimi planlaması, konfigürasyon yönetimi sürecinin temelidir. Etkili planlama, ürün veya hizmetın yaşam döngüsü boyunca belirli bir bağlamda konfigürasyon yönetimi faaliyetlerini koordine eder. Konfigürasyon yönetimi planlamasının çıktısı, konfigürasyon yönetim planıdır. Belirli bir ürün veya hizmet için konfigürasyon yönetim planı şunları sağlamalıdır:
- dokümante edilmeli ve onaylanmalıdır;
- kontrol altında tutulmalıdır;
- kullanılacak konfigürasyon yönetimi dokümante edilmiş bilgilerini belirlemelidir;
- mümkün olan her yerde kuruluşun ilgili dokümante edilmiş bilgilerine atıfta bulunmalıdır;
- ürün veya hizmetin yaşam döngüsü boyunca konfigürasyon yönetimini yürütmek için gerekli kaynakları ve her türlü sorumluluk ve yetkiyi tanımlamalıdır.`,
          explanation: `Düşünün ki devasa bir gökdelen veya karmaşık bir otonom araç inşa ediyorsunuz. Herkesin ne yapacağını bildiğini sanması yeterli değildir; herkesin aynı plana göre hareket etmesi gerekir. Peki bu "Plan" bize tam olarak ne söyler? İyi bir Konfigürasyon Yönetim Planı sadece kuralları yazmaz; ürünün tüm yaşam döngüsü boyunca bir "işletim sistemi" gibi çalışır. Bu planın içinde şunlar net olarak tanımlanmalıdır:

1. **Hangi Araçlar Kullanılacak?** (Örneğin: Veriler Excel'de mi tutulacak, yoksa özel bir PLM yazılımı mı kullanılacak?)
2. **Kurallar Nelerdir?** (Parçalara numara verirken hangi standart kullanılacak? Bir yazılım güncellendiğinde versiyon numarası 1.1 mi olacak, 2.0 mı?)
3. **Kaynaklar ve Yetkiler Nelerdir?** (Madde 4'te belirlediğimiz onay makamları, bu planda hangi bütçe ve yetkiyle hareket edecek?)

Maddenin çok ince ama kritik bir detayı vardır: *"Planın kendisi de kontrol altında tutulmalıdır."* Yani konfigürasyonu yöneteceğiniz kuralları yazdığınız bu dokümanı da kafanıza göre değiştiremezsiniz. Plan, ürünün pusulasıdır; pusula bozulursa, gemi rotasını kaybeder.`,
          keyTerms: [
            { term: 'CMP (Configuration Management Plan)', definition: 'Konfigürasyon yönetimi sürecinin nasıl işletileceğini tanımlayan, resmi olarak onaylanmış rehber doküman.' },
            { term: 'Single Source of Truth', definition: 'Tüm ekiplerin aynı doğru veriye ulaştığı tek ve merkezi veri kaynağı yönetimi.' }
          ],
          flowchart: {
            title: 'CMP Hazırlama Algoritması',
            type: 'cmp-algorithm'
          },
          animation: {
            title: 'The Symphony of Systems',
            type: 'orchestra-simulation'
          },
          story: {
            title: 'Gerçek Hayattan: Hava Trafik Kontrol Fiyaskosu vs SpaceX',
            content: `Madde 5'in (Planlama ve sürecin dökümante edilmesi) eksikliğinin ne kadar yıkıcı olabileceğini görmek için tarihi bir fiyaskoya bakalım: FAA Advanced Automation System (AAS) Projesi (1982-1994).

1982'de ABD Federal Havacılık İdaresi (FAA), hava trafik kontrol sistemini yenilemek için 3.2 Milyar Dolarlık bir proje başlattı. Ancak projenin başından itibaren "koordine edilmiş, dokümante edilmiş ve sınırları çizilmiş bir Konfigürasyon Yönetim Planı (CMP)" ortada yoktu. Ortak bir plan olmadığı için müşteri ile yazılımcılar arasında iletişim koptu. Sisteme yılda ortalama 500 ila 700 yeni değişiklik talebi geliyordu ve bunları yönetecek bir "Plan" bulunmuyordu. Yazılımcılar takvime uymak için süreçleri atladı. Sonuç? Proje 9 yıl gecikti, bütçe milyarlarca dolar aşıldı ve 1994'te çöktü. Resmi raporlarda batış sebebi netti: "Yetersiz konfigürasyon temel çizgi kontrolü ve plan eksikliği".

Buna karşın modern bir başarı örneği: **SpaceX**. Yüz binlerce parçalık roketler geliştirirken, işin en başında "Yönetilen bir Geliştirme Ortamı" (Managed Development Environment) planı yaptılar. PLM yazılımlarını tüm ekipler için "tek doğru kaynak" (Single Source of Truth) olarak belirlediler. Sadece bir Word dokümanı dahi bu ortak planda versiyon kontrollü saklandı. SpaceX'in "Agile" (Çevik) olması kuralsız olması demek değildir; aksine, sınırları (Madde 5) o kadar iyi planlanmıştır ki, bir mühendis binanın öbür ucundaki mühendisin çalışmasıyla çakışmadan roket tasarlayabilir. Sonuç: Rakiplerinin onda biri maliyetine uzaya roket fırlatmak.`
          },
          checklist: {
            title: 'Sık Yapılan Hatalar ve Kontrol Listesi',
            mistakes: [
              { error: 'Planı Kopyala-Yapıştır Yapmak', description: 'Önceki bir projenin CMP\'sini aynen alıp, yeni projenin özel bağlamını ve yasal şartlarını entegre etmemek.' },
              { error: 'Planı Kutsal Metin Gibi Görmek', description: 'Planı bir kez yazıp bir daha hiç güncellememek veya planın kendisini revizyon kontrolüne tabi tutmamak.' }
            ],
            items: [
              'Şirketinizde/projenizde yazılı, resmi olarak onaylanmış bir Konfigürasyon Yönetim Planı var mı?',
              'Bu plan, ürününüzün donanım, yazılım ve dokümantasyon bilgileri için hangi araçların/yazılımların (örn: PLM, ERP) kullanılacağını net bir şekilde adresliyor mu?',
              'Planda, değişiklik kararlarını verecek kişilerin sorumlulukları ve yetkileri açıkça yazıyor mu?'
            ]
          }
        }
      },
      {
        id: '5.3',
        number: '5.3',
        title: 'Konfigürasyon Tanımlama (Configuration Identification)',
        status: 'published',
        date: '2026-04-05',
        readTime: '15 dk',
        summary: 'Konfigürasyon kalemlerinin seçimi, ürün yapısının belirlenmesi ve baseline kurulması.',
        content: {
          intro: 'Konfigürasyon tanımlama, konfigürasyon yönetiminin en temel adımıdır. Bu bölümde, bir ürünün yapısını nasıl parçalara ayıracağımızı ve her parçayı nasıl tanımlayacağımızı öğreneceğiz.',
          standardText: `Konfigürasyon tanımlama; konfigürasyon kalemlerinin seçimini, bunların teknik açıklamalarını ve bu kalemlere ve bunların açıklamalarına benzersiz tanımlayıcılar atanmasını kapsar.\n\nKonfigürasyon tanımlama şu aktiviteleri içerir:\na) Ürün yapısının ve konfigürasyon kalemlerinin belirlenmesi\nb) Her bir konfigürasyon kalemine benzersiz bir tanımlayıcı atanması\nc) Konfigürasyon kalemlerini tanımlayan belgelerin oluşturulması veya belirlenmesi\nd) Baseline'ların kurulması\n\nÜrün yapısı, ürünün alt bileşenlerinin hiyerarşik düzenlemesini ifade eder. Konfigürasyon kalemleri, konfigürasyon yönetimi uygulanmak üzere seçilen bileşenlerdir.`,
          explanation: `Şimdi bunu bir kahve makinesi ile açıklayalım. Diyelim ki siz bir kahve makinesi üretiyorsunuz ve bu makinenin her parçasını takip etmeniz gerekiyor.\n\n**Adım 1 — Ürün Yapısını Belirleme:**\nKahve makinemizi parçalarına ayıralım:\n- Ana Gövde (Housing)\n- Su Tankı (Water Tank)\n- Kahve Haznesi (Bean Hopper)\n- Öğütücü (Grinder)\n- Demleme Grubu (Brew Group)\n- Kontrol Paneli (Control Panel)\n- Damlama Tablası (Drip Tray)\n\n**Adım 2 — Konfigürasyon Kalemi (CI) Seçimi:**\nHer parça otomatik olarak bir CI olmak zorunda değildir. CI olarak seçeceğimiz parçalar, ayrı ayrı takip edilmesi gereken, değişikliğe tabi olabilecek ve bağımsız olarak test edilebilecek parçalardır.\n\nÖrneğin, bir vida "konfigürasyon kalemi" olmayabilir — ama Öğütücü mutlaka olmalıdır. Çünkü öğütücünün modeli değişebilir, farklı tedarikçiden gelebilir, bakım gerektirebilir.\n\n**Adım 3 — Tanımlayıcı Atama:**\nHer CI'a benzersiz bir numara verilir:\n- CM-KM-001: Ana Gövde\n- CM-KM-002: Su Tankı\n- CM-KM-003: Kahve Haznesi\n- CM-KM-004: Öğütücü\n- CM-KM-005: Demleme Grubu\n- CM-KM-006: Kontrol Paneli\n- CM-KM-007: Damlama Tablası\n\n**Adım 4 — Baseline Kurma:**\nTüm bu parçalar bir araya geldiğinde ve "evet, bu makine bu haliyle onaylandı" dendiğinde, bir baseline kurulmuş olur. Bu, makinenin o andaki fotoğrafıdır. Gelecekteki her değişiklik bu fotoğrafa göre değerlendirilir.`,
          keyTerms: [
            { term: 'Konfigürasyon Kalemi (CI)', definition: 'Konfigürasyon yönetimi uygulanmak üzere seçilen, ayrı ayrı yönetilebilen bir varlık (donanım, yazılım, belge vb.).' },
            { term: 'Baseline', definition: 'Bir ürünün belirli bir zamandaki onaylanmış konfigürasyon durumunu tanımlayan referans noktası.' },
            { term: 'Ürün Yapısı', definition: 'Bir ürünün alt bileşenlerinin hiyerarşik düzenlemesi; ana üründen en küçük parçaya kadar olan ilişkiyi gösterir.' },
            { term: 'Tanımlayıcı (Identifier)', definition: 'Bir konfigürasyon kalemine atanan benzersiz numara veya kod.' }
          ],
          flowchart: {
            title: 'Konfigürasyon Tanımlama Süreci',
            steps: [
              { id: 1, text: 'Ürün Yapısını\nBelirleme', type: 'process' },
              { id: 2, text: 'CI Seçim\nKriterlerini Tanımla', type: 'process' },
              { id: 3, text: 'Konfigürasyon\nKalemlerini Seç', type: 'decision' },
              { id: 4, text: 'Benzersiz\nTanımlayıcı Ata', type: 'process' },
              { id: 5, text: 'CI Belgelerini\nOluştur', type: 'process' },
              { id: 6, text: 'Gözden Geçir\nve Onayla', type: 'decision' },
              { id: 7, text: 'Baseline\nKur', type: 'end' }
            ]
          },
          illustration: {
            type: 'coffee-machine',
            title: 'Kahve Makinesi — Konfigürasyon Kalemleri',
            subtitle: 'Her parçanın üzerine gelerek CI bilgilerini görüntüleyin',
            parts: [
              { id: 'housing', name: 'Ana Gövde', ci: 'CM-KM-001', desc: 'Makinenin dış kaplaması ve ana yapısal elemanı. Tasarım değişikliklerine tabidir.' },
              { id: 'water-tank', name: 'Su Tankı', ci: 'CM-KM-002', desc: 'Çıkarılabilir su deposu. Kapasite ve malzeme değişiklikleri olabilir.' },
              { id: 'bean-hopper', name: 'Kahve Haznesi', ci: 'CM-KM-003', desc: 'Kahve çekirdeklerinin depolandığı bölüm. Kapak tasarımı değişebilir.' },
              { id: 'grinder', name: 'Öğütücü', ci: 'CM-KM-004', desc: 'Kahve çekirdeklerini öğüten mekanizma. Bıçak tipi ve motor farklılıkları olabilir.' },
              { id: 'brew-group', name: 'Demleme Grubu', ci: 'CM-KM-005', desc: 'Kahvenin demlendiği ana ünite. Basınç ve sıcaklık ayarları kritiktir.' },
              { id: 'control-panel', name: 'Kontrol Paneli', ci: 'CM-KM-006', desc: 'Kullanıcı arayüzü ve elektronik kontrol kartı. Yazılım güncellemelerine tabidir.' },
              { id: 'drip-tray', name: 'Damlama Tablası', ci: 'CM-KM-007', desc: 'Dökülen sıvıları toplayan çekmece.' }
            ]
          },
          animation: {
            type: 'coffee-brewing',
            title: '☕ Kahve Demleme Süreci — Canlı Animasyon'
          },
          story: {
            title: 'Gerçek Hayattan: Baseline Neden Önemlidir?',
            content: `Bir havacılık şirketinde çalıştığınızı düşünün. Ürettiğiniz uçağın belirli bir konfigürasyonu onaylanmış ve uçuşa izin verilmiş. Bu, sizin baseline'ınızdır.\n\nBir gün, mühendislerden biri motor kontrol ünitesinin yazılımında bir iyileştirme yapmak ister. Bu değişikliği yapmadan önce önce baseline'a bakar: "Şu an ne var?" sorusunun cevabını bulur. Sonra değişiklik talebini yazar, etkileri analiz edilir ve eğer onaylanırsa — yeni bir baseline oluşturulur.\n\nEğer baseline olmasaydı? Kimse "önceki hali ne idi?" sorusuna cevap veremezdi. Bir sorun çıktığında geriye dönemezdiniz. İşte bu yüzden konfigürasyon tanımlama sürecinin en kritik çıktısı baseline'dır.`
          },
          checklist: null
        }
      },
      {
        id: '5.4',
        number: '5.4',
        title: 'Değişiklik Kontrolü (Change Control)',
        status: 'published',
        date: '2026-05-02',
        readTime: '15 dk',
        summary: 'Değişiklik taleplerinin etki analizi, onay süreçleri ve doğrulaması.',
        content: {
          intro: 'Madde 5.3\'te kahve makinemizin "Baseline" (Temel Çizgi) fotoğrafını çekmiştik ve her şeye bir kimlik vermiştik. Şimdi makinemiz seri üretime girdi. Ancak bir gün, satış departmanından bir telefon geldi: "Müşteriler Su Tankının çok küçük olduğunu söylüyor. Daha büyük bir tank takabilir miyiz?" İşte bu noktada mühendislerin eline tornavidayı alıp kafalarına göre yeni bir su tankı takmalarını engellemek için Madde 5.4 devreye girer.',
          standardText: `5.4.1 Genel
Konfigürasyon bilgisinin ilk yayınlanmasından sonra, tüm değişiklikler kontrol edilmelidir. Bir değişikliğin olası sonuçları, müşteri gereksinimleri ve konfigürasyon temel çizgisi, önerilen bir değişikliği veya ödünü (concession) işleme koymak için gereken kontrol derecesini etkileyecektir. Değişikliği kontrol etme süreci dokümante edilmeli ve şunları içermelidir: değişikliğin tanımı, gerekçesi ve belgelenmiş bilgisi; kategorizasyon... değerlendirme... değişikliğin nasıl karara bağlanacağının detayları; değişikliğin nasıl uygulanacağı ve doğrulanacağının detayları.

5.4.2 Değişiklik ihtiyacının başlatılması, tanımlanması ve dokümante edilmesi
Bir değişiklik kuruluş, müşteri veya dış tedarikçi tarafından başlatılabilir. Karar makamına değerlendirme için sunulmadan önce, tüm değişiklik teklifleri tanımlanmalı ve dokümante edilmiş bilgi olarak muhafaza edilmelidir.

5.4.3 Değişikliğin değerlendirilmesi
Önerilen değişiklikle ilgili değerlendirmeler yapılmalıdır... Herhangi bir değerlendirmenin kapsamı karmaşıklığa dayanmalı ve şunları içermelidir: teknik faydalar; riskler; sözleşme, takvim ve maliyetler üzerindeki olası sonuçlar.

5.4.4 Değişikliğin karara bağlanması (Disposition)
Her bir önerilen değişiklik için karar makamını tanımlayan bir süreç oluşturulmalıdır... Önerilen bir değişiklik değerlendirildikten sonra, karar makamı değerlendirmeyi gözden geçirmeli ve değişikliğin karara bağlanmasına karar vermelidir.

5.4.5 Değişikliğin uygulanması ve doğrulanması
Onaylanmış bir değişikliğin uygulanması normalde şunları içerir: konfigürasyon bilgisindeki değişikliklerin yayınlanması... ilgili iç ve dış paydaşlar tarafından alınan aksiyonlar... Uygulamadan sonra, onaylanan değişikliğe uygunluk doğrulanmalıdır.`,
          explanation: `**Değişiklik Süreci: 4 Adımlı Cerrahi Operasyon**

**Adım 1 — Başlatma (Initiation - 5.4.2):** Satış ekibi, "Daha Büyük Su Tankı İsteği" başlıklı resmi bir "Değişiklik Talebi" (Change Request) formu doldurur. Sisteme bir kayıt açılır.

**Adım 2 — Değerlendirme (Evaluation - 5.4.3):** Bu tankı büyütmek basit bir iş gibi görünebilir, ancak "Etki Analizi" yapılmalıdır. Mühendisler inceler: Daha büyük tank Ana Gövde'ye (CM-KM-001) sığacak mı? Su ağırlığı artacağı için pompanın gücü yetecek mi? Maliyetimiz ne kadar artacak?

**Adım 3 — Karar / Onay (Disposition - 5.4.4):** Elde edilen tüm maliyet, risk ve tasarım raporları Konfigürasyon Kontrol Kurulu'nun (CCB) önüne gelir. Kurul bir hakem gibi karar verir: "Evet, bu değişiklik onaylandı, ancak sadece V2 modelinden itibaren geçerli olacak."

**Adım 4 — Uygulama ve Doğrulama (Implementation & Verification - 5.4.5):** Burası en kritik noktadır! Değişiklik onaylandıktan sonra yeni su tankının çizimleri güncellenir ve üretim hattına gönderilir. Ancak süreç burada bitmez; ilk üretilen makinede yeni tankın sızdırmazlık testleri yapılır. Gerçekten çizimdeki gibi üretildi mi? Doğrulaması (Verification) yapılmayan hiçbir değişiklik tamamlanmış sayılmaz.`,
          keyTerms: [
            { term: 'Değişiklik Talebi (Change Request - CR)', definition: 'Bir konfigürasyon kaleminde yapılması istenen değişikliğin resmi olarak başlatıldığı doküman.' },
            { term: 'Etki Analizi (Impact Analysis)', definition: 'Önerilen bir değişikliğin sistemin diğer parçaları, maliyet, takvim ve performans üzerindeki etkilerinin değerlendirilmesi (Kelebek Etkisi).' },
            { term: 'Doğrulama (Verification)', definition: 'Uygulanan fiziksel değişikliğin, onaylanan tasarıma ve karara birebir uygun olduğunun teyit edilmesi süreci.' }
          ],
          flowchart: {
            title: 'Arka Planda Çalışan Yazılım Algoritması (Akış Şeması)',
            steps: [
              { id: 1, text: 'Tetikle\nCR Kaydet', type: 'process' },
              { id: 2, text: 'Sorgula\nArayüz Bağlantıları', type: 'process' },
              { id: 3, text: 'Hesapla\nÇarpışma Var mı?', type: 'decision' },
              { id: 4, text: 'Yönlendir\nOnay Görevi (CCB)', type: 'process' },
              { id: 5, text: 'Uygula ve\nDoğrula', type: 'end' }
            ]
          },
          animation: {
            type: 'digital-butterfly',
            title: 'Dijital Kelebek Etkisi — Etki Analizi Simülasyonu',
            subtitle: 'Kontrolsüz bir değişiklik, sistemde göremediğiniz hataları tetikler.'
          },
          story: {
            title: 'Gerçek Hayattan: Uzay Mekiği "STS-108" ve Tersine Çevrilen Formül',
            content: `Madde 5.4.5'in (Uygulama ve Doğrulama) neden kanla ve terle yazılmış bir kural olduğunu anlamak için NASA'nın Space Shuttle (Uzay Mekiği) programında yaşanan "STS-108" olayına (2001 yılı) yakından bakalım.

NASA mühendisleri, Uzay Mekiği'nin Ana Motoru'ndaki (SSME) yanma odası basınç sensöründe bir ölçüm sapması (bias) fark etmişlerdi. Bu sensör, motorun yakıt/oksijen karışım oranını kontrol ediyordu. Sorunu çözmek için uçuş yazılımının katsayılarında bir "Değişiklik" yapılmasına karar verildi (Madde 5.4.2 ve 5.4.3 uygulandı).

Ancak, değişiklik kararı alındıktan sonra iletişim koptu. Yazılım ekibi, katsayıyı düzeltmek yerine yanlışlıkla tam tersi yönde değiştirdi. Daha da kötüsü, Madde 5.4.5'te emredilen "Uygulama Sonrası Doğrulama (Verification)" adımı uçuş öncesi simülasyonlarda tespit edilemeyecek kadar yetersiz yapıldı.

Sonuç? Bu hatalı yazılım katsayısı, tespit edilene kadar tam 3 farklı uzay mekiği uçuşunda (STS-108, STS-109 ve STS-110) kullanıldı! Her uçuşta motorlar beklenenden daha düşük performans gösterdi. Şans eseri, hata bir yörünge faciasına veya fırlatma iptaline neden olacak kadar büyük değildi, ancak NASA bu hatayı ancak uçuşlar bittikten sonra, verileri geri dönük incelediğinde bulabildi.

Kıssadan Hisse: Bir değişikliği harika bir şekilde planlayıp onaylayabilirsiniz. Ancak onu sisteme uyguladıktan sonra doğru uygulandığını doğrulamazsanız (Verify), o değişiklik bir iyileştirme değil, pimi çekilmiş bir bombaya dönüşür.`
          },
          checklist: {
            title: 'Sık Yapılan Hatalar ve "Hemen Uygula" Kontrol Listesi',
            mistakes: [
              { error: 'Arayüzleri (Interfaces) Unutmak', description: 'Bir parçayı değiştirirken, onunla elektronik veya fiziksel olarak temas eden diğer parçaların etki analizini yapmayı unutmak (Kelebek etkisi).' },
              { error: 'Gölge Değişiklikler (Shadow Changes)', description: 'Sahadaki mühendisin, "Böylesi daha iyi çalışıyor" diyerek CCB onayından geçmeden, kendi inisiyatifiyle sisteme müdahale etmesi ve bunun kayıt altına alınmaması.' }
            ],
            items: [
              'Şirketinizde tasarım, yazılım veya parça değişimi için standart bir "Değişiklik Talep (CR)" formu var mı?',
              'Bu talepleri teknik, takvim ve maliyet açısından değerlendirip (Etki Analizi) onaylayan bir Konfigürasyon Kontrol Kurulunuz (CCB) var mı?',
              'Değişiklik sahaya / üretime yansıdıktan sonra, yapılan fiziksel değişikliğin kağıt üzerindeki çizimle/kararla birebir aynı olduğunu denetleyen bir Doğrulama (Verification) mekanizmanız var mı?'
            ]
          }
        }
      },
      {
        id: '5.5',
        number: '5.5',
        title: 'Konfigürasyon Durum Muhasebesi (Status Accounting)',
        status: 'published',
        date: '2026-05-02',
        readTime: '15 dk',
        summary: 'Sahadaki varlıkların izlenebilirliği, dijital ikiz ve raporlama mekanizmaları.',
        content: {
          intro: 'Bu maddeye havalı bir isim verilmiş ("Durum Muhasebesi"), ancak aslında yaptığı iş çok basittir: Sistemin Günlüğü ve Hafızası olmak. Madde 5.3\'te tasarladığımız ve Madde 5.4\'te değişikliklerini kontrol ettiğimiz ürünler sahaya çıktığında, onların anlık durumunu bilmemizi sağlayan tek mekanizma budur.',
          standardText: `5.5.1 Genel
Konfigürasyon durum muhasebesi faaliyeti, bir ürün veya hizmet ile onun konfigürasyon bilgileriyle ilgili dokümante edilmiş bilgi ve raporlarla sonuçlanır. Kuruluş, verimli bir konfigürasyon yönetimi sürecini desteklemek ve etkin kılmak için ürün veya hizmetin yaşam döngüsü boyunca konfigürasyon durum muhasebesi faaliyetlerini gerçekleştirmelidir.

5.5.2 Dokümante Edilmiş Bilgi
Konfigürasyon tanımlama ve değişiklik kontrol faaliyetleri sırasında, konfigürasyon durum muhasebesi dokümante edilmiş bilgisi oluşturulacaktır. Bu bilgi, görünürlüğe, izlenebilirliğe ve gelişen konfigürasyonun verimli yönetimine olanak tanır. Tipik olarak şu detayları içerir:
- konfigürasyon bilgisi (kimlik numarası, başlık, geçerlilik tarihleri, revizyon durumu, değişiklik tarihçesi ve herhangi bir temel çizgiye dâhil edilmesi gibi);
- ürün veya hizmet konfigürasyonu (parça numaraları, ürün tasarımı veya üretim/inşa durumu gibi);
- yeni konfigürasyon bilgisinin yayınlanma durumu;
- değişikliklerin işlenmesi.

Bilgilerin bütünlüğünü korumak için... konfigürasyon kalemlerinin ve ilgili bilgilerin şu özelliklere sahip bir ortamda tutulması önerilir: gerekli koşullarla orantılı; bütünlük kaybına veya yetkisiz değişime karşı koruma sağlayan; felaket kurtarma (disaster recovery) için olanaklar sağlayan; ihtiyaç duyulan yerde ve zamanda kullanıma uygun ve erişilebilir olan; veri geri çağırmaya (retrieval) izin veren.

5.5.3 Raporlar
Konfigürasyon yönetimi amaçları için çeşitli türlerde raporlara ihtiyaç duyulacaktır. Bu raporlar bireysel konfigürasyon birimlerini veya ürün ya da hizmetin tamamını kapsayabilir. Tipik raporlar şunları içerir:
- belirli bir konfigürasyon temel çizgisindeki (baseline) konfigürasyon bilgilerinin listesi;
- konfigürasyon birimlerinin ve bunların temel çizgilerinin listesi;
- mevcut revizyon durumu ve değişiklik tarihçesinin detayları;
- değişiklikler ve ödünler (concessions) hakkında durum raporları;
- teslim edilen ve bakımı yapılan (idame edilen) bir konfigürasyonun durum detayları (örn. parça ve izlenebilirlik numaraları ile bunların revizyon durumu).`,
          explanation: `**Sistemin Günlüğü ve Hafızası**

Kahve makinesi metaforumuza geri dönelim. Makinemizi tasarladık ve dünya çapında 10.000 adet sattık. Aradan 2 yıl geçti ve teknik servise bir telefon geldi: "Kadıköy şubesindeki makinenin ana kartı yandı!"

Teknisyenin depodan yeni bir kart alıp yola çıkmadan önce şu hayati soruları cevaplaması gerekir:
1. Kadıköy'deki makine V1.0 mi, yoksa su tankı büyütülmüş V2.0 mi?
2. Daha önce o makinede hiç parça değişimi (bakım) yapıldı mı?
3. O makinede yazılımın hangi sürümü yüklü?

Eğer Madde 5.5 işletilmiyorsa, bu soruların cevabını makineyi sökmeden bilemezsiniz. Şirket "Kör" olmuştur.

Durum muhasebesi, sahada çalışan her bir makinenin (As-Maintained Konfigürasyon) anlık durumunu dijital olarak kayıt altında tutar. Yetkisiz erişimi engeller, silinmelere karşı yedekleme (disaster recovery) yapar. Yöneticiler "Bana eski versiyon pompası arızalanan makinelerin raporunu dök" dediğinde, o Raporu (Madde 5.5.3) saniyeler içinde sunar.`,
          keyTerms: [
            { term: 'Durum Muhasebesi (Status Accounting)', definition: 'Sistemin kurumsal hafızasıdır. "Şu an elimizde ne var, kim ne zaman değiştirdi?" sorularının kayıt altına alınmasıdır.' },
            { term: 'As-Maintained (Bakımı Yapılan) Konfigürasyon', definition: 'Ürünün müşteriye teslim edildikten sonra sahada çalışan, bakım ve onarımlarla güncellenen fiziksel durumudur.' },
            { term: 'Disaster Recovery (Felaket Kurtarma)', definition: 'Veri kaybı yaşanması durumunda konfigürasyon bilgilerinin güvenli yedeklerden geri getirilmesi işlemidir.' },
            { term: 'Traceability (İzlenebilirlik)', definition: 'Bir parçanın veya bilginin geçmişteki tüm yaşam döngüsünün ve değişimlerinin geriye dönük takip edilebilmesidir.' }
          ],
          flowchart: {
            title: 'Konfigürasyon Durum Muhasebesi Algoritması (Veri Tabanı Mantığı)',
            steps: [
              { id: 1, text: 'Olay Dinleyici\nYeni kayıt var mı?', type: 'process' },
              { id: 2, text: 'Veri İşleme\nİzlenebilirlik ve Zaman Damgası', type: 'process' },
              { id: 3, text: 'Güvenlik & Yedekleme\nDisaster Recovery', type: 'process' },
              { id: 4, text: 'Kullanıcı Sorgusu\nRapor İsteği', type: 'decision' },
              { id: 5, text: 'Çıktı\nÖzet Rapor Oluştur', type: 'end' }
            ]
          },
          animation: {
            type: 'digital-twin',
            title: 'Makinenin Dijital İkizi (Digital Twin) — CMDB Simülasyonu',
            subtitle: 'Ürününüz fabrikadan çıktıktan sonra onu koruyan şey metal değil, veridir.'
          },
          story: {
            title: 'Gerçek Hayattan: Pentagon\'un 8 Kez Üst Üste Kaldığı Trilyonluk Denetim (F-35 Skandalı)',
            content: `Konfigürasyon Durum Muhasebesi yapılmadığında dünyanın en büyük organizasyonlarının bile nasıl çaresiz kaldığını görmek için ABD Savunma Bakanlığına (Pentagon) bakalım.

Pentagon, devasa bütçesi ve sistemlerine rağmen 2018 yılından bu yana girdiği mali denetimlerin (Audit) hiçbirini geçemedi ve üst üste 8. kez denetimden kaldı. Bu muazzam başarısızlığın altındaki en büyük suçlu, dünyanın en gelişmiş uçağı olan F-35 (Müşterek Taarruz Uçağı) programının veri yönetimiydi.

Denetçiler, F-35 programının "Küresel Yedek Parça Havuzu"ndaki (Global Spares Pool) parçaları incelemek istediler. Ancak Pentagon; bu varlıkların gerçekte var olup olmadığını, sayıca eksiksiz olup olmadığını ve tam olarak hangi konfigürasyonda olduklarını doğrulayacak "doğru ve güvenilir bir rapor/veri (Durum Muhasebesi Kaydı)" sunamadı.

Parçalar fiziksel olarak 40 farklı ülkedeki depolarda mevcuttu, ancak dijital sistemde "Görünmez" durumdaydılar. Hangi parçanın hangi değişikliği aldığı veya hangi uçağa takılabileceği bilinemediği için, devasa bir lojistik körlük yaşandı.

Kıssadan Hisse: Bir parçanın deponuzda fiziksel olarak durması hiçbir şey ifade etmez. Eğer o parçanın "Durum Muhasebesini" (Clause 5.5) yani hangi versiyonda olduğunu, geçmişini ve sistemdeki karşılığını anlık olarak raporlayamıyorsanız, o varlık aslında sizin kontrolünüzde değildir. Geçmişini unutan bir sistem, geleceğini yönetemez.`
          },
          checklist: {
            title: '"Hemen Uygula" Kontrol Listesi',
            items: [
              'Sahadaki (müşterideki) her bir ürününüzün seri numarası bazında şu anda tam olarak hangi versiyon (yazılım/donanım) konfigürasyonunda çalıştığını sistemden tek tuşla görebiliyor musunuz?',
              'Ürünlerinize ait geçmiş konfigürasyon ve değişiklik verileri, siber saldırılara ve yetkisiz değişikliklere karşı güvenli, "Felaket Kurtarma (Disaster Recovery)" yedeği olan bir sunucuda tutuluyor mu?',
              'Tasarım ekibi "Şu an sahada V1.0 eski pompasını kullanan kaç makinemiz var?" diye bir rapor (Report) istediğinde, bunu hatasız ve hızlıca dökümante edebiliyor musunuz?'
            ]
          }
        }
      },
      {
        id: '5.6',
        number: '5.6',
        title: 'Konfigürasyon Tetkiki (Configuration Audit)',
        status: 'published',
        date: '2026-05-02',
        readTime: '15 dk',
        summary: 'FCA ve PCA denetimleri, fiziksel ve dijital uyuşmazlıkların tespiti.',
        content: {
          intro: 'Her şeyi planladık, parçalara kimlik verdik, değişiklikleri yönettik ve kayıtları tuttuk. Şimdi fabrikamızda üretilen ilk seri üretim kahve makinesi (CM-KM-000 serisi) kalite kontrol masasında duruyor. Müşteriye (veya mağazalara) gönderilmeden önce, ISO 10007 bizden bu makineyi iki farklı "Mahkeme"den (Tetkik/Audit) geçirmemizi ister.',
          standardText: `5.6.1 Genel
Bir ürünün kendi gereksinimlerine ve ürün konfigürasyon bilgilerine uygun olup olmadığını belirlemek için, dokümante edilmiş prosedürlere uygun olarak konfigürasyon tetkikleri yapılmalıdır. İki tür konfigürasyon tetkiki vardır:
- işlevsel konfigürasyon tetkiki (FCA - Functional Configuration Audit): bu, bir konfigürasyon biriminin kendi ürün konfigürasyon bilgisinde belirtilen işlevsel ve performans karakteristiklerine ulaştığını doğrulamak için yapılan resmi bir incelemedir;
- fiziksel konfigürasyon tetkiki (PCA - Physical Configuration Audit): bu, bir konfigürasyon biriminin kendi ürün konfigürasyon bilgisinde belirtilen fiziksel karakteristiklere ulaştığını doğrulamak için yapılan resmi bir incelemedir.

Bir konfigürasyon biriminin resmi kabulünden önce bir konfigürasyon tetkiki gerekebilir. Bu tetkik, diğer doğrulama, gözden geçirme, test veya muayene biçimlerinin yerini alması amacıyla yapılmaz, ancak bu faaliyetlerin sonuçlarından etkilenecektir.`,
          explanation: `**Madde 5.6'yı İnsan Diliyle Anlamak (Kahve Makinesi Metaforu)**

1. **İşlevsel Konfigürasyon Tetkiki (FCA):** Burası "Bu makine yapması gereken işi yapıyor mu?" diye sorduğumuz yerdir.
Örnek: Tasarım dokümanlarında (Gereksinimler) makinenin suyu tam 92°C'ye ısıtması ve kahveyi 15 barlık basınçla demlemesi gerektiği yazıyor. FCA sırasında makineyi çalıştırırız. Sensörlerle suyu ve basıncı ölçeriz. Eğer su 92°C'de ve basınç 15 bar'da ise, makine FCA'dan geçer.

2. **Fiziksel Konfigürasyon Tetkiki (PCA):** İşte burası şirketlerin en çok çuvalladığı yerdir! PCA, "Bu makine kusursuz çalışıyor olabilir ama, gerçekten çizdiğimiz ve onayladığımız parçalarla mı üretilmiş?" diye sorar.
Örnek: Makinenin içini açarız. Ürün Ağacına (BOM) bakarız. BOM'da "Öğütücü Modeli: CM-KM-004 V2.0" yazmaktadır. Ancak üretim bandındaki usta, V2.0 parçası kalmadığı için inisiyatif kullanıp depodan eski "V1.0" öğütücüsünü takmıştır. Makine o an kahve yapıyor (FCA'yı geçti) olsa bile, içindeki parça konfigürasyon planıyla eşleşmediği için PCA'dan kalır. Aynı şekilde, Kontrol Panelindeki yazılım sürümü dokümanda v1.2 yazarken ekranda v1.1 görünüyorsa, PCA yine başarısız olur.

Kısacası; FCA makinenin yeteneğini, PCA ise makinenin anatomisinin dijital kayıtlarla (Madde 5.5) eşleşip eşleşmediğini test eder. İkisi de geçilmeden ürün müşteriye teslim edilemez (Formal Acceptance).`,
          keyTerms: [
            { term: 'FCA (İşlevsel Konfigürasyon Tetkiki)', definition: 'Ürünün beklenen performans ve fonksiyonları yerine getirip getirmediğinin (çalışıp çalışmadığının) test edilmesidir.' },
            { term: 'PCA (Fiziksel Konfigürasyon Tetkiki)', definition: 'Ürünün içine konulan fiziksel donanımların ve yüklü yazılımların, mühendislik onaylı dijital ürün ağacı (BOM) ile birebir aynı olup olmadığının test edilmesidir.' },
            { term: 'As-Built vs As-Designed', definition: 'Üretilen fiziksel donanım (As-Built) ile kağıt üzerindeki dijital tasarım (As-Designed) arasındaki uyum karşılaştırmasıdır.' }
          ],
          flowchart: {
            title: 'Konfigürasyon Tetkiki (Audit) Algoritması',
            steps: [
              { id: 1, text: 'Girdi:\nKonfigürasyon Birimini Seç', type: 'process' },
              { id: 2, text: 'FCA:\nGerçekleşen Performans = Şartname?', type: 'decision' },
              { id: 3, text: 'PCA:\nFiziksel Parça/Sürüm = Onaylı BOM?', type: 'decision' },
              { id: 4, text: 'Hata:\nUyumsuzluk Raporu Üret', type: 'process' },
              { id: 5, text: 'Onay:\nTeslimata İzin Ver (Release)', type: 'end' }
            ]
          },
          animation: {
            type: 'ar-audit',
            title: 'AR ile Hakikat Aynası (AR Audit Simulation)',
            subtitle: 'Bir denetim gerçeğin anıdır. Kağıt üzerindeki tasarım ile elinizdeki metal eşleşmiyorsa, ürün dışarı çıkamaz.'
          },
          story: {
            title: 'Gerçek Hayattan: Eksik Yazılım Dosyasının Düşürdüğü Uçak (Airbus A400M)',
            content: `Fiziksel Konfigürasyon Tetkikinin (PCA) sadece cıvataları veya donanımı değil, yazılım yüklemelerini de denetlemesinin ne kadar hayati olduğunu anlamak için havacılık tarihindeki trajik bir olaya bakalım.

Tarih 9 Mayıs 2015. Airbus'ın yeni nesil askeri nakliye uçağı A400M, İspanya'da test uçuşu için havalandıktan kısa bir süre sonra düştü ve 4 mürettebat hayatını kaybetti.

Kazanın nedeni mekanik bir arıza veya motorun kötü tasarlanması değildi. Kaza, uçağın son montaj hattındaki konfigürasyon kurulumu sırasında yapılan bir hata yüzünden gerçekleşmişti. Üretim sürecinde, motorları kontrol eden Elektronik Kontrol Ünitelerine (ECU) yazılım yüklenirken, motor tork kalibrasyon verilerini içeren kritik bir konfigürasyon dosyası (parametre dosyası) sisteme yüklenmemişti.

Dosya eksik olduğu için yazılım motorları doğru okuyamadı ve üç motor birden uçuş sırasında havada donarak uçağın düşmesine neden oldu.

**Kıssadan Hisse (Neden PCA Önemlidir?)**: Eğer uçak test uçuşuna teslim edilmeden önce, donanımların içindeki yazılımların ve konfigürasyon dosyalarının, "Temel Çizgi"deki (Baseline) referans listesiyle birebir aynı olup olmadığını denetleyen kusursuz bir PCA yapılsaydı, o dosyanın eksik olduğu tespit edilecekti. Bir cihazın çalışıyor gibi görünmesi (FCA) onun doğru konfigürasyonda (PCA) olduğu anlamına gelmez.`
          },
          checklist: {
            title: '"Hemen Uygula" Kontrol Listesi & Sık Yapılan Hatalar',
            items: [
              '⚠️ HATA: Denetimi Sadece "Donanım" Sanmak. Şirketlerin PCA yaparken sadece metal parçaların seri numaralarına bakıp, donanımın içine gömülü yazılım sürümünü kontrol etmeyi unutması.',
              '⚠️ HATA: "Çalışıyorsa Dokunma" Mantığı. Bir ürün FCA testini geçip çalıştığında, mühendislerin "Nasıl olsa çalışıyor, fiziksel PCA kontrolüne gerek yok" demesi.',
              '✅ Ürünlerinizi teslim etmeden önce, spesifikasyonlardaki performansı verip vermediğini resmi olarak ölçen bir FCA süreciniz var mı?',
              '✅ Üretim hattından çıkan ürünün içindeki her bir fiziksel parçanın VE yazılım sürümünün, güncel "Ürün Ağacı (BOM)" ile birebir eşleştiğini kontrol eden bir PCA mekanizmanız var mı?',
              '✅ Denetimlerde bulunan herhangi bir uyumsuzluk, manuel olarak düzeltilmek yerine resmi "Değişiklik Kontrolü" sürecine geri besleniyor mu?'
            ]
          }
        }
      },
      {
        id: 'annex-a',
        number: 'Ek A',
        title: 'Konfigürasyon Yönetim Planı (CMP) Yapısı',
        status: 'published',
        date: '2026-05-02',
        readTime: '18 dk',
        summary: 'Savunma Sanayii projeleri için CMP anayasasının kurulması ve PLM icrası.',
        content: {
          intro: 'Bir kahve makinesi üretirken işler nispeten basitti. Ancak şimdi TSK için devasa bir "Milli Uzun Menzilli Hava Savunma Sistemi" tasarladığımızı düşünelim. Bu sistemin içinde radarlar, füze fırlatma araçları, komuta kontrol merkezleri ve milyonlarca satır yazılım var. Ana yüklenici sizsiniz ama radarı başka bir firma, füzeyi başka bir firma üretiyor. Eğer bu kaosu yönetecek bir "Anayasa" yani Konfigürasyon Yönetim Planı (CMP) yazmazsanız proje milyarlarca dolar zarara uğrar.',
          standardText: `Ek A: Konfigürasyon yönetim planının yapısı ve içeriği
A.1 Genel
Bir konfigürasyon yönetim planı, içerik hakkında rehberlik de sağlayan aşağıdaki başlıklarda verilen konuları ele alacak belirli bölümlere izin verecek şekilde yapılandırılmalıdır. (Türk Savunma Sanayii Ömür Devri Yönetimi Platformu - TSSÖDYP'ye göre; Konfigürasyon yönetim planı, proje başında yapılıp bitirilen bir aktivite değil, ihtiyaca cevap verecek şekilde devam eden sürekli bir faaliyettir ve müşteri tarafından onaylanması suretiyle yürürlüğe girer.)

A.2 Giriş Bölümü
Planın amacı ve kapsamı; Planın uygulandığı ürün/hizmet ve konfigürasyon birimlerinin tanımı; Takvim; Kullanılacak konfigürasyon yönetimi araçlarının (yazılımlarının) tanımı; İlgili dokümante edilmiş bilgilerin listesi ve karşılıklı ilişkileri.

A.3 Politikalar (Organizasyon ve Sorumluluklar)
Müşteri ve tedarikçilerle (alt yüklenicilerle) üzerinde mutabakata varılan konfigürasyon yönetimi politikaları... ilgili tarafların organizasyonu, sorumlulukları ve yetkileri... konfigürasyon birimlerinin seçimi için kriterler detaylandırılmalıdır.

A.4 - A.7 (Temel Süreçlerin Planlanması)
Plan şunları detaylandırmalıdır:
- Konfigürasyon Tanımlama: İsimlendirme ve numaralandırma kuralları (konvansiyonları), oluşturulacak konfigürasyon temel çizgileri (baselines).
- Değişiklik Kontrolü: Karar makamının (CCB) diğer paydaşlarla ilişkisi ve değişiklikleri (ve sapmaları/feragatleri) işleme yöntemleri.
- Konfigürasyon Durum Muhasebesi: Verilerin toplanması, işlenmesi ve arşivlenmesi yöntemleri ile raporların içerik ve formatı.
- Konfigürasyon Tetkiki (Denetimi): Proje takvimi içerisinde gerçekleştirilecek konfigürasyon tetkiklerinin (FCA/PCA) listesi ve zamanlaması.`,
          explanation: `**CMP Yapısını İnsan Diliyle Anlamak (Savunma Sanayii Metaforu)**

İyi bir Savunma Sanayii CMP'si şu bölümlerden oluşur:
1. **Kapsam ve Giriş (Introductory Section):** Bu plan neyi kapsıyor? Füzenin içindeki harp başlığı dahil mi? Kullanılacak ortak PLM (Ürün Ömür Devri Yönetimi) yazılımı hangisi? Bu kurallar belirlenir.
2. **Organizasyon ve Sorumluluklar (Policies):** Rollerin dağıtımıdır. Örneğin, "Radardaki değişiklikleri Alt Yüklenici onaylayabilir, ancak füzeyi ve sistemi etkileyen her değişiklik Savunma Sanayii Başkanlığı'nın (Müşteri) yer aldığı Konfigürasyon Kontrol Kurulu'na (CCB) gelmek zorundadır" kuralı buraya yazılır.
3. **Tanımlama ve Numaralandırma Kuralı:** Sistemdeki her kabloya ve yazılıma isim verirken NATO Stok Numarası (NSN) mı kullanılacak yoksa şirkete özgü bir format mı? Sürüm numaraları "v1.0" şeklinde mi artacak? Bu standartlar belirlenir.
4. **Değişiklik Yönetimi Akışı (Change Control):** Sahadaki bir asker sistemsel bir hata bulup "Mühendislik Değişiklik Teklifi (MDT)" yaptığında, bu talep hangi dijital formla doldurulacak ve hangi makamlardan kaç gün içinde geçecek? Bu yol haritası çizilir.
5. **Tetkik Takvimi (Audit Schedule):** Ürün TSK'ya teslim edilmeden önce FCA/PCA hangi test sahasında, hangi prosedürle yapılacak? Bunlar plana dahil edilir.

Kısacası CMP; "Biz bu projede değişiklikleri nasıl yöneteceğiz?" sorusunun, projeye başlamadan önce taraflarca imzalanmış ve kanun hükmünde olan askeri bir savaş planıdır.`,
          keyTerms: [
            { term: 'CMP (Configuration Management Plan)', definition: 'Bir projedeki konfigürasyon kurallarını, yetkileri, PLM araçlarını ve standartları belirleyen anayasa.' },
            { term: 'MDT (Mühendislik Değişiklik Teklifi)', definition: 'Sahadan veya ekiplerden gelen resmi değişiklik isteği formudur.' },
            { term: 'PLM (Product Lifecycle Management)', definition: 'CMP kurallarının dijital ortama döküldüğü ve sürecin icra edildiği yazılımdır.' }
          ],
          flowchart: {
            title: 'CMP İcra Algoritması (PLM Kural Doğrulama Mantığı)',
            steps: [
              { id: 1, text: 'Girdi:\nYeni Konfigürasyon / Değişiklik Talebi', type: 'process' },
              { id: 2, text: 'Tanımlama Kontrolü:\nİsimlendirme Formatı Uygun mu?', type: 'decision' },
              { id: 3, text: 'Yetki Kontrolü:\nKullanıcı Yetki Matrisinde var mı?', type: 'decision' },
              { id: 4, text: 'Rota Belirleme:\nSınıf 1 (Müşteri) mi, Sınıf 2 (İç) mi?', type: 'process' },
              { id: 5, text: 'Kayıt:\nDurum Muhasebesi Günlüğüne Yaz', type: 'end' }
            ]
          },
          animation: {
            type: 'cmp-defense-ui',
            title: 'Dijital Anayasa (Defense PLM UI Animasyonu)',
            subtitle: 'Modern savunma sanayiinde CMP, kağıt üzerinde kalan bir metin değil; yazılımın içine gömülen dijital bir filtre duvarıdır.'
          },
          story: {
            title: 'Gerçek Hayattan: Dünyaya Yayılan Ekipmanlar ve "Plan"sızlığın Bedeli',
            content: `Sadece bir yazılım (PLM) almanın yeterli olmadığını, bu yazılımın içine gömülecek "Resmi ve Harmonize Edilmiş Bir CMP"nin eksikliğinin nasıl felaketlere yol açtığını gösteren çarpıcı bir savunma sanayii vaka çalışmasına bakalım.

Küresel çapta faaliyet gösteren büyük bir Havacılık ve Savunma (Aerospace & Defense) yüklenicisi, askeri uçak operasyonlarını desteklemek için dünya çapındaki askeri üslere "Yer Test ve Destek Ekipmanları" sağlıyordu. Yıllar geçtikçe müşteri ordudan sürekli şikayetler gelmeye başladı. Sahaya onarıma giden mühendisler, ellerindeki dokümanların ve yedek parçaların o üste bulunan destek ekipmanıyla uyumsuz olduğunu fark edip, işlemi yapamadan geri dönüyorlardı. Sistem çıkmaza girmiş ve sözleşme iptalinin eşiğine gelinmişti.

Şirket yönetimi şaşkındı çünkü ellerinde milyonlarca dolarlık kurumsal bir PDM/PLM yazılımı vardı. Bağımsız denetçiler çağrıldığında sorunun kök nedeni ortaya çıktı: Şirketin, tüm üslerin ve alt yüklenicilerin ihtiyaçlarını kapsayan, resmi olarak yazılmış ve onaylanmış ortak bir "Konfigürasyon Yönetim Planı (CMP)" yoktu.

Ortak bir "Anayasa" olmadığı için sahadaki her ekipman zamanla kendi kişiliğini oluşturmuş, teknisyenler işleri hızlandırmak adına "geçici" parçalar takmış, isimlendirme standartlarına uyulmamıştı. Şirket bir PLM Aracı satın almıştı ama o aracı hangi Kurallara (CMP) göre kullanacaklarını belirlememişti.

**Kıssadan Hisse:** Dünyanın en pahalı ürün yönetim yazılımlarına sahip olabilirsiniz. Ancak bu yazılımların sınırlarını çizen, rolleri belirleyen ve herkesin aynı dilden konuşmasını sağlayan Resmi bir CMP'niz yoksa, elinizdeki sistem kısa sürede kontrol edilemez bir kaosa dönüşür.`
          },
          checklist: {
            title: 'CMP Kontrol Listesi',
            items: [
              '✅ Projenizin başında Müşteri ve Alt Yüklenicilerin sınırlarını, sorumluluklarını ve onay akışlarını net olarak çizen bir Konfigürasyon Yönetim Planı (CMP) imzalandı mı?',
              '✅ CMP\'de belirtilen isimlendirme (Naming) ve numaralandırma (Numbering) kuralları, şirketinizin PLM veya ERP sistemine "zorunlu format" olarak gömüldü mü?',
              '✅ Projedeki herkes (mühendisten saha teknisyenine kadar) değişikliklerin hangi formlarla (MDT, vs.) ve hangi CCB onayından geçerek yapılacağını biliyor mu?'
            ]
          }
        }
      }
    ]
  },
  'ek-yazilar': {
    sections: [
      {
        id: 'plm-nedir',
        number: 'Ek.1',
        title: 'PLM Yazılımı Nedir ve Konfigürasyon Yönetiminde Nasıl Bir Rol Oynar?',
        status: 'published',
        date: '2026-05-02',
        readTime: '10 dk',
        summary: 'PLM yazılımlarının CM süreçlerindeki rolü ve sistem entegrasyonu.',
        content: {
          intro: 'PLM (Ürün Ömür Devri Yönetimi - Product Lifecycle Management) yazılımı, bir ürünün veya sistemin fikir aşamasından tasarıma, üretime, sahada kullanıma ve nihayetinde envanterden çıkarılmasına kadar geçen tüm yaşam döngüsünü dijital ortamda yöneten kapsamlı ve merkezi bir bilgi sistemidir.',
          standardText: `Konfigürasyon yönetimi (CM) bağlamında PLM yazılımlarının rolü, geleneksel manuel doküman yönetimini terk ederek, ürün verilerini ve süreçlerini bütünleşik bir "Kurumsal Bilgi Yönetimi" ortamına dönüştürmektir. Karmaşık sistemlerde, yazılım, donanım ve dokümantasyonun birbiriyle uyumlu bir şekilde ilerlemesi PLM sayesinde sağlanır.`,
          explanation: `**PLM Yazılımlarının Konfigürasyon Yönetiminde Oynadığı Temel Roller:**

1. **Tek Gerçeklik Kaynağı (Single Source of Truth) Olmak:** 
PLM yazılımları, ürüne ait tüm CAD modelleri, spesifikasyonlar, üretim programları ve yazılım dokümanları için merkezi bir depo (repository) görevi görür. Bu sayede, tıpkı SpaceX'in Falcon roketlerini tasarlarken yaptığı gibi, farklı binalardaki veya coğrafyalardaki itki, yapısal ve aviyonik mühendislik ekipleri birbirlerinin çalışmalarıyla çakışmadan eşzamanlı olarak aynı ürün üzerinde çalışabilirler.

2. **Uçtan Uca İzlenebilirlik (End-to-End Traceability):** 
PLM platformları; müşteri gereksinimlerinden başlayarak mimariyi, kaynak kodlarını, test senaryolarını ve nihai üretim paketini birbirine çift yönlü olarak bağlar. Bir gereksinim değiştiğinde veya bir test başarısız olduğunda, bunun hangi donanımı veya yazılım versiyonunu etkileyeceği PLM üzerinden anında izlenebilir.

3. **Kapalı Döngü Değişiklik Yönetimi (Closed-Loop Change Management):** 
Bir parça veya yazılım değiştirilmek istendiğinde, PLM yazılımı bu değişikliği başlangıcından etki analizine, yetkili onaylarına ve nihai uygulamasına kadar mantıksal bir sırayla dijital olarak yönetir. Değişikliklerin sadece yetkili kişiler (örneğin Konfigürasyon Kontrol Kurulu - CCB) tarafından onaylandıktan sonra devreye alınmasını zorunlu kılarak yetkisiz müdahaleleri engeller.

4. **Durum Muhasebesi ve Denetim Kolaylığı:** 
ISO 10007'nin 5.4 (Değişiklik Kontrolü), 5.5 (Durum Muhasebesi) ve 5.6 (Tetkik) maddelerinde istenen özellikler PLM ile otomatikleşir. Kimin, ne zaman, hangi değişikliği, neden yaptığı dijital olarak kayıt altına alınır. Bu denetim izleri (audit trails), özellikle havacılık, savunma ve medikal cihazlar gibi yüksek regülasyonlu sektörlerde ISO 26262 veya ASPICE gibi standartlara uyumluluğu kanıtlamak için hayati öneme sahiptir.

5. **Felaket Kurtarma ve Veri Güvenliği (Disaster Recovery):** 
Konfigürasyon verilerinin bütünlüğünü korumak ve izinsiz değişiklikleri önlemek için PLM sistemleri güvenli erişim (rol bazlı) ve veri kurtarma yetenekleri sunar.`,
          keyTerms: [
            { term: 'PLM', definition: 'Product Lifecycle Management (Ürün Ömür Devri Yönetimi) yazılımı.' },
            { term: 'Single Source of Truth', definition: 'Tüm ekiplerin referans aldığı, her zaman en güncel ve doğru veriyi barındıran merkezi tek kaynak.' },
            { term: 'End-to-End Traceability', definition: 'Bir gereksinimden başlayıp kodlara ve teste kadar uzanan bağlantı zincirinin uçtan uca izlenebilmesi.' }
          ],
          flowchart: null,
          animation: {
            type: 'plm-single-source',
            title: 'Tek Ekran, Tek Gerçeklik (Single Source of Truth)',
            subtitle: 'Bir PLM sisteminde uçtan uca izlenebilirlik, etki analizi ve dijital iş akışı.'
          },
          story: {
            title: 'Kritik Bir Hatırlatma: (Tool Illusion - Yazılım Yanılsaması)',
            content: `Daha önceki "Sık Yapılan Hatalar" konuşmamızdan kritik bir hatırlatma: 
PLM yazılımları konfigürasyon yönetiminin "kası" ise, Konfigürasyon Yönetim Planı (CMP) onun "beynidir". 

Çok yetenekli ve pahalı bir PLM yazılımı satın almak, kendi başına konfigürasyon yönetimini çözmez. Sistemin içerisine isimlendirme standartlarını, değişiklik onay akışlarını ve numaralandırma kurallarını belirleyen resmi bir CMP gömülmediği sürece, o mükemmel yazılım sadece pahalı bir dijital çöplüğe dönüşür.

Özetle; PLM yazılımları, sizin belirlediğiniz Konfigürasyon Yönetim Planı kurallarını dijital olarak zorlayan, süreçleri otomatize eden ve insan hatasını minimize eden en güçlü operasyonel araçtır.`
          },
          checklist: null
        }
      }
    ]
  },
  'cm2': {
    sections: []
  },
  'network': {
    sections: []
  }
};

// Helper functions
function getCategory(id) {
  return CATEGORIES.find(c => c.id === id);
}

function getArticle(categoryId, articleId) {
  const cat = ARTICLES[categoryId];
  if (!cat) return null;
  return cat.sections.find(s => s.id === articleId);
}

function getPublishedArticles(categoryId) {
  const cat = ARTICLES[categoryId];
  if (!cat) return [];
  return cat.sections.filter(s => s.status === 'published');
}

function getAllPublishedArticles() {
  const all = [];
  for (const catId in ARTICLES) {
    const published = getPublishedArticles(catId);
    published.forEach(a => {
      all.push({ ...a, categoryId: catId, category: getCategory(catId) });
    });
  }
  return all.sort((a, b) => new Date(b.date) - new Date(a.date));
}

function getAdjacentArticles(categoryId, articleId) {
  const cat = ARTICLES[categoryId];
  if (!cat) return { prev: null, next: null };
  const idx = cat.sections.findIndex(s => s.id === articleId);
  return {
    prev: idx > 0 ? cat.sections[idx - 1] : null,
    next: idx < cat.sections.length - 1 ? cat.sections[idx + 1] : null
  };
}
