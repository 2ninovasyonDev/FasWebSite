const AboutSection = () => {
  return (
    <div className="section" style={{ padding: '100px 0 60px' }}>
      <div className="container">
        {/* Header Section */}
        <div className="row mb-5">
          <div className="col-lg-10 offset-lg-1">
            <div className="text-center mb-5">
              <span
                style={{
                  color: '#1E6C93',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '3px',
                  fontSize: '14px',
                  display: 'block',
                  marginBottom: '20px',
                }}
              >
                KURUMSAL
              </span>
              <h1
                style={{
                  fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                  fontWeight: '800',
                  lineHeight: '1.1',
                  color: '#111',
                  letterSpacing: '-1px',
                  marginBottom: '30px',
                }}
              >
                FAS Bağımsız <br />
                <span style={{ color: '#1E6C93' }}>Denetim Yazılımı</span>
              </h1>
              <p
                className="lead mx-auto"
                style={{
                  fontSize: '1.35rem',
                  lineHeight: '1.6',
                  color: '#555',
                  fontWeight: '400',
                  maxWidth: '800px',
                }}
              >
                Türkiye'de bağımsız denetim ve finansal raporlama süreçlerini dijitalleştirerek, denetçilerin hız, doğruluk ve verimlilik odağında çalışmasını sağlayan sektörel iş zekası tabanlı bir denetim platformudur.
              </p>
            </div>
          </div>
        </div>

        {/* History Section - Premium Card Style */}
        <div className="row justify-content-center">
          <div className="col-12">
            <div
              style={{
                backgroundColor: '#f8faff',
                padding: 'clamp(40px, 5vw, 80px)',
                borderRadius: '30px',
                border: '1px solid rgba(30, 108, 147, 0.1)',
              }}
            >
              {/* 1. GİRİŞ BÖLÜMÜ (Ana Başlık ve Giriş Metni) */}
              <div className="row mb-5">
                <div className="col-lg-4 mb-4 mb-lg-0">
                  <h3
                    style={{
                      fontSize: 'clamp(1.8rem, 2.5vw, 2.2rem)',
                      fontWeight: '800',
                      lineHeight: '1.2',
                      color: '#111',
                      marginBottom: '15px',
                      letterSpacing: '-0.5px'
                    }}
                  >
                    Türkiye'de <br />
                    <span style={{ color: '#1E6C93' }}>Bağımsız Denetimin</span> <br />
                    Gelişimi
                  </h3>
                  <div style={{ width: '60px', height: '4px', backgroundColor: '#1E6C93', borderRadius: '2px', opacity: 0.8 }}></div>
                </div>
                <div className="col-lg-8">
                  <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#4b5563' }}>
                    Türkiye'de bağımsız denetim, sermaye piyasalarının büyümesi, işletmelerin ölçeğinin genişlemesi ve uluslararası entegrasyonun hızlanmasıyla birlikte stratejik bir gereklilik haline gelmiştir. Bağımsız denetim kavramı ilk kez 1987 yılında düzenleyici kurumların ilgi alanına girmiş olsa da, günümüzdeki modern ve standartlara dayalı denetim yapısı esas olarak <strong>6102 sayılı Türk Ticaret Kanunu (TTK)</strong> ile <strong>660 sayılı Kanun Hükmünde Kararname (KHK)</strong> sonrasında şekillenmiştir.
                  </p>
                </div>
              </div>

              <hr style={{ opacity: 0.1, margin: '40px 0' }} />

              {/* 2. BÖLÜM: KGK */}
              <div className="row mb-5">
                <div className="col-lg-4 mb-4 mb-lg-0">
                  <h4 style={{
                    fontSize: '1.25rem',
                    fontWeight: '700',
                    color: '#1E6C93',
                    borderLeft: '4px solid #1E6C93',
                    paddingLeft: '15px',
                    lineHeight: '1.4'
                  }}>
                    KGK ile Birlikte <br /> Yeni Bir Dönem
                  </h4>
                </div>
                <div className="col-lg-8">
                  <p style={{ fontSize: '1.05rem', lineHeight: '1.7', color: '#4b5563', marginBottom: '15px' }}>
                    2011 yılında <strong>660 sayılı KHK</strong> ile kurulan <strong>Kamu Gözetimi, Muhasebe ve Denetim Standartları Kurumu (KGK)</strong>, Türkiye'de bağımsız denetimin çerçevesini uluslararası standartlarla uyumlu hale getirmiştir. KGK'nın temel görevleri:
                  </p>
                  <ul style={{ listStyleType: 'none', paddingLeft: '0', marginBottom: '20px' }}>
                    {[
                      "Uluslararası Standartlarla Tam Uyumlu Türkiye Denetim Standartlarını (BDS) yayımlamak,",
                      "Finansal raporlamaya ilişkin Türkiye Finansal Raporlama Standartlarını (TFRS) belirlemek,",
                      "Bağımsız denetçileri ve denetim kuruluşlarını yetkilendirmek ve kalite güvence incelemesini yürütmek,",
                      "Kamu yararını gözeterek denetim faaliyetlerinin güvenilirliğini sağlamak."
                    ].map((item, i) => (
                      <li key={i} style={{ marginBottom: '10px', paddingLeft: '20px', position: 'relative', color: '#4b5563', fontSize: '1rem' }}>
                        <span style={{ position: 'absolute', left: '0', top: '10px', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#cbd5e1' }}></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 3. BÖLÜM: TTK */}
              <div className="row mb-5">
                <div className="col-lg-4 mb-4 mb-lg-0">
                  <h4 style={{
                    fontSize: '1.25rem',
                    fontWeight: '700',
                    color: '#1E6C93',
                    borderLeft: '4px solid #1E6C93',
                    paddingLeft: '15px',
                    lineHeight: '1.4'
                  }}>
                    TTK ile Gelen <br /> Sistemsel Dönüşüm
                  </h4>
                </div>
                <div className="col-lg-8">
                  <p style={{ fontSize: '1.05rem', lineHeight: '1.7', color: '#4b5563', marginBottom: '15px' }}>
                    1 Temmuz 2012'de yürürlüğe giren <strong>6102 sayılı TTK</strong>, bağımsız denetimi şirketler hukuku ve finansal raporlamanın merkezine yerleştirmiştir. Bu düzenleme ile; gerçek ve güvenilir finansal bilgi üretilmesi, kurumsal yönetimin güçlendirilmesi ve paydaşlara karşı hesap verebilirlik amaçlanmıştır.
                  </p>
                  <p style={{ fontSize: '1.05rem', lineHeight: '1.7', color: '#4b5563', backgroundColor: '#fff', padding: '15px', borderLeft: '3px solid #cbd5e1', borderRadius: '0 8px 8px 0' }}>
                    TTK'nın bağımsız denetimi zorunlu kılmasıyla birlikte, <strong>17.000'i aşkın işletme</strong> denetim kapsamına girmiş ve böylece Türkiye'de denetim mesleği hem nitelik hem ölçek açısından uluslararası standartlarla aynı seviyeye yaklaşmıştır.
                  </p>
                </div>
              </div>

              {/* 4. BÖLÜM: SERMAYE VE "BU SAYEDE" KISMI */}
              <div className="row">
                <div className="col-lg-4 mb-4 mb-lg-0">
                  <h4 style={{
                    fontSize: '1.25rem',
                    fontWeight: '700',
                    color: '#1E6C93',
                    borderLeft: '4px solid #1E6C93',
                    paddingLeft: '15px',
                    lineHeight: '1.4'
                  }}>
                    Uluslararası Sermaye <br /> Hareketleri Açısından <br /> Önemi
                  </h4>
                </div>
                <div className="col-lg-8">
                  <p style={{ fontSize: '1.05rem', lineHeight: '1.7', color: '#4b5563', marginBottom: '25px' }}>
                    Finansal tabloların <strong>TFRS/BOBİ FRS</strong> gibi uluslararası kabul gören standartlara göre hazırlanması ve bunların <strong>BDS'ye uygun şekilde bağımsız olarak denetlenmesi</strong>, Türkiye'nin küresel sermaye yapısına entegrasyonunda kritik rol oynamaktadır.
                  </p>

                  <div style={{ marginBottom: '30px' }}>
                    <h5 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#111', marginBottom: '15px' }}>Bu yapının sağladığı kazanımlar:</h5>
                    <div className="row g-3">
                      {[
                        "Yatırımcı güveni artmakta",
                        "Uluslararası sermaye akımları güçlenmekte",
                        "Şirketlerin finansmana erişimi kolaylaşmakta",
                        "Dış kaynak maliyeti düşmektedir"
                      ].map((benefit, index) => (
                        <div key={index} className="col-md-6">
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            backgroundColor: '#fff',
                            padding: '12px 15px',
                            borderRadius: '8px',
                            border: '1px solid #e5e7eb',
                            height: '100%'
                          }}>
                            <span style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: '24px',
                              height: '24px',
                              backgroundColor: '#e0f2fe',
                              color: '#1E6C93',
                              borderRadius: '50%',
                              marginRight: '12px',
                              fontSize: '12px'
                            }}>✓</span>
                            <span style={{ fontSize: '0.95rem', fontWeight: '500', color: '#374151' }}>{benefit}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#1f2937', fontWeight: '500', borderTop: '1px solid #e5e7eb', paddingTop: '20px' }}>
                    Bağımsız denetim; finansal istikrar, piyasa güvenliği ve yatırım ortamının kalitesi açısından Türkiye için <strong>stratejik bir kurumsal altyapıdır</strong>.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutSection;