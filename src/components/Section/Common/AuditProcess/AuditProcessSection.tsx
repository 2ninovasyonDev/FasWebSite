const AuditProcessSection = () => {
  const features = [
    {
      title: "Planlama, risk değerlendirme ve önemlilik hesaplamaları"
    },
    {
      title: "Analitik inceleme ve örneklem seçimleri"
    },
    {
      title: "Uygunluk testleri, maddi doğrulama testleri ve mutabakat süreçleri"
    },
    {
      title: "Çalışma kâğıtları, belge yükleme, yorum, not ve bulgu yönetimi"
    },
    {
      title: "Otomatik raporlama ve KAP/diğer paydaşlara sunulabilir formatlar"
    }
  ];

  return (
    <div className="section zubuz-section-padding3" style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)' }}>
      <div className="container">
        <div className="zubuz-section-title center">
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: '700', lineHeight: '1.2', color: '#111', marginBottom: '20px' }}>
            Tüm Denetim Süreçleri Tek Platformda
          </h2>
          <p style={{ fontSize: '1.15rem', lineHeight: '1.7', color: '#555', maxWidth: '900px', margin: '0 auto 50px' }}>
            FAS Audit, KGK'nın tüm bağımsız denetim standartlarını kapsayan modüler
            yapısı ile denetim ekiplerinin iş akışlarını standartlaştırır:
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          {features.map((feature, index) => (
            <div className="col-lg-10 col-xl-9" key={index}>
              <div 
                className="d-flex align-items-start"
                style={{
                  background: '#ffffff',
                  padding: '28px 32px',
                  borderRadius: '16px',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
                  border: '1px solid rgba(30, 108, 147, 0.1)',
                  transition: 'all 0.3s ease',
                  cursor: 'default'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 8px 30px rgba(30, 108, 147, 0.15)';
                  e.currentTarget.style.borderColor = 'rgba(30, 108, 147, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.06)';
                  e.currentTarget.style.borderColor = 'rgba(30, 108, 147, 0.1)';
                }}
              >
                <div 
                  style={{
                    width: '48px',
                    height: '48px',
                    minWidth: '48px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, rgba(30, 108, 147, 0.1) 0%, rgba(30, 108, 147, 0.15) 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '20px',
                    flexShrink: 0
                  }}
                >
                  <img src="/assets/images/v3/check.png" alt="" style={{ width: '24px', height: '24px' }} />
                </div>
                <div style={{ flex: 1, paddingTop: '4px' }}>
                  <p 
                    style={{
                      fontSize: '1.05rem',
                      lineHeight: '1.6',
                      color: '#333',
                      margin: 0,
                      fontWeight: '500'
                    }}
                  >
                    {feature.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="row justify-content-center mt-5">
          <div className="col-lg-8 text-center">
            <p 
              style={{
                fontSize: '1rem',
                lineHeight: '1.7',
                color: '#666',
                fontStyle: 'italic',
                margin: 0,
                padding: '20px',
                background: 'rgba(30, 108, 147, 0.05)',
                borderRadius: '12px',
                border: '1px solid rgba(30, 108, 147, 0.1)'
              }}
            >
              Her modül, kurumsal denetim metodolojisine uygun şekilde tasarlanmıştır.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditProcessSection;

