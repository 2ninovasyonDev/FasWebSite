import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";

const FasContactInfo = () => {
  const contactInfo = [
    {
      icon: <FaPhoneAlt />,
      title: 'Telefon',
      details: [
        'Tel: +90-222-3359037',
        'Tel: +90-222-3350580',
        'Dahili: 1656',
        'Faks: +90-222-3359037',
      ],
      href: 'tel:+902223359037',
    },
    {
      icon: <FaEnvelope />,
      title: 'E-posta',
      details: ['bilgi@2Ninovasyon.com'],
      href: 'mailto:bilgi@2Ninovasyon.com',
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Adres',
      details: [
        'Anadolu Üniversitesi, Yunus Emre Kampüsü Teknopark Binası Kat:2 No: 206 Tepebaşı/Eskişehir',
      ],
      href: 'https://www.google.com/maps/@39.7952391,30.4970516,18z/data=!3m1!1e3',
    },
    {
      icon: <FaClock />,
      title: 'Çalışma Saatleri',
      details: ['Pazartesi - Cuma', '9:00 - 18:00', 'C.tesi - Pazar - Kapalı'],
      href: null,
    },
  ];

  return (
    <div className="section zubuz-section-padding2" style={{ backgroundColor: '#f8fafc' }}>
      <div className="container">
        <div className="row">
          {contactInfo.map((info, index) => (
            <div key={index} className="col-lg-3 col-md-6">
                <div className="zubuz-iconbox-wrap-left text-center-lg rt-mb-24 h-100 d-flex flex-column justify-content-between" 
                     style={{ 
                         backgroundColor: '#fff', 
                         padding: '40px 30px', 
                         borderRadius: '16px', 
                         boxShadow: '0 10px 40px rgba(0,0,0,0.04)',
                         border: '1px solid rgba(0,0,0,0.03)',
                         transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                     }}
                     onMouseEnter={(e) => {
                         e.currentTarget.style.transform = 'translateY(-10px)';
                         e.currentTarget.style.boxShadow = '0 20px 50px rgba(30, 108, 147, 0.1)';
                     }}
                     onMouseLeave={(e) => {
                         e.currentTarget.style.transform = 'translateY(0)';
                         e.currentTarget.style.boxShadow = '0 10px 40px rgba(0,0,0,0.04)';
                     }}
                >
                  <div>
                    <div className="zubuz-iconbox-icon" style={{ marginBottom: '25px' }}>
                         <div style={{
                             fontSize: '24px', 
                             color: '#1E6C93', 
                             display: 'flex', 
                             justifyContent: 'center', 
                             alignItems: 'center', 
                             width: '70px',
                             height: '70px',
                             backgroundColor: 'rgba(30, 108, 147, 0.05)',
                             borderRadius: '50%',
                             margin: '0 auto'
                         }}>
                            {info.icon}
                         </div>
                    </div>
                    <div className="zubuz-iconbox-data">
                        <h3 className="mb-3" style={{fontSize: '20px', fontWeight: '700', color: '#111'}}>{info.title}</h3>
                        <div style={{ color: '#555', fontSize: '15px' }}>
                            {info.details.map((line, i) => (
                                <p key={i} className="mb-1" style={{lineHeight: '1.6'}}>{line}</p>
                            ))}
                        </div>
                    </div>
                  </div>
                  
                   {info.href && (
                    <div className="mt-4 text-center">
                        <a href={info.href} className="zubuz-btn-text" style={{
                            textDecoration: 'none', 
                            color: '#1E6C93', 
                            fontWeight: '600',
                            borderBottom: '2px solid rgba(30, 108, 147, 0.2)', 
                            paddingBottom: '2px',
                            transition: 'all 0.3s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.borderColor = '#1E6C93'}
                        onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(30, 108, 147, 0.2)'}
                        >
                            İletişime Geç &rarr;
                        </a>
                    </div>
                   )}
                </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FasContactInfo;
