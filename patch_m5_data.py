import re
import json

new_section_5_1 = r"""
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
          standardText: `**5.1 Genel:** Kuruluş, bir konfigürasyon yönetimi süreci oluşturmalı, uygulamalı ve sürdürmelidir. Kuruluş, etkili olabilmesi için konfigürasyon yönetimi sürecinin faaliyetlerini koordine etmelidir. Konfigürasyon yönetimi süreci, gerçekleştirileceği bağlamı dikkate alırken, yasal ve düzenleyici şartların uygulanmasının yanı sıra ürün veya hizmet gereksinimlerine (müşterilerin veya ilgili taraflarınkiler dâhil) odaklanmalıdır. Konfigürasyon yönetimi süreci bir konfigürasyon yönetim planında detaylandırılmalıdır.\n\n**5.2 Konfigürasyon yönetimi planlaması:** Konfigürasyon yönetimi planlaması, konfigürasyon yönetimi sürecinin temelidir. Etkili planlama, ürün veya hizmetin yaşam döngüsü boyunca belirli bir bağlamda konfigürasyon yönetimi faaliyetlerini koordine eder. Konfigürasyon yönetimi planlamasının çıktısı, konfigürasyon yönetim planıdır. Belirli bir ürün veya hizmet için konfigürasyon yönetim planı şunları sağlamalıdır:\n- dokümante edilmeli ve onaylanmalıdır;\n- kontrol altında tutulmalıdır;\n- kullanılacak konfigürasyon yönetimi dokümante edilmiş bilgilerini belirlemelidir;\n- mümkün olan her yerde kuruluşun ilgili dokümante edilmiş bilgilerine atıfta bulunmalıdır;\n- ürün veya hizmetin yaşam döngüsü boyunca konfigürasyon yönetimini yürütmek için gerekli kaynakları ve her türlü sorumluluk ve yetkiyi tanımlamalıdır.`,
          explanation: `Düşünün ki devasa bir gökdelen veya karmaşık bir otonom araç inşa ediyorsunuz. Herkesin ne yapacağını bildiğini sanması yeterli değildir; herkesin aynı plana göre hareket etmesi gerekir. Peki bu "Plan" bize tam olarak ne söyler? İyi bir Konfigürasyon Yönetim Planı sadece kuralları yazmaz; ürünün tüm yaşam döngüsü boyunca bir "işletim sistemi" gibi çalışır. Bu planın içinde şunlar net olarak tanımlanmalıdır:\n\n1. **Hangi Araçlar Kullanılacak?** (Örneğin: Veriler Excel'de mi tutulacak, yoksa özel bir PLM yazılımı mı kullanılacak?)\n2. **Kurallar Nelerdir?** (Parçalara numara verirken hangi standart kullanılacak? Bir yazılım güncellendiğinde versiyon numarası 1.1 mi olacak, 2.0 mı?)\n3. **Kaynaklar ve Yetkiler Nelerdir?** (Madde 4'te belirlediğimiz onay makamları, bu planda hangi bütçe ve yetkiyle hareket edecek?)\n\nMaddenin çok ince ama kritik bir detayı vardır: *"Planın kendisi de kontrol altında tutulmalıdır."* Yani konfigürasyonu yöneteceğiniz kuralları yazdığınız bu dokümanı da kafanıza göre değiştiremezsiniz. Plan, ürünün pusulasıdır; pusula bozulursa, gemi rotasını kaybeder.`,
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
            content: `Madde 5'in (Planlama ve sürecin dökümante edilmesi) eksikliğinin ne kadar yıkıcı olabileceğini görmek için tarihi bir fiyaskoya bakalım: FAA Advanced Automation System (AAS) Projesi (1982-1994).\n\n1982'de ABD Federal Havacılık İdaresi (FAA), hava trafik kontrol sistemini yenilemek için 3.2 Milyar Dolarlık bir proje başlattı. Ancak projenin başından itibaren "koordine edilmiş, dokümante edilmiş ve sınırları çizilmiş bir Konfigürasyon Yönetim Planı (CMP)" ortada yoktu. Ortak bir plan olmadığı için müşteri ile yazılımcılar arasında iletişim koptu. Sisteme yılda ortalama 500 ila 700 yeni değişiklik talebi geliyordu ve bunları yönetecek bir "Plan" bulunmuyordu. Yazılımcılar takvime uymak için süreçleri atladı. Sonuç? Proje 9 yıl gecikti, bütçe milyarlarca dolar aşıldı ve 1994'te çöktü. Resmi raporlarda batış sebebi netti: "Yetersiz konfigürasyon temel çizgi kontrolü ve plan eksikliği".\n\nBuna karşın modern bir başarı örneği: **SpaceX**. Yüz binlerce parçalık roketler geliştirirken, işin en başında "Yönetilen bir Geliştirme Ortamı" (Managed Development Environment) planı yaptılar. PLM yazılımlarını tüm ekipler için "tek doğru kaynak" (Single Source of Truth) olarak belirlediler. Sadece bir Word dokümanı dahi bu ortak planda versiyon kontrollü saklandı. SpaceX'in "Agile" (Çevik) olması kuralsız olması demek değildir; aksine, sınırları (Madde 5) o kadar iyi planlanmıştır ki, bir mühendis binanın öbür ucundaki mühendisin çalışmasıyla çakışmadan roket tasarlayabilir. Sonuç: Rakiplerinin onda biri maliyetine uzaya roket fırlatmak.`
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
"""

with open('js/data.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace the existing 5.1 and 5.2 blocks
pattern = r"\{\s*id:\s*'5\.1'[\s\S]*?content:\s*null\s*\},[\s\n]*\{\s*id:\s*'5\.2'[\s\S]*?content:\s*null\s*\}(,?)"

content = re.sub(pattern, new_section_5_1.strip() + r"\1", content)

with open('js/data.js', 'w', encoding='utf-8') as f:
    f.write(content)

print("Madde 5.1 ve 5.2 data.js içinde başarıyla birleştirildi ve içerik eklendi.")
