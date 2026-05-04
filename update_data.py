import re

new_content = r"""
          // Savaş Odası Animasyonu
          warRoom: {
            type: 'war-room',
            title: '🎯 Kaptanın Karar Anı — CCB Savaş Odası Simülasyonu',
            subtitle: 'Bir değişiklik talebi geldi. Kurul oturuma geçiyor...'
          },
          // F-35 Veri Görselleştirmesi
          f35Stats: {
            type: 'f35-visualization',
            title: 'F-35 Teknik Konfigürasyon Simülatörü: ISO 10007 Standartlarında Siber-Fiziksel Arayüz (HUD) Mimarisi ve İzometrik Görselleştirme Raporu',
            subtitle: 'Modern savunma sanayisi ve havacılık ekosistemleri...'
          },
          story: {
            title: 'Sonuç ve Değerlendirme',
            content: `Beşinci nesil havacılık platformlarında bakım ve konfigürasyon yönetimi, yalnızca cıvataların, perçinlerin ve kaporta panellerinin periyodik kontrolünden çok daha fazlasını; fiziksel parçalar ile onların dijital ikizleri (digital twins) arasındaki siber-fiziksel senkronizasyonun kusursuz işleyişini ifade eder. F-35 programının karşı karşıya kaldığı trilyon dolarlık idame maliyetleri ve yüzde 50 bandında sıkışan filo bulunabilirlik oranları , geleneksel veri okuma yöntemlerinin artık yetersiz kaldığının en açık göstergesidir.   

Rapor boyunca teorik ve pratik çerçevesi sunulan F-35 Teknik Konfigürasyon Simülatörü, ISO 10007 standartlarının gerektirdiği katı izlenebilirlik ve onay süreçlerini , kullanıcı odaklı, bilişsel yükü en aza indiren, yüksek etkileşimli bir "Katmanlı İzometrik Hologram" arayüzü ile çözmeyi başarmıştır.   

ALIS sistemlerinden çekilen Lojistik Kontrol Numaraları (LCN) ve Kök Neden (Root Cause) analiz verilerinin , CSS3 3D izometrik dönüşümleri ve modern bir React/Framer Motion mimarisi ile gerçek zamanlı görselleştirilmesi, savunma sanayisi lojistik yazılımlarında yeni bir paradigma yaratmaktadır. Tasarımda DHS askeri renk yönergelerinin neon parlamalı HUD dinamiklerine dönüştürülmesi , bakım teknisyenlerinin onaylanmayan donanımları veya tedarik zinciri sapmalarını anında, görsel yorgunluk yaşamadan teşhis etmesine olanak tanıyacaktır. Bu tür inovatif, siber-fiziksel kullanıcı arayüzleri, sistemik darboğazları doğrudan hedef alarak, müttefik hava kuvvetlerinin operasyonel harbe hazırlık kapasitesine somut, sürdürülebilir ve ölçülebilir bir ivme kazandıracaktır.`
          }
"""

with open('js/data.js', 'r', encoding='utf-8') as f:
    content = f.read()

# We replace the f35Stats and story inside the Madde 4 content block
content = re.sub(
    r'// Savaş Odası Animasyonu.*?story: \{.*?\}',
    new_content.strip(),
    content,
    flags=re.DOTALL
)

with open('js/data.js', 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated data.js")
