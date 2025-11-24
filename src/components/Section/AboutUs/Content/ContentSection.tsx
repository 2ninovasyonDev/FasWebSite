const ContentSection = () => {
  const advantages = [
    {
      id: "01",
      title: "Uçtan Uca Denetim Yönetimi",
      text: `TÜBİTAK desteği ile geliştirilen FAS, tüm bağımsız denetim süreçlerini
(müşteri kabul, planlama, risk analizi, kanıt toplama, maddi doğrulama,
raporlama, kalite güvence, izleme ve sürekli dosya) tek bir web
platformunda bütünleştirir.
Manuel süreçler yerine standartlaştırılmış dijital iş akışları sunar.`
    },

    {
      id: "02",
      title: "Kural Motoru (BDS'lere Tam Uyumlu Otomatik Kontrol)",
      text: `FAS'ın yerleşik kural motoru, dosyanda yer alan tüm alanlara karşılık
gelen 300+ kontrol noktasını otomatik değerlendirir:

- Risk belirleme (BDS 315)
- Önemlilik hesaplamaları (BDS 320)
- Hile riskleri (BDS 240)
- İç kontrol testleri (BDS 330)
- Muhasebe politikalarının uygunluğu (BDS 540)
- Maddi doğrulama prosedürleri

Bu sayede denetçi, her hesap ve süreç için otomatik hazırlanmış tespit ve uyarılar alır.`
    },

    {
      id: "03",
      title: "Sektörel İş Zekâsı ve Analitik Sistemler",
      text: `UBL, XBRL ve e-defter (yevmiye, kebir, mizan) verilerini aktardıktan sonra:

- Analitik inceleme
- Oran analizi
- Dikey/yatay analizler
- Değişim analizleri
- Bilanço büyüklükleri

otomatik raporlanır.
Bu yapı, BDS 315 ve 520 kapsamındaki analitik prosedürleri sistemsel hale getirir.`
    },

    {
      id: "04",
      title: "Hızlı Mevzuat Güncelleme ve Dinamik Yapı",
      text: `TTK, KHK 660 ve KGK düzenlemelerinde yapılan tüm değişiklikler anında sisteme yansır:

- BDS setleri
- TMS/TFRS - BOBİ FRS dipnot gereklilikleri
- Denetim raporu formatları
- Örneklem & önemlilik parametreleri

hiçbir güncelleme beklemeden platforma uygulanır.`
    },

    {
      id: "05",
      title: "Finansal Raporlama Standartlarına Uyum (TMS/UFRS & BOBİ FRS)",
      text: `FAS'ın tablo kontrol modülü, yüklenen finansal tabloları güncel raporlama standartlarına göre tarar:

- Dipnot eksiklikleri
- Ters kayıtlar
- Hesap eşleşmeleri
- Standarda aykırı politika uygulamaları

BDS-250, BDS-540 ve TFRS/BOBİ FRS gereklilikleri otomatik doğrulanır.`
    },

    {
      id: "06",
      title: "Güvenli Bulut Arşiv ve Dijital Dosyalama",
      text: `Her proje için CD-01'den CD-09'a kadar tüm dosya yapısı otomatik oluşturulur:

- Müşteri kabul belgeleri
- Plan & program
- Kanıtlar
- Maddi doğrulama
- Raporlar
- İzleme & kalite güvence belgeleri
- Sürekli dosya

Tüm belgeler bulut ortamında saklanır, değiştirilemezlik ve geriye dönük izleme sağlanır.`
    },

    {
      id: "07",
      title: "Dijital Dönüşüm: Manuel Süreçlerin %90'ı Otomatize",
      text: `Dosyada yer alan yüzlerce belge türü artık elle düzenlenmez:

- Sözleşme kabul
- Risk analizleri
- İç kontrol formları
- Hile riskleri
- Denetim takvimi
- Denetim programı
- Örneklem belgeleri
- Maddi doğrulama formları
- Dipnot kontrolleri
- Raporlar

Tüm çalışma kâğıtları, denetim standartlarının gerektirdiği sorulara göre otomatik üretilir.`
    },

    {
      id: "08",
      title: "XBRL, UBL, e-Defter ve ERP Entegrasyonları",
      text: `FAS, tüm kritik veri kaynaklarını sisteme otomatik alır:

- XBRL finansal tablo veri setleri
- UBL e-Fatura ve e-Arşiv faturaları
- e-Defter (yevmiye, kebir, mizan)
- ERP çıkışları

Gelen veriler otomatik normalleştirilir ve denetim modüllerine dağıtılır.`
    },

    {
      id: "09",
      title: "Yapısal Risk Analizi ve Otomatik Risk Puanlama",
      text: `Bağımsız denetim kapsamındaki tüm risk formları sisteme entegredir:

- İşletmeye ilişkin riskler
- Finansal tablo riski
- Hesap spesifik riskler
- Hile riskleri
- İç kontrol zayıflıkları

Sistem tüm riskleri BDS 315'e göre otomatik tartar ve risk puanlarını oluşturur.`
    },

    {
      id: "10",
      title: "Önemlilik & Örneklem Oto-Hesaplama",
      text: `BDS 320 ve BDS 530'a göre:

- Önemlilik seviyeleri
- Performans önemliliği
- Hesap/grup bazlı önemlilik dağılımı
- Örneklem büyüklüğü

otomatik hesaplanır ve tüm belgeler otomatik doldurulur.`
    },

    {
      id: "11",
      title: "Denetim Stratejisi Otomasyonu (300+ Soru Seti)",
      text: `Planlamadan uygulamaya tüm BDS süreçlerini kapsayan soru bankası sayesinde:

- Denetim yaklaşımı
- Kullanılacak teknikler
- Risk odaklı denetim şeması
- Denetim programı

otomatik oluşturulur ve CD-02 Genel Plan / Denetim Programı belgeleri tek tıkla hazırlanır.`
    },

    {
      id: "12",
      title: "Maddi Doğruluk Modülü (1250+ Test & 30+ Hesap Grubu)",
      text: `Dosyanda yer alan tüm maddi doğruluk belgeleri otomatik üretilir:

- Nakit
- Ticari alacak/borç
- Stoklar
- Maddi duran varlıklar
- İlişkili taraf
- Hasılat & gider
- Karşılıklar
- Aktüerya
- Finansal borçlar
- Gerçeğe uygun değer

Denetçi yalnızca test sonuçlarını yorumlar; sistem tüm formu hazırlar.`
    },

    {
      id: "13",
      title: "Finansal Tablo ve Dipnot Kontrolleri (TFRS/BOBİ FRS)",
      text: `Modül aşağıdaki kontrolleri otomatik yapar:

- Zorunlu dipnot kontrolü
- Format kontrolleri
- Ters hesap eşleşmeleri
- Mantıksal tutarlılık
- Önceki dönem karşılaştırmaları

Denetim raporu öncesi tam bir uygunluk analizi sunar.`
    },

    {
      id: "14",
      title: "Otomatik Raporlama & Kalıcı Dijital Arşiv",
      text: `Denetim tamamlandığında tüm belgeler tek tıkla oluşturulur:

- Bağımsız denetim raporu (BDS 700 - 701)
- Faaliyet raporu denetim raporu
- Yönetim teyit mektupları
- Genel kurul katılım belgeleri
- İzleme/Kalite Güvence raporları

Tüm proje bulut ortamındaki kalıcı dijital arşivde saklanır.`
    },
  ];


  return (
    <div className="section zubuz-section-padding2" style={{ paddingBottom: '100px', paddingTop: '40px' }}>
      <div className="container">
        {/* Mevzuat Section - Editorial Layout */}
        <div className="row mb-5 align-items-center" style={{ marginBottom: '100px !important' }}>
          <div className="col-lg-5 mb-4 mb-lg-0">
            <div style={{ position: 'relative' }}>
               <span style={{ 
                 fontSize: '12px', 
                 fontWeight: '700', 
                 color: '#1E6C93', 
                 letterSpacing: '2px', 
                 textTransform: 'uppercase', 
                 display: 'block', 
                 marginBottom: '15px' 
               }}>
                 Mevzuat ve Gereklilikler
               </span>
               <h2 style={{ 
                 fontSize: 'clamp(2rem, 3vw, 2.5rem)', 
                 fontWeight: '700', 
                 lineHeight: '1.2', 
                 color: '#111',
                 marginBottom: '0'
               }}>
                 Neden Dijital <br />
                 <span style={{ color: '#1E6C93' }}>Denetim?</span>
               </h2>
            </div>
          </div>
          <div className="col-lg-7">
             <div style={{ paddingLeft: '30px', borderLeft: '1px solid #e5e7eb' }}>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#4b5563', marginBottom: '20px' }}>
                6102 sayılı <strong>Türk Ticaret Kanunu (TTK)</strong> ve <strong>660 sayılı KHK</strong> ile Türkiye’de bağımsız denetim sistemi köklü bir dönüşüm geçirdi. Kamu Gözetimi Kurumu’nun (KGK) düzenlemeleri doğrultusunda, <strong>17.000’i aşkın şirketin denetim kapsamına alınması,</strong> geleneksel manuel denetim yöntemlerini artık sürdürülemez hale getirdi. Yüksek hacimli veriler, karmaşık mevzuat gereklilikleri ve artan raporlama sorumlulukları, denetim ekiplerinin teknoloji destekli çözümlere yönelmesini zorunlu kıldı.
                </p>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#4b5563', marginBottom: '0' }}>
                <strong>FAS Audit,</strong> tam da bu ihtiyaçtan doğan; <strong>mevzuata tam uyumlu, web tabanlı, mekandan ve cihazdan bağımsız çalışan</strong> yeni nesil bir bağımsız denetim platformudur. FAS, denetim süreçlerini uçtan uca dijitalleştirir, standartlaştırır ve hızlandırır.
                </p>
             </div>
          </div>
        </div>

        {/* Separator */}
        <div className="row mb-5">
          <div className="col-12">
            <hr style={{ opacity: 0.1, margin: '0' }} />
          </div>
        </div>

        {/* Program Introduction */}
        <div className="row mb-5 pt-4">
          <div className="col-lg-12 text-center">
             <h3 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '15px' }}>FAS Denetim Ekosistemi</h3>
             <p style={{ color: '#6b7280', fontSize: '1.1rem' }}>TÜBİTAK desteği ile geliştirilen, uçtan uca denetim yönetimi.</p>
          </div>
        </div>

        {/* Advantages List - Modern Minimalist Grid */}
        <div className="row g-0" style={{ borderTop: '1px solid #f3f4f6' }}>
          {advantages.map((item, index) => (
            <div key={item.id} className="col-lg-6 col-md-6">
              <div 
                className="feature-item-hover"
                style={{
                  padding: '40px', 
                  borderBottom: '1px solid #f3f4f6',
                  borderRight: (index % 2 === 0) ? '1px solid #f3f4f6' : 'none',
                  height: '100%',
                  transition: 'background-color 0.3s ease',
                  backgroundColor: '#fff'
                }}
              >
                <div className="d-flex align-items-start">
                  <span 
                    style={{
                      fontSize: '1.5rem',
                      fontWeight: '300',
                      color: '#cbd5e1',
                      marginRight: '25px',
                      lineHeight: '1',
                      fontFamily: 'monospace'
                    }}
                  >
                    {item.id}
                  </span>
                  <div>
                    <h4 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '10px', color: '#1f2937' }}>{item.title}</h4>
                    {/* DEĞİŞİKLİK BURADA YAPILDI: whiteSpace: 'pre-line' eklendi */}
                    <p style={{ 
                        fontSize: '1rem', 
                        lineHeight: '1.6', 
                        color: '#6b7280', 
                        margin: 0,
                        whiteSpace: 'pre-line' 
                    }}>
                        {item.text}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContentSection;
