import { FaPhoneAlt, FaEnvelope, FaLinkedinIn } from "react-icons/fa";

const FasOfficeMap = () => {
  return (
    <div className="section zubuz-section-padding2 white-bg">
      <div className="container">
        <div className="row align-items-center">
          {/* Left Column: Office & Map */}
          <div className="col-lg-7">
            <div className="zubuz-default-content m-right">
              <h2 style={{ fontSize: '36px', fontWeight: '800', marginBottom: '20px', color: '#111' }}>Ofisimiz</h2>
              <p className="mb-5" style={{fontSize: '18px', lineHeight: '1.8', color: '#555', maxWidth: '90%'}}>
                Anadolu Üniversitesi Yunus Emre Kampüsü Teknopark Binası'ndaki ofisimizden 
                tüm Türkiye'ye hizmet veriyoruz. Randevu alarak ofisimizi ziyaret edebilir, 
                yüz yüze görüşme talep edebilirsiniz.
              </p>
              
              <div className="zubuz-map-wrap" style={{ 
                  borderRadius: '24px', 
                  overflow: 'hidden', 
                  height: '500px', 
                  boxShadow: '0 20px 60px rgba(0,0,0,0.08)', 
                  border: '8px solid #fff',
                  position: 'relative',
                  zIndex: 2
              }}>
                <iframe
                    src="https://www.google.com/maps?q=39.7952391,30.4970516&z=18&hl=tr&output=embed&t=k"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="FAS Audit Ofis Konumu"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Quick Contact */}
          <div className="col-lg-5 mt-5 mt-lg-0">
            <div className="zubuz-form-wrap" style={{ 
                padding: '50px', 
                borderRadius: '24px', 
                backgroundColor: '#fff', 
                boxShadow: '0 30px 60px rgba(0,0,0,0.05)',
                border: '1px solid rgba(0,0,0,0.02)'
            }}>
              <h3 className="mb-3" style={{ fontSize: '28px', fontWeight: '700' }}>Hızlı İletişim</h3>
              <p className="mb-5" style={{fontSize: '16px', color: '#666', lineHeight: '1.6'}}>
                  Acil durumlar için doğrudan telefonla ulaşabilir veya sosyal medya 
                  hesaplarımızdan bizi takip edebilirsiniz.
              </p>

              <div className="d-flex flex-column gap-3">
                  <a href="tel:+902223359037" className="quick-contact-link d-flex align-items-center p-4 rounded-4" 
                     style={{ backgroundColor: '#f8fafc', border: '1px solid #edf2f7', transition: 'all 0.3s ease', textDecoration: 'none' }}
                     onMouseEnter={(e) => {
                         e.currentTarget.style.backgroundColor = '#fff';
                         e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
                         e.currentTarget.style.borderColor = '#1E6C93';
                         const iconWrap = e.currentTarget.querySelector('.icon-wrap') as HTMLElement | null;
                         if (iconWrap) {
                            iconWrap.style.backgroundColor = '#1E6C93';
                            iconWrap.style.color = '#fff';
                         }
                     }}
                     onMouseLeave={(e) => {
                         e.currentTarget.style.backgroundColor = '#f8fafc';
                         e.currentTarget.style.boxShadow = 'none';
                         e.currentTarget.style.borderColor = '#edf2f7';
                         const iconWrap = e.currentTarget.querySelector('.icon-wrap') as HTMLElement | null;
                         if (iconWrap) {
                            iconWrap.style.backgroundColor = '#fff';
                            iconWrap.style.color = '#1E6C93';
                         }
                     }}
                  >
                      <div className="icon-wrap me-4 d-flex align-items-center justify-content-center" 
                           style={{ fontSize: '20px', color: '#1E6C93', width: '54px', height: '54px', backgroundColor: '#fff', borderRadius: '50%', boxShadow: '0 5px 15px rgba(0,0,0,0.05)', transition: 'all 0.3s ease' }}>
                          <FaPhoneAlt />
                      </div>
                      <div>
                          <div className="small text-muted mb-1">Şimdi Arayın</div>
                          <div className="fw-bold" style={{ color: '#111', fontSize: '18px' }}>+90-222-3359037</div>
                      </div>
                  </a>

                  <a href="mailto:bilgi@2Ninovasyon.com" className="quick-contact-link d-flex align-items-center p-4 rounded-4" 
                     style={{ backgroundColor: '#f8fafc', border: '1px solid #edf2f7', transition: 'all 0.3s ease', textDecoration: 'none' }}
                     onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#fff';
                        e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
                        e.currentTarget.style.borderColor = '#1E6C93';
                        const iconWrap = e.currentTarget.querySelector('.icon-wrap') as HTMLElement | null;
                        if (iconWrap) {
                           iconWrap.style.backgroundColor = '#1E6C93';
                           iconWrap.style.color = '#fff';
                        }
                     }}
                     onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#f8fafc';
                        e.currentTarget.style.boxShadow = 'none';
                        e.currentTarget.style.borderColor = '#edf2f7';
                        const iconWrap = e.currentTarget.querySelector('.icon-wrap') as HTMLElement | null;
                        if (iconWrap) {
                           iconWrap.style.backgroundColor = '#fff';
                           iconWrap.style.color = '#1E6C93';
                        }
                     }}
                  >
                      <div className="icon-wrap me-4 d-flex align-items-center justify-content-center" 
                           style={{ fontSize: '20px', color: '#1E6C93', width: '54px', height: '54px', backgroundColor: '#fff', borderRadius: '50%', boxShadow: '0 5px 15px rgba(0,0,0,0.05)', transition: 'all 0.3s ease' }}>
                          <FaEnvelope />
                      </div>
                      <div>
                          <div className="small text-muted mb-1">E-posta Gönderin</div>
                          <div className="fw-bold" style={{ color: '#111', fontSize: '16px' }}>bilgi@2Ninovasyon.com</div>
                      </div>
                  </a>

                  <a href="https://www.linkedin.com/in/fas-financial-audit-software-ba%C4%9F%C4%B1ms%C4%B1z-denetim-program%C4%B1-77580b1ab" target="_blank" rel="noopener noreferrer" 
                     className="quick-contact-link d-flex align-items-center p-4 rounded-4" 
                     style={{ backgroundColor: '#f8fafc', border: '1px solid #edf2f7', transition: 'all 0.3s ease', textDecoration: 'none' }}
                     onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#fff';
                        e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
                        e.currentTarget.style.borderColor = '#0077b5';
                        const iconWrap = e.currentTarget.querySelector('.icon-wrap') as HTMLElement | null;
                        if (iconWrap) {
                           iconWrap.style.backgroundColor = '#0077b5';
                           iconWrap.style.color = '#fff';
                        }
                     }}
                     onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#f8fafc';
                        e.currentTarget.style.boxShadow = 'none';
                        e.currentTarget.style.borderColor = '#edf2f7';
                        const iconWrap = e.currentTarget.querySelector('.icon-wrap') as HTMLElement | null;
                        if (iconWrap) {
                           iconWrap.style.backgroundColor = '#fff';
                           iconWrap.style.color = '#0077b5';
                        }
                     }}
                  >
                      <div className="icon-wrap me-4 d-flex align-items-center justify-content-center" 
                           style={{ fontSize: '24px', color: '#0077b5', width: '54px', height: '54px', backgroundColor: '#fff', borderRadius: '50%', boxShadow: '0 5px 15px rgba(0,0,0,0.05)', transition: 'all 0.3s ease' }}>
                          <FaLinkedinIn />
                      </div>
                      <div>
                          <div className="small text-muted mb-1">Bizi Takip Edin</div>
                          <div className="fw-bold" style={{ color: '#111', fontSize: '18px' }}>LinkedIn'de FAS Audit</div>
                      </div>
                  </a>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FasOfficeMap;
