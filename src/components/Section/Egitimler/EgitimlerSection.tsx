import { useState } from "react";
import { FaClock, FaLayerGroup, FaCheckCircle, FaGraduationCap, FaChalkboardTeacher, FaBookReader, FaStar } from "react-icons/fa";

interface Session {
  time: string;
  title: string;
  topics: string[];
  practice?: string;
  caseStudy?: string;
}

interface Day {
  title: string;
  hours: string;
  sessions: Session[];
}

interface Program {
  id: string;
  title: string;
  badge: string;
  summary: {
    duration: string;
    audience: string | null;
    level: string | null;
    goal: string | null;
  };
  days: Day[];
}

const EgitimlerSection = () => {
  const [activeTab, setActiveTab] = useState("tfrs");

  const tabs = [
    { id: "tfrs", label: "TFRS / BOBİ FRS Eğitimi", icon: <FaBookReader /> },
    { id: "denetim", label: "Bağımsız Denetim Eğitimi", icon: <FaChalkboardTeacher /> },
  ];

  const programs: Program[] = [
    {
      id: "tfrs",
      title: "TFRS / BOBİ FRS Uzmanlık Programı",
      badge: "21 Kredi / 3 Gün",
      summary: {
        duration: "3 Gün (21 KGK Kredisi)",
        audience: "Bağımsız Denetçiler, Kıdemli Denetçiler",
        level: "Orta – İleri Seviye",
        goal: "TFRS ve BOBİ FRS standartlarının derinlemesine analizi, uygulama farkları ve denetim perspektifinden finansal raporlama süreçlerinin yönetimi."
      },
      days: [
        {
          title: "Kavramsal Çerçeve ve Temel Standartlar",
          hours: "7 Saat",
          sessions: [
            {
              time: "09:30 – 10:15",
              title: "Konuya Genel Bakış",
              topics: [
                "Finansal raporlama çerçeveleri",
                "TFRS / BOBİ FRS ayrımı ve yükümlülükler",
                "Ölçek bazlı uygulama farkları"
              ]
            },
            {
              time: "10:15 – 11:15",
              title: "Kavramsal Çerçeve – TFRS vs BOBİ FRS",
              topics: [
                "Finansal tabloların amacı ve niteliksel özellikleri",
                "Önemlilik, ihtiyat ve gerçeğe uygun değer",
                "Ölçüm farkları ve muhasebe politikaları"
              ],
              practice: "Gerçeğe uygun değer – maliyet modeli karşılaştırması"
            },
            {
              time: "11:30 – 12:30",
              title: "Finansal Durum Tablosu Unsurları",
              topics: [
                "Dönen/Duran varlık ayrımları",
                "Karşılık ve yükümlülük tanımları",
                "BOBİ FRS'de finansal araçlar (basit model)",
                "TFRS 9 temel prensipler"
              ],
              practice: "Finansal durum tablosu sınıflandırma testi"
            },
            {
              time: "13:30 – 14:30",
              title: "Hasılatın Muhasebeleştirilmesi",
              topics: [
                "TFRS 15: Beş aşamalı model",
                "Hizmet & mal teslimi ayrımı",
                "Çok unsurlu sözleşmeler",
                "BOBİ FRS 5: Basitleştirilmiş hasılat modeli"
              ],
              practice: "İnşaat, yazılım ve hizmet sözleşmesi örnekleri"
            },
            {
              time: "14:45 – 16:00",
              title: "Stoklar (TMS 2 / BOBİ FRS 6)",
              topics: [
                "Maliyet yöntemleri ve değerleme",
                "Net gerçekleşebilir değer hesaplaması",
                "Üretim maliyetlerinin kapsamı",
                "Fire, kayıp ve değer düşüklüğü"
              ],
              caseStudy: "Depo sayımı ve değer düşüklüğü senaryosu"
            }
          ]
        },
        {
          title: "Varlıklar, Yükümlülükler ve Yatırım",
          hours: "7 Saat",
          sessions: [
            {
              time: "09:30 – 10:45",
              title: "Maddi Duran Varlıklar",
              topics: [
                "İlk muhasebeleştirme esasları",
                "Yeniden değerleme modeli (TFRS)",
                "Faydalı ömür ve amortisman testleri",
                "BOBİ FRS: Bileşen yaklaşımı"
              ],
              practice: "Amortisman simülasyonu"
            },
            {
              time: "11:00 – 12:15",
              title: "Maddi Olmayan Duran Varlıklar",
              topics: [
                "Şerefiye muhasebesi",
                "Ar-Ge vs Pazarlama harcamaları",
                "Yazılım geliştirme maliyetleri",
                "Değer düşüklüğü testleri"
              ],
              caseStudy: "Yazılım geliştirme maliyetinin aktifleştirilmesi"
            },
            {
              time: "13:30 – 14:15",
              title: "Yatırım Amaçlı Gayrimenkuller",
              topics: [
                "Gerçeğe uygun değer modeli",
                "BOBİ FRS: Maliyet modeli zorunluluğu",
                "Kiralamalarda sınıflandırma"
              ]
            },
            {
              time: "14:15 – 15:00",
              title: "Kiralamalar (TFRS 16 / BOBİ FRS 13)",
              topics: [
                "Kiracı bilanço etkileri",
                "Kullanım hakkı varlığı",
                "BOBİ FRS: Basit kiralama yaklaşımı"
              ],
              practice: "Kira sözleşmesi muhasebesi"
            },
            {
              time: "15:15 – 16:00",
              title: "Karşılıklar ve Koşullu Borçlar",
              topics: [
                "Karşılık oluşturma kriterleri",
                "Tazminat ve dava karşılıkları",
                "BOBİ FRS’de tahmin unsurları"
              ],
              practice: "Garanti gideri hesaplaması"
            }
          ]
        },
        {
          title: "Konsolidasyon ve Raporlama",
          hours: "7 Saat",
          sessions: [
            {
              time: "09:30 – 10:45",
              title: "Konsolidasyon İlkeleri",
              topics: [
                "Kontrol kavramı ve bağlı ortaklıklar",
                "Konsolide tablo oluşturma adımları",
                "Şerefiye ve ana ortaklık payları",
                "BOBİ FRS: Konsolidasyon muafiyetleri"
              ],
              practice: "Basit konsolide bilanço hazırlama"
            },
            {
              time: "11:00 – 12:00",
              title: "Finansal Araçlar",
              topics: [
                "Sınıflandırma ve ölçüm kategorileri",
                "Beklenen kredi zararları (TFRS 9)",
                "BOBİ FRS: Basitleştirilmiş finansal araçlar"
              ]
            },
            {
              time: "13:30 – 14:30",
              title: "Finansal Tablo Sunumu",
              topics: [
                "TFRS ve BOBİ FRS sunum farkları",
                "Faaliyet dışı kalemler",
                "Diğer kapsamlı gelir",
                "Nakit akış sınıflandırmaları"
              ],
              practice: "Nakit akış tablosu düzenleme"
            },
            {
              time: "14:45 – 15:30",
              title: "Dipnotlar ve Açıklamalar",
              topics: [
                "KGK kilit açıklama alanları",
                "TFRS / BOBİ FRS dipnot farkları",
                "Denetim raporu hususları"
              ]
            },
            {
              time: "15:30 – 17:00",
              title: "Değerlendirme ve Kapanış",
              topics: ["Soru & Cevap", "Genel Değerlendirme"]
            }
          ]
        }
      ]
    },
    {
      id: "denetim",
      title: "Bağımsız Denetim Uzmanlık Programı",
      badge: "21 Kredi / 3 Gün",
      summary: {
        duration: "3 Gün (21 KGK Kredisi)",
        audience: "Denetçiler ve Denetçi Adayları",
        level: "Uygulamalı – İleri Seviye",
        goal: "Bağımsız denetim standartlarına (BDS) tam uyum, risk odaklı denetim yaklaşımı ve FAS yazılımı ile dijital denetim uygulamaları."
      },
      days: [
        {
          title: "Planlama ve Risk Değerlendirme",
          hours: "7 Saat",
          sessions: [
            {
              time: "09:30 – 10:15",
              title: "Bağımsız Denetimin Çerçevesi",
              topics: [
                "KGK mevzuatı ve BDS yapısı",
                "Amaç, kapsam ve mesleki şüphecilik",
                "Denetim süreci: Planlama – Yürütme – Raporlama"
              ]
            },
            {
              time: "10:15 – 11:15",
              title: "Denetim Dosyası ve Çalışma Kağıtları",
              topics: [
                "BDS 230: Denetim belgelendirmesi",
                "Kanıt zinciri oluşturma",
                "KGK incelemelerinde sık görülen eksiklikler"
              ]
            },
            {
              time: "11:30 – 12:30",
              title: "İşletmenin Tanınması (BDS 315)",
              topics: [
                "Faaliyetler ve süreç analizi",
                "İç kontrol bileşenleri",
                "Doğal risk ve kontrol riski ilişkisi"
              ]
            },
            {
              time: "13:30 – 14:30",
              title: "Analitik Prosedürler (BDS 520)",
              topics: [
                "Trend ve oran analizleri",
                "Sektör karşılaştırmaları",
                "Önemlilik öncesi analitik prosedürler"
              ]
            },
            {
              time: "14:45 – 16:00",
              title: "Hile Riski (BDS 240)",
              topics: [
                "Hile üçgeni ve göstergeler",
                "Yönetimden sorgulama teknikleri",
                "Hileye karşı denetim prosedürleri"
              ]
            }
          ]
        },
        {
          title: "Önemlilik ve Kanıt Toplama",
          hours: "7 Saat",
          sessions: [
            {
              time: "09:30 – 10:45",
              title: "Önemlilik ve Strateji",
              topics: [
                "Finansal tablo ve performans önemliliği",
                "Hata toleransı belirleme",
                "Kontrol testleri vs Ayrıntı testleri"
              ]
            },
            {
              time: "11:00 – 12:15",
              title: "Denetimde Örnekleme (BDS 530)",
              topics: [
                "Evren ve örneklem büyüklüğü",
                "Güvenilirlik düzeyi",
                "Nitelik ve ayrıntı testleri"
              ]
            },
            {
              time: "13:30 – 14:15",
              title: "Gelir ve Alacaklar Döngüsü",
              topics: [
                "Gelir tanıma riskleri",
                "Dış teyit prosedürleri (Mutabakatlar)",
                "Şüpheli alacak karşılık testleri"
              ]
            },
            {
              time: "14:15 – 15:00",
              title: "Stok Denetimi",
              topics: [
                "Stok sayımına nezaret",
                "Kayıt-fiili mutabakat testleri",
                "Değer düşüklüğü ve maliyet analizleri"
              ]
            },
            {
              time: "15:15 – 16:00",
              title: "Duran Varlıklar",
              topics: [
                "Amortisman yeniden hesaplamaları",
                "Varlık ekleme/çıkarma testleri",
                "Maddi doğrulama teknikleri"
              ]
            }
          ]
        },
        {
          title: "Dijital Denetim ve Raporlama",
          hours: "7 Saat",
          sessions: [
            {
              time: "09:30 – 10:30",
              title: "E-Defter ve Dijital Denetim",
              topics: [
                "Büyük Defter XML yapısı ve kontroller",
                "Dijital veriden kanıt elde etme",
                "Veri bütünlüğü doğrulama"
              ]
            },
            {
              time: "10:30 – 11:30",
              title: "FAS Denetim Programı Entegrasyonu",
              topics: [
                "XML veri yükleme ve işleme",
                "Otomatik mizan oluşturma",
                "Hesap hareketlerinin görselleştirilmesi"
              ]
            },
            {
              time: "11:45 – 12:30",
              title: "FAS ile Analitik İnceleme",
              topics: [
                "Otomatik trend analizleri",
                "Olağan dışı hareket tespiti",
                "Yoğunluk haritaları"
              ]
            },
            {
              time: "13:30 – 14:15",
              title: "Otomatik Örnekleme",
              topics: [
                "Tüm popülasyon üzerinde analiz",
                "Parametrik örneklem seçimi",
                "Riskli fişlerin filtrelenmesi"
              ]
            },
            {
              time: "14:15 – 15:00",
              title: "Hesap Bazlı Uygulamalar",
              topics: [
                "600 Gelir hesapları analizi",
                "120/320 Cari hesap eşleştirmeleri",
                "Stok maliyet hareketleri"
              ]
            },
            {
              time: "15:15 – 16:00",
              title: "Denetim Raporu ve Kapanış",
              topics: [
                "Bulguların raporlanması",
                "Yönetim beyanı ve görüş oluşturma",
                "Dosya arşivleme"
              ]
            }
          ]
        }
      ]
    }
  ];

  const filteredPrograms = programs.filter((program) => program.id === activeTab);

  return (
    <div className="section bg-light" style={{ padding: "80px 0", fontFamily: "'Inter', sans-serif" }}>
      <div className="container">
        
        {/* Premium Tab Navigation */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8">
            <div className="p-2 bg-white rounded-pill shadow-sm d-flex position-relative" style={{ border: "1px solid rgba(0,0,0,0.05)" }}>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`btn rounded-pill flex-grow-1 py-3 fw-bold d-flex align-items-center justify-content-center gap-2 position-relative z-1 ${
                    activeTab === tab.id ? "text-white" : "text-secondary"
                  }`}
                  style={{ 
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                    border: "none",
                    background: activeTab === tab.id ? "#1E6C93" : "transparent",
                    boxShadow: activeTab === tab.id ? "0 4px 20px rgba(30, 108, 147, 0.3)" : "none"
                  }}
                >
                  <span style={{ fontSize: "1.1rem" }}>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredPrograms.map((program, index) => (
          <div key={index} className="animate-fade-in">
            
            {/* Hero Summary Card */}
            <div 
              className="card border-0 text-white mb-5 overflow-hidden position-relative shadow-lg"
              style={{ 
                borderRadius: "30px", 
                background: "linear-gradient(135deg, #1E6C93 0%, #103e56 100%)"
              }}
            >
              {/* Background Pattern */}
              <div 
                className="position-absolute top-0 start-0 w-100 h-100" 
                style={{ 
                  backgroundImage: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)", 
                  pointerEvents: "none" 
                }} 
              />
              
              <div className="card-body p-5 position-relative z-1">
                <div className="row align-items-center">
                  <div className="col-lg-8">
                    <div className="d-inline-block px-3 py-1 rounded-pill bg-white bg-opacity-25 border border-white border-opacity-25 mb-4 backdrop-blur-sm">
                      <span className="fw-bold small text-white letter-spacing-1">★ {program.badge}</span>
                    </div>
                    <h1 className="display-5 fw-bold mb-4 text-white">{program.title}</h1>
                    <p className="lead text-white opacity-75 mb-5" style={{ maxWidth: "800px", lineHeight: "1.6" }}>
                      {program.summary.goal}
                    </p>
                    
                    <div className="d-flex flex-wrap gap-4">
                      <div className="d-flex align-items-center gap-3">
                        <div className="rounded-circle bg-white p-2 d-flex align-items-center justify-content-center" style={{ width: "48px", height: "48px" }}>
                          <FaClock size={24} color="#1E6C93" />
                        </div>
                        <div>
                          <span className="d-block text-white opacity-75 small">Süre</span>
                          <span className="fw-bold">{program.summary.duration}</span>
                        </div>
                      </div>
                      <div className="vr bg-white opacity-25 my-1"></div>
                      <div className="d-flex align-items-center gap-3">
                        <div className="rounded-circle bg-white p-2 d-flex align-items-center justify-content-center" style={{ width: "48px", height: "48px" }}>
                          <FaLayerGroup size={24} color="#1E6C93" />
                        </div>
                        <div>
                          <span className="d-block text-white opacity-75 small">Seviye</span>
                          <span className="fw-bold">{program.summary.level}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 d-none d-lg-flex justify-content-end">
                    <FaGraduationCap size={280} className="text-white opacity-10" style={{ transform: "rotate(-15deg)" }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Schedule Container */}
            <div className="schedule-container">
               {program.days.map((day, dayIndex) => (
                 <div key={dayIndex} className="day-block mb-5">
                   
                   {/* Day Header (Top Banner Style) */}
                   <div className="day-header mb-4 position-relative ps-4">
                      
                      <div className="position-relative z-1 bg-white p-4 rounded-4 shadow-sm border border-light d-flex flex-column flex-md-row align-items-md-center gap-3 justify-content-between">
                         <div className="d-flex align-items-center gap-4">
                            <div className="bg-primary bg-opacity-10 text-primary rounded-4 d-flex flex-column align-items-center justify-content-center flex-shrink-0 p-3 border border-primary border-opacity-10" style={{minWidth: '80px'}}>
                               <span className="h3 fw-bold mb-0" style={{lineHeight: 1}}>{dayIndex + 1}</span>
                               <span className="small fw-bold text-uppercase" style={{fontSize: '0.7rem', letterSpacing: '1px'}}>GÜN</span>
                            </div>
                            <div>
                               <span className="d-block text-uppercase text-muted small fw-bold tracking-wide mb-1">GÜNÜN KONUSU</span>
                               <h3 className="h4 fw-bold text-dark mb-0">{day.title}</h3>
                            </div>
                         </div>
                         <div className="d-flex align-items-center gap-2 text-secondary bg-light px-4 py-2 rounded-pill border border-light">
                            <FaClock className="text-primary" /> 
                            <span className="fw-medium text-nowrap">{day.hours}</span>
                         </div>
                      </div>
                   </div>

                   {/* Sessions List with Local Timeline */}
                   <div className="sessions-list ps-3 ps-md-5 position-relative">
                      {/* Connector Line */}
                      <div className="position-absolute start-0 top-0 h-100 border-start border-2 border-primary border-opacity-10 d-none d-md-block" style={{ left: '2.5rem' }}></div>

                      <div className="d-flex flex-column gap-4">
                        {day.sessions.map((session, sIndex) => (
                           <div key={sIndex} className="position-relative ps-md-5">
                              {/* Timeline Dot */}
                              <div className="position-absolute top-50 start-0 translate-middle bg-white border border-4 border-primary rounded-circle d-none d-md-block shadow-sm" style={{ width: '16px', height: '16px', left: '2.5rem', zIndex: 1 }}></div>
                              
                              {/* Session Card */}
                              <div 
                                 className="card border-0 shadow-sm bg-white hover-elevate" 
                                 style={{ 
                                   borderRadius: "16px", 
                                   transition: "all 0.3s ease",
                                 }}
                               >
                                 <div className="card-body p-4">
                                   <div className="row g-4 align-items-center">
                                      <div className="col-lg-3 col-xl-2">
                                         <div className="d-inline-flex align-items-center justify-content-center gap-2 px-3 py-2 rounded-pill bg-light text-primary fw-bold small w-100 text-nowrap border border-light">
                                            <FaClock size={14} />
                                            {session.time}
                                         </div>
                                      </div>
                                      <div className="col-lg-9 col-xl-10">
                                         <h4 className="h6 fw-bold text-dark mb-3" style={{ fontSize: "1.1rem" }}>{session.title}</h4>
                                         
                                         <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                                            {session.topics.map((topic, t) => (
                                              <li key={t} className="d-flex align-items-start gap-2 text-secondary small">
                                                 <div className="mt-1 text-primary opacity-50 flex-shrink-0"><FaCheckCircle size={12} /></div>
                                                 <span>{topic}</span>
                                              </li>
                                            ))}
                                         </ul>

                                         {(session.practice || session.caseStudy) && (
                                            <div className="mt-4 d-flex gap-3 flex-wrap">
                                               {session.practice && (
                                                 <div className="px-3 py-2 rounded-3 bg-info bg-opacity-10 text-info-emphasis small fw-semibold d-flex align-items-center gap-2 border border-info border-opacity-25">
                                                    <FaChalkboardTeacher />
                                                    <span>Uygulama: {session.practice}</span>
                                                 </div>
                                               )}
                                               {session.caseStudy && (
                                                 <div className="px-3 py-2 rounded-3 bg-warning bg-opacity-10 text-warning-emphasis small fw-semibold d-flex align-items-center gap-2 border border-warning border-opacity-25">
                                                    <FaStar />
                                                    <span>Vaka Analizi: {session.caseStudy}</span>
                                                 </div>
                                               )}
                                            </div>
                                         )}
                                      </div>
                                   </div>
                                 </div>
                               </div>
                           </div>
                        ))}
                      </div>
                   </div>

                 </div>
               ))}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .animate-fade-in {
          animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .hover-elevate:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 24px -10px rgba(0,0,0,0.1) !important;
        }

        .backdrop-blur-sm {
          backdrop-filter: blur(4px);
        }
      `}</style>
    </div>
  );
};

export default EgitimlerSection;
