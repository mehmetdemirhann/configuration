import re

js_content = r"""
          story: {
            title: 'Gerçek Hayattan: Baseline Neden Önemlidir?',
            content: `Donanım ve yazılımı birlikte doğru tanımlamanın (Madde 5.3.1 ve 5.3.2) ne kadar hayati olduğunu gösteren mükemmel bir örneğe, dünya devi Airbus'ın resmi "Safety First" raporlarından bakalım.

Airbus, her yıl kendisine gelen 200'den fazla "Yanlış Uçak Teknik Konfigürasyonu" (Incorrect Aircraft Technical Configuration) vakasını incelediğinde çok şaşırtıcı bir şey fark etti. Bakım teknisyenleri, uçağın uçuş kontrolünden sorumlu olan ELAC (Elevator & Aileron Computer) adlı kritik bilgisayarı değiştiriyorlardı.

Sorun şuydu: Teknisyenler depodan getirdikleri yeni bilgisayarın üzerindeki "Donanım Parça Numarasına" (Hardware Part Number) bakıyorlardı. Numara doğruydu. Fiziksel olarak parça yerine tam oturuyordu. Ancak, uçaktaki donanımlar artık "Veri Yüklenebilir Birimler" (Data Loadable Units - DLU) haline gelmişti ve içlerinde önceden yüklenmiş yazılımlar vardı.

Teknisyenler, donanımın kimliğini doğru doğrulamış olmalarına rağmen, içindeki yazılımın Parça Numarasını (Software P/N) ve uçağın o anki "Temel Çizgisi" (Baseline) ile uyumlu olup olmadığını kontrol etmiyorlardı. Uçağın o modeline ait olmayan bir yazılım sürümü (Software Version) donanımın içindeydi.

Sonuç? Kokpitte sistemlerin beklenmedik hatalar vermesi ve uçuş güvenliğinin kritik seviyede tehlikeye girmesi. Airbus, bu konfigürasyon tanımlama krizini çözmek için teknisyenlere, donanımın yanında mutlaka kokpit ekranındaki "LRU Identification" (Birim Kimliklendirme) menüsüne girip, Yazılım Parça Numarası + Donanım Parça Numarasının sistemin temel çizgisiyle eşleşip eşleşmediğini kontrol etmelerini zorunlu kıldı.

Kıssadan Hisse: Modern sistemlerde (arabalar, uçaklar, telefonlar) fiziksel donanım tek başına bir hiçtir. Donanım Parça Numarası, Yazılım Sürümü ve Kalibrasyon Verisi birlikte tek bir Konfigürasyon Birimini (CI) oluşturur. Kimliklendirme (Identification) sadece bir "etiket" yapıştırmak değil, o birleşim bütünlüğünü (Integrity) korumaktır.`
          },
          checklist: {
            title: 'Sık Yapılan Hatalar ve Kontrol Listesi',
            mistakes: [
              { error: 'Her Şeyi CI Yapmak', description: 'Mühendislerin işin suyunu çıkarıp, her bir kablo bağını ve pulu bile Konfigürasyon Birimi olarak seçip sistemi bürokrasiye boğması (Madde 5.3.1 ihlali: "Sayı, kontrol yeteneğini optimize etmelidir").' },
              { error: 'Yazılımı Unutmak (Hayalet Değişiklikler)', description: 'Fiziksel parçaya seri numarası verip, içindeki yazılım güncellendiğinde tüm sistemin revizyon numarasını yükseltmeyi unutmak (Tıpkı Airbus örneğindeki gibi).' }
            ],
            items: [
              'Şirketinizde donanım, yazılım ve dokümanlar için herkesin bildiği ve aynı şekilde uyguladığı "Tekil bir Numaralandırma / İsimlendirme" standardı var mı?',
              'Projenizde belirli kilometre taşlarında (Örn: Tasarım Gözden Geçirme bitişi) tüm sistemi "Temel Çizgi" (Baseline) olarak donduruyor musunuz?',
              'Yazılım sürümü güncellendiğinde, bu yazılımı barındıran fiziksel donanımın da konfigürasyon kimliği değişiyor mu veya izlenebiliyor mu?'
            ]
          },
          flowchart: {
            title: 'Bir Parçanın Kimliğini Oluşturma Formülü',
            steps: [
              { id: 1, text: 'Ürün Ağacını\n(BOM) Tara', type: 'process' },
              { id: 2, text: 'Risk Yüksek, Kritik veya\nSık Değişecek mi?', type: 'decision' },
              { id: 3, text: 'Standart Parça\nOlarak Bırak', type: 'end' },
              { id: 4, text: 'Konfigürasyon\nBirimi (CI) İşaretle', type: 'process' },
              { id: 5, text: 'Kimlik(CI) = \n(Tip+No+Seri) + Rev', type: 'process' },
              { id: 6, text: 'Döküman ve Kodu\nKimlik Altında Birleştir', type: 'process' },
              { id: 7, text: 'Tüm Paketi Dondur\n(Temel Çizgi v1.0)', type: 'end' }
            ],
            connections: [
              { from: 1, to: 2, label: '' },
              { from: 2, to: 3, label: 'Hayır' },
              { from: 2, to: 4, label: 'Evet' },
              { from: 4, to: 5, label: '' },
              { from: 5, to: 6, label: '' },
              { from: 6, to: 7, label: '' }
            ]
          },
"""

with open('js/data.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace the story and flowchart section of Madde 5.3
# Madde 5.3 starts at id: '5.3'
# The story block is right after keyTerms
pattern = r"          story: \{\s*title: 'Gerçek Hayattan: Baseline Neden Önemlidir\?',\s*content: `Bir havacılık şirketi.*?\}\s*\],\s*\}\s*\}"

import re
# We need to carefully replace the story and flowchart of 5.3.
# The original has:
#           story: { ... },
#           flowchart: { ... },
#           illustration: { ... },
#           animation: { ... }

# Let's use a simpler regex
content = re.sub(
    r"          story: \{\s*title: 'Gerçek Hayattan: Baseline Neden Önemlidir\?',\s*content: `Bir havacılık şirketi.*?          flowchart: \{.*?\}\s*\],\s*\}\s*\},",
    js_content.strip() + ',',
    content,
    flags=re.DOTALL
)

with open('js/data.js', 'w', encoding='utf-8') as f:
    f.write(content)

print("Madde 5.3 data.js updated.")
