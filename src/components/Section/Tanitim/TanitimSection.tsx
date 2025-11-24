import { useState } from 'react';
import { 
  FaFileSignature, 
  FaSearch, 
  FaShieldAlt, 
  FaChartBar, 
  FaFileAlt, 
  FaBalanceScale, 
  FaChartPie, 
  FaChartLine, 
  FaCheckCircle, 
  FaArrowRight,
  FaCloud,
  FaCogs,
  FaFileCode,
  FaBrain,
  FaClipboardCheck,
  FaSyncAlt,
  FaUserTie,
  FaAward,
  FaProjectDiagram,
  FaServer
} from 'react-icons/fa';

const tabs = [
  { id: 'audit-process', label: 'Bağımsız Denetim Süreçleri' },
  { id: 'tfrs', label: 'TFRS Dönüşüm' },
  { id: 'bobi', label: 'BOBİ FRS Dönüşüm' },
  { id: 'fas', label: 'FAS Yazılımı' },
];

const auditSteps = [
  {
    id: 1,
    title: 'Müşteri Kabulü ve Sözleşme',
    icon: FaFileSignature,
    description: 'Bağımsız denetim sürecinin ilk aşaması müşteri kabulü ve sözleşme aşamasıdır. Bu aşamada denetim firmaları, yeni bir müşteriyi kabul etmeden önce müşterinin işletmesini, faaliyetlerini ve risk profilini yakından tanır. Denetim ekibi, müşterinin sektörü, finansal geçmişi ve etik durumu hakkında bilgiler toplar; ayrıca kendi bağımsızlığını değerlendirerek müşteriyle çalışmanın uygun olup olmadığını belirler.',
    details: [
      'Müşterinin sektörü ve finansal geçmişinin analizi',
      'Bağımsızlık ve etik değerlendirmesi',
      'Müşteri tanıma ve risk profili oluşturma'
    ],
    fasSolution: {
      title: 'FAS ile Dijital Müşteri Kabulü',
      description: 'FAS denetim yazılımı, müşteri kabul sürecini son derece pratik hale getirir. Yazılım, müşteri tanıma formları, teklif hesaplama aracı ve standart denetim sözleşmesi gibi şablonlar sunarak tüm gerekli belgelerin elektronik ortamda hazırlanmasını sağlar.',
      features: [
        'Otomatik "Müşteri Tanıma Belgesi" oluşturma',
        'Hazır şablonlarla Bağımsız Denetim Sözleşmesi üretimi',
        'Dijital arşivleme ve referans yönetimi',
        'Dürüstlük ve yetkinlik kontrol listeleri'
      ]
    }
  },
  {
    id: 2,
    title: 'Denetim Planlama ve Risk Tespiti',
    icon: FaSearch,
    description: 'Denetim planlama aşaması, denetimin başarıyla yürütülmesi için kritik bir evredir. Bu aşamada sorumlu denetçi ve ekibi, denetlenecek işletmenin yapısını, sektör ortamını ve finansal durumu detaylıca anlar. Planlama sürecinde denetim kapsamı belirlenir, zaman çizelgesi oluşturulur ve denetim kadrosu iş bölümü yaparak görev dağılımı gerçekleştirilir.',
    details: [
      'Denetim kapsamı ve zaman çizelgesinin belirlenmesi',
      'Denetim kadrosu ve görev dağılımı',
      'Önceki dönem verilerinin incelenmesi'
    ],
    fasSolution: {
      title: 'Akıllı Planlama Modülü',
      description: 'FAS, planlama aşamasında denetim ekibine büyük kolaylık sağlar. Yazılım sayesinde müşteri işletmeye ait elektronik defterler, mizanlar ve önceki yıllara ait finansal tablolar gibi veriler hızlıca sisteme yüklenebilir.',
      features: [
        'Elektronik defter ve mizanların hızlı yüklenmesi',
        'Otomatik finansal analiz ve trend tespiti',
        'Özelleştirilebilir denetim planı şablonları',
        'Ekip görev atamaları ve takvim yönetimi'
      ]
    }
  },
  {
    id: 3,
    title: 'Risk Değerlendirme',
    icon: FaShieldAlt,
    description: 'Risk değerlendirme, denetçilerin işletmenin finansal tablolarındaki önemli yanlış bildirim risklerini belirlediği ve analiz ettiği aşamadır. Bu süreçte işletmenin faaliyet gösterdiği sektör, iç kontrol yapısı, daha önce yaşanmış finansal problemler gibi birçok faktör göz önüne alınır.',
    details: [
      'Sektörel ve iç kontrol risklerinin analizi',
      'Önemli hesap kalemlerindeki risklerin saptanması',
      'Hata ve hile risklerinin değerlendirilmesi'
    ],
    fasSolution: {
      title: 'Sistematik Risk Analizi',
      description: 'FAS, risk değerlendirme adımında adeta bir rehber gibi çalışır. Program, önceden tanımlı risk anketleri ve kontrol listeleri sunarak denetçinin işletmenin her yönünü sistematik biçimde incelemesine yardımcı olur.',
      features: [
        'Önceden tanımlı risk anketleri',
        'Otomatik oran analizleri ve kıyaslamalar',
        'Risklerin finansal tablo kalemleriyle ilişkilendirilmesi',
        'Test türü (kontrol/maddi doğruluk) planlaması'
      ]
    }
  },
  {
    id: 4,
    title: 'Denetim Testleri',
    icon: FaChartBar,
    description: 'Denetim testleri aşaması, planlama ve risk değerlendirme sürecinde belirlenen kritik alanlarda fiilen denetim prosedürlerinin uygulandığı bölümdür. Bu aşamada denetim ekibi, şirketin mali kayıtları üzerinde detaylı incelemeler yaparak kanıt toplar.',
    details: [
      'İç kontrol sisteminin etkinliğinin testi',
      'Hesap kalemlerinin maddi doğruluk testleri',
      'Kanıt toplama ve belgeleme'
    ],
    fasSolution: {
      title: 'Entegre Test ve Kanıt Yönetimi',
      description: 'FAS, bu kritik uygulama aşamasında denetim ekibine kapsamlı bir çalışma kâğıdı yönetimi sunarak işleri büyük ölçüde kolaylaştırır. İç kontrol testleri için FAS\'da, satış-tahsilat veya alım-ödeme gibi önemli süreçlere ilişkin standart kontrol listeleri mevcuttur.',
      features: [
        'Standart iç kontrol listeleri ve değerlendirme',
        'Otomatik örneklem seçimi ve veri analizi',
        'Kanıt dokümanlarının (fatura, dekont vb.) sisteme eklenmesi',
        'Otomatik düzeltme fişleri ve hesaplamalar'
      ]
    }
  },
  {
    id: 5,
    title: 'Raporlama',
    icon: FaFileAlt,
    description: 'Denetim sürecinin son aşaması olan raporlama, yapılan çalışmanın paydaşlara sunulması açısından büyük önem taşır. Bu aşamada denetim ekibi, elde edilen tüm kanıtları ve bulguları yeniden değerlendirerek finansal tabloların gerçeği yansıtıp yansıtmadığı konusunda bir sonuca varır.',
    details: [
      'Bilanço sonrası olayların incelenmesi',
      'İşletme sürekliliğinin değerlendirilmesi',
      'Nihai finansal tabloların ve dipnotların hazırlanması'
    ],
    fasSolution: {
      title: 'Otomatik Rapor Oluşturucu',
      description: 'FAS, raporlama aşamasında da denetçilere yol gösterir ve işlerini kolaylaştırır. Yazılımdaki kontrol listeleri, denetim sonunda gözden geçirilmesi gereken tüm konuları hatırlatarak hiçbir kritik adımın atlanmamasını sağlar.',
      features: [
        'TFRS/BOBİ FRS uyumlu dipnot taslakları',
        'Otomatik Bağımsız Denetim Raporu üretimi',
        'Sonraki olaylar ve süreklilik kontrol listeleri',
        'Dijital müşteri dosyası arşivi'
      ]
    }
  },
  {
    id: 6,
    title: 'Kalite Yönetim Sistemi',
    icon: FaBalanceScale,
    description: 'Bağımsız denetimde kalite yönetimi, her aşamada gözetilmesi gereken hayati bir unsurdur. Denetim firmaları hem firma düzeyinde hem de her bir denetim sözleşmesi düzeyinde uymaları gereken kalite kontrol standartlarına tabidir.',
    details: [
      'Bağımsızlık ve etik kurallara uyum',
      'Dosya bazında kalite gözden geçirmesi',
      'Firma geneli kalite izleme'
    ],
    fasSolution: {
      title: 'Entegre Kalite Kontrol',
      description: 'FAS, entegre kalite yönetimi özellikleriyle bu gereklilikleri karşılamanızı kolaylaştırır. Yazılım, sürecin her kritik aşamasında kalite kontrol adımlarını yerleştirir.',
      features: [
        'Zorunlu kalite kontrol adımları ve onaylar',
        'Sorumlu denetçi gözden geçirme modülü',
        'Müşteri memnuniyet anketleri ve geri bildirim',
        'Düzeltici faaliyet takibi ve istatistikler'
      ]
    }
  }
];

const TanitimSection = () => {
  const [activeTab, setActiveTab] = useState('audit-process');

  return (
    <div className="section zubuz-section-padding3 bg-light">
      <style>
        {`
          .hover-lift {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }
          .hover-lift:hover {
            transform: translateY(-5px);
            box-shadow: 0 1rem 3rem rgba(0,0,0,.175)!important;
          }
          .animate-fade-in {
            animation: fadeIn 0.5s ease-in-out;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .btn-dark {
            background-color: #1e293b;
            border-color: #1e293b;
          }
          .text-primary {
            color: var(--primary-color, #1E6C93) !important;
          }
          .bg-primary {
            background-color: var(--primary-color, #1E6C93) !important;
          }
          .btn-primary {
             background-color: var(--primary-color, #1E6C93) !important;
             border-color: var(--primary-color, #1E6C93) !important;
          }
          .badge.bg-primary {
            background-color: rgba(30, 108, 147, 0.1) !important;
            color: var(--primary-color, #1E6C93) !important;
          }
          .icon-box.bg-primary {
            background-color: rgba(30, 108, 147, 0.1) !important;
            color: var(--primary-color, #1E6C93) !important;
          }
        `}
      </style>
      {/* Tabs Navigation */}
      <div className="container mb-5">
        <div className="d-flex justify-content-center gap-2 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`btn rounded-pill px-4 py-2 fw-bold transition-all ${
                activeTab === tab.id
                  ? 'btn-dark shadow'
                  : 'btn-white text-secondary border'
              }`}
              style={{ transition: 'all 0.3s ease' }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="container">
        
        {/* Audit Process Tab */}
        {activeTab === 'audit-process' && (
          <div className="animate-fade-in">
             <div className="zubuz-section-title text-center mb-5">
               <h2>Kapsamlı Denetim Yolculuğu</h2>
               <p>FAS, bağımsız denetim sürecinin her adımını titizlikle yönetmeniz için tasarlanmıştır.</p>
             </div>

             <div className="audit-steps-wrapper">
               {auditSteps.map((step, index) => (
                 <div key={step.id} className="row align-items-center mb-5 pb-5 border-bottom border-light">
                   {/* Left Side (Text) - Alternates */}
                   <div className={`col-lg-6 mb-4 mb-lg-0 ${index % 2 === 1 ? 'order-lg-2 ps-lg-5' : 'pe-lg-5'}`}>
                     <div className="d-flex align-items-center mb-3">
                       <div className="icon-box bg-primary bg-opacity-10 text-primary rounded p-3 me-3">
                         <step.icon size={24} />
                       </div>
                       <span className="h5 text-primary mb-0">Adım {step.id}</span>
                     </div>
                     <h3 className="fw-bold mb-3">{step.title}</h3>
                     <p className="text-muted mb-4">{step.description}</p>
                     <ul className="list-unstyled">
                        {step.details.map((detail) => (
                          <li key={detail} className="d-flex align-items-center mb-2">
                            <FaCheckCircle className="text-success me-2 flex-shrink-0" />
                            <span>{detail}</span>
                          </li>
                        ))}
                     </ul>
                   </div>

                   {/* Right Side (Solution Card) - Alternates */}
                   <div className={`col-lg-6 ${index % 2 === 1 ? 'order-lg-1' : ''}`}>
                     <div className="card border-0 shadow-lg hover-lift overflow-hidden h-100" style={{ borderRadius: '20px' }}>
                       <div className="card-header bg-dark text-white p-4 border-0">
                         <div className="d-flex justify-content-between align-items-center">
                           <div className="d-flex align-items-center gap-3">
                              <div className="bg-white bg-opacity-10 p-2 rounded">
                                <step.icon className="text-info" />
                              </div>
                              <h5 className="mb-0 text-white">{step.fasSolution.title}</h5>
                           </div>
                           <FaArrowRight className="text-muted" />
                         </div>
                       </div>
                       <div className="card-body p-4 bg-white">
                         <p className="card-text text-muted mb-4">{step.fasSolution.description}</p>
                         <div className="bg-light p-3 rounded">
                           {step.fasSolution.features.map((feature) => (
                             <div key={feature} className="d-flex align-items-start mb-2 last-mb-0">
                               <FaCheckCircle className="text-primary me-2 mt-1 flex-shrink-0" size={14} />
                               <small className="text-dark fw-medium">{feature}</small>
                             </div>
                           ))}
                         </div>
                       </div>
                     </div>
                   </div>
                 </div>
               ))}
             </div>
          </div>
        )}

        {/* TFRS Tab */}
        {activeTab === 'tfrs' && (
          <div className="row justify-content-center animate-fade-in">
            <div className="col-lg-10">
              <div className="card border-0 shadow-lg overflow-hidden" style={{ borderRadius: '30px' }}>
                <div className="bg-primary p-5 text-white text-center position-relative overflow-hidden">
                   <div className="position-relative z-1">
                      <FaChartPie size={60} className="mb-4 text-white opacity-75" />
                      <h2 className="display-5 fw-bold text-white mb-3">TFRS Dönüşüm</h2>
                      <p className="lead text-white-50">Uluslararası Finansal Raporlama Standartlarına tam uyum.</p>
                   </div>
                </div>
                <div className="card-body p-5">
                  <p className="lead text-center text-muted mb-5">
                    TFRS dönüşüm modülünde fiş girişi ile finansal tablo ve dipnotları otomatik olarak oluşmaktadır. Karmaşık hesaplamalar ve standart uyumluluğu FAS tarafından yönetilir.
                  </p>
                  <div className="row g-4">
                    <div className="col-md-6">
                      <div className="p-4 bg-light rounded-4 h-100">
                        <h4 className="fw-bold mb-3 text-dark">Otomatik Tablo Oluşturma</h4>
                        <p className="text-muted mb-0">Fiş girişleriniz anında TFRS uyumlu finansal tablolara dönüştürülür. Manuel hataları ortadan kaldırır.</p>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="p-4 bg-light rounded-4 h-100">
                        <h4 className="fw-bold mb-3 text-dark">Akıllı Dipnot Yönetimi</h4>
                        <p className="text-muted mb-0">TFRS standartlarına uygun dipnotlar, finansal verilerinizle senkronize olarak otomatik oluşturulur.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* BOBI Tab */}
        {activeTab === 'bobi' && (
          <div className="row justify-content-center animate-fade-in">
             <div className="col-lg-10">
              <div className="card border-0 shadow-lg overflow-hidden" style={{ borderRadius: '30px' }}>
                <div className="bg-success p-5 text-white text-center position-relative overflow-hidden">
                   <div className="position-relative z-1">
                      <FaChartLine size={60} className="mb-4 text-white opacity-75" />
                      <h2 className="display-5 fw-bold text-white mb-3">BOBİ FRS Dönüşüm</h2>
                      <p className="lead text-white-50">Büyük ve Orta Boy İşletmeler için Finansal Raporlama Standardı.</p>
                   </div>
                </div>
                <div className="card-body p-5">
                  <p className="lead text-center text-muted mb-5">
                    BOBİ FRS dönüşüm modülünde, işletmenizin verileri standartlara uygun şekilde işlenir. Fiş girişinden raporlamaya kadar kesintisiz bir süreç sunar.
                  </p>
                  <div className="row g-4">
                    <div className="col-md-6">
                      <div className="p-4 bg-light rounded-4 h-100">
                        <h4 className="fw-bold mb-3 text-dark">BOBİ FRS Uyumlu</h4>
                        <p className="text-muted mb-0">Türkiye'deki işletmelerin ihtiyaçlarına ve yasal gerekliliklerine tam uygunluk sağlar.</p>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="p-4 bg-light rounded-4 h-100">
                        <h4 className="fw-bold mb-3 text-dark">Hızlı ve Güvenilir</h4>
                        <p className="text-muted mb-0">Karmaşık dönüşüm süreçlerini saniyeler içinde tamamlayın. Denetim izi ve veri tutarlılığı garanti altındadır.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* FAS Tab */}
        {activeTab === 'fas' && (
          <div className="row justify-content-center animate-fade-in">
            <div className="col-lg-10">
              
              {/* Intro Card */}
              <div className="card border-0 shadow-lg mb-5 overflow-hidden" style={{ borderRadius: '30px' }}>
                <div className="bg-dark p-5 text-white text-center position-relative overflow-hidden">
                  <div className="position-relative z-1">
                    <div className="d-inline-flex align-items-center gap-2 px-4 py-2 rounded-pill mb-4" style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(5px)' }}>
                      <span className="d-inline-block rounded-circle bg-success" style={{width: '6px', height: '6px'}}></span>
                      <span className="fw-bold text-sm text-white">TÜBİTAK Destekli Proje</span>
                    </div>
                    <h2 className="display-5 fw-bold text-white mb-3">FAS Bağımsız Denetim Yazılımı</h2>
                    <p className="lead text-white-50">Uluslararası Standartlara Uygun Akıllı Finansal Denetim Sistemi Bulut Uygulaması</p>
                  </div>
                </div>
                <div className="card-body p-5">
                  <p className="lead text-center text-muted mb-5">
                    TÜBİTAK desteği ile geliştirilmiş, Uluslararası Standartlara uygun akıllı finansal denetim sistemi. Bulut tabanlı yapısıyla mekan bağımsız çalışma özgürlüğü.
                  </p>
                  <div className="row g-4">
                    <div className="col-md-6">
                      <div className="p-4 bg-light rounded-4 h-100">
                        <div className="d-flex align-items-center gap-3 mb-3">
                           <FaProjectDiagram size={24} className="text-dark" />
                           <h4 className="fw-bold mb-0 text-dark">Proje Kapsamı</h4>
                        </div>
                        <p className="text-muted mb-3">
                          Denetime tabi şirketlerin finansal tablolarının Uluslararası denetim standartlarıyla uyumlu Türkiye Denetim Standartları kapsamında bağımsız denetiminin yapılmasını sağlayan akıllı karar destek sistemi.
                        </p>
                        <p className="text-muted mb-0">
                          Müşteri kabulden raporlamaya kadar tüm süreçlerin dijital yönetimi.
                        </p>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="p-4 bg-light rounded-4 h-100">
                        <div className="d-flex align-items-center gap-3 mb-3">
                           <FaServer size={24} className="text-dark" />
                           <h4 className="fw-bold mb-0 text-dark">Teknolojik Altyapı</h4>
                        </div>
                        <p className="text-muted mb-3">
                          XBRL ve e-Defter entegrasyonu ile tam otomatik veri akışı. Bulut tabanlı mimari sayesinde mekan bağımsız çalışma özgürlüğü.
                        </p>
                        <p className="text-muted mb-0">
                          Sektörel iş zekası uygulaması ile denetim süreçlerinde hız ve maliyet etkinliği.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Innovative Aspects */}
              <div className="mb-5">
                <div className="text-center mb-4">
                   <h3 className="fw-bold">Yenilikçi Yönleri ve Üstünlükleri</h3>
                   <p className="text-muted mx-auto" style={{maxWidth: '700px'}}>
                     Uzmanların bilgi birikimlerinin bir yazılım üzerinden kurallar ile kontrol edilebilir olması daha önceden yapılmış uygulamaları olsa da, Türkiye için yeni bir uygulamadır. Bu yaklaşım sayesinde en güncel kurallara homojen bir şekilde erişim sağlanmış olacaktır.
                   </p>
                </div>
                
                <div className="row g-3">
                  {[
                    { title: 'Bulut Teknolojisi', desc: 'Bulut üzerinde çalışma ve depolama imkanı', icon: FaCloud },
                    { title: 'Kural Motoru', desc: 'Otomatik kontrol ve karar destek mekanizması', icon: FaCogs },
                    { title: 'XBRL Entegrasyonu', desc: 'e-Defter ve finansal verilerin otomatik aktarımı', icon: FaFileCode },
                    { title: 'İş Zekası', desc: 'Otomatik hesaplama ve analitik raporlama', icon: FaBrain },
                    { title: 'Standartlara Uyum', desc: 'TFRS ve BOBİ FRS tam dönüşüm yeteneği', icon: FaClipboardCheck },
                    { title: 'Sürekli Güncel', desc: 'Mevzuat değişikliklerinin anında sisteme yansıması', icon: FaSyncAlt },
                    { title: 'Uzman Sistem', desc: 'Denetim sürecini yönlendiren akıllı asistan', icon: FaUserTie },
                    { title: 'Kalite Kontrol', desc: 'Entegre kalite kontrol ve denetim izi', icon: FaAward },
                  ].map((item) => (
                    <div key={item.title} className="col-md-3 col-sm-6">
                      <div className="card h-100 border-0 shadow-sm bg-white hover-lift text-center p-4" style={{borderRadius: '20px'}}>
                        <div className="mb-3 mx-auto rounded-circle d-flex align-items-center justify-content-center" style={{width: '60px', height: '60px', backgroundColor: 'rgba(30, 108, 147, 0.1)', color: '#1E6C93'}}>
                           <item.icon size={28} />
                        </div>
                        <h5 className="fw-bold text-dark text-sm mb-2">{item.title}</h5>
                        <p className="text-muted small mb-0">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process Breakdown Grid */}
              <div className="card border-0 shadow-lg overflow-hidden mb-5" style={{ borderRadius: '30px' }}>
                 <div className="card-header bg-light border-0 p-4">
                    <h3 className="fw-bold text-center mb-0">FAS Modülleri ve İşlevleri</h3>
                 </div>
                 <div className="card-body p-0">
                    <div className="row g-0">
                       {[
                          { title: 'Müşteri Kabul', desc: 'TDS çerçevesinde müşterinin kabulü ya da reddedilmesi süreçleri.' },
                          { title: 'Denetim Dosyası', desc: 'Denetim döneminin oluşturulması ve dosya yönetimi.' },
                          { title: 'Ön Çalışma ve Planlama', desc: 'TDS kapsamında çalışma planı ve ekip görevlendirmesi.' },
                          { title: 'Risk Anketi', desc: 'TFRS, İşletme Çevresi, Nakit Döngüsü gibi konularda risk tespiti.' },
                          { title: 'Risk Değerlendirme', desc: 'Risklerin hesaplarla ilişkisi, maddi doğruluk/kontrol testi kararları.' },
                          { title: 'Kontrol Testi', desc: 'Risklere yönelik sonuçların değerlendirilmesi.' },
                          { title: 'Maddi Doğruluk Testleri', desc: 'Entegre programlardan aktarılan veriler üzerinde işlem yapılması.' },
                          { title: 'Çalışma Mizanı', desc: 'Veriler üzerinden otomatik mizan ve mali tablo oluşturma.' },
                          { title: 'Düzeltme İşlemleri', desc: 'Mali tablo dönüşümü için otomatik düzeltme fişleri.' },
                          { title: 'Raporlama', desc: 'Bilanço sonrası olaylar, süreklilik analizi ve otomatik rapor üretimi.' },
                       ].map((modul) => (
                          <div key={modul.title} className="col-md-6 p-4 border-bottom border-end-md">
                             <div className="d-flex">
                                <div className="me-3 mt-1 text-primary">
                                   <FaArrowRight />
                                </div>
                                <div>
                                   <h5 className="fw-bold text-dark">{modul.title}</h5>
                                   <p className="text-muted mb-0">{modul.desc}</p>
                                </div>
                             </div>
                          </div>
                       ))}
                    </div>
                 </div>
              </div>

              {/* Footer Note */}
              <div className="alert alert-primary border-0 d-flex align-items-center justify-content-center p-4 rounded-4" role="alert">
                  <FaShieldAlt className="text-primary me-3" size={24} />
                  <div className="text-primary fw-bold">
                     Mevzuat takibi ve yazılım geliştirme işlemleri TÜRMOB tarafından gerçekleştirilmektedir.
                  </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default TanitimSection;

