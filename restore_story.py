import re

story_content = r"""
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
"""

with open('js/data.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace the current f35Stats and story inside Madde 4
content = re.sub(
    r'// F-35 Veri Görselleştirmesi.*?story: \{.*?\}',
    story_content.strip(),
    content,
    flags=re.DOTALL
)

with open('js/data.js', 'w', encoding='utf-8') as f:
    f.write(content)

print("Restored original F-35 story to data.js")
