import { useState, useRef, useEffect } from "react";
import { Modal, Button, Form, Spinner, Alert } from "react-bootstrap";

const PricingSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedModules, setSelectedModules] = useState<string[]>([]);
  const [companyCount, setCompanyCount] = useState<number>(1);
  const [showModal, setShowModal] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: ""
  });

  // Loading & Status State
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Drag Scroll State
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [visibleIndices, setVisibleIndices] = useState<number[]>([]);

  // Check visibility on scroll/resize
  const checkVisibility = () => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const { scrollLeft, clientWidth } = container;
    const itemWidth = 320;
    const gap = 30;
    const totalItemWidth = itemWidth + gap;
    const paddingLeft = 5;

    const newVisibleIndices: number[] = [];

    pricingModules.forEach((_, index) => {
      const itemStart = paddingLeft + index * totalItemWidth;
      const itemEnd = itemStart + itemWidth;

      const viewStart = scrollLeft;
      const viewEnd = scrollLeft + clientWidth;

      // Check intersection
      if (itemEnd > viewStart && itemStart < viewEnd) {
        const visibleStart = Math.max(itemStart, viewStart);
        const visibleEnd = Math.min(itemEnd, viewEnd);
        const visibleWidth = visibleEnd - visibleStart;

        // Consider visible if more than 40% is shown
        if (visibleWidth > itemWidth * 0.4) {
          newVisibleIndices.push(index);
        }
      }
    });

    setVisibleIndices(newVisibleIndices);
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkVisibility);
      // Initial check
      checkVisibility();
      window.addEventListener('resize', checkVisibility);
    }
    return () => {
      if (container) container.removeEventListener('scroll', checkVisibility);
      window.removeEventListener('resize', checkVisibility);
    };
  }, []);

  const pricingModules = [
    {
      title: "BOBİ",
      description: "Büyük ve Orta Boy İşletmeler için Finansal Raporlama Standardı.",
      features: ["BOBİ FRS Raporlama", "Dipnot Hazırlama", "Nakit Akış Tabloları", "Finansal Analizler"]
    },
    {
      title: "TFRS",
      description: "Uluslararası standartlarda tam set finansal raporlama çözümleri.",
      features: ["TFRS/TMS Uyumu", "Konsolidasyon", "Değerleme Farkları", "Detaylı Dipnotlar"]
    },
    {
      title: "KÜMİ",
      description: "Küçük ve Mikro İşletmeler için sadeleştirilmiş muhasebe.",
      features: ["Basitleştirilmiş Raporlar", "Vergi Uyumu", "Yasal Defter Entegrasyonu", "Hızlı Kapanış"]
    },
    {
      title: "Çalışma K.",
      description: "Denetim süreçlerinizi standardize eden çalışma kağıtları.",
      features: ["Denetim Kanıtları", "Risk Matrisleri", "Süreç Dokümantasyonu", "Arşivleme Sistemi"]
    },
    {
      title: "Hesaplama",
      description: "Personel ve yasal yükümlülükler için hassas hesaplamalar.",
      features: ["Kıdem & İhbar Tazminatı", "İzin Ücretleri", "Yasal Faiz Hesapları", "Maliyet Analizleri"]
    },
    {
      title: "BDDK Analizi",
      description: "Bankacılık standartlarına uygun detaylı finansal analizler.",
      features: ["Rasyo Analizleri", "Kredi Risk Raporları", "Sermaye Yeterliliği", "Trend Analizleri"]
    },
    {
      title: "Konsolide",
      description: "Çoklu şirket yapıları için bütünleşik finansal görünüm.",
      features: ["Grup Şirket Eliminasyonları", "Azınlık Payları", "Kur Farkı Düzeltmeleri", "Konsolide Tablolar"]
    },
    {
      title: "Enflasyon",
      description: "TMS 29 standardına uygun enflasyon muhasebesi işlemleri.",
      features: ["Enflasyon Düzeltmesi", "Satın Alma Gücü Hesapları", "Endeksleme", "Parasal Pozisyon Analizi"]
    }
  ];

  const toggleModule = (title: string) => {
    if (selectedModules.includes(title)) {
      setSelectedModules(selectedModules.filter(m => m !== title));
    } else {
      setSelectedModules([...selectedModules, title]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGetOfferClick = () => {
    if (selectedModules.length === 0) {
      alert("Lütfen en az bir modül seçiniz.");
      return;
    }
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userInfo: formData,
          selection: {
            modules: selectedModules,
            companyCount: companyCount
          }
        }),
      });

      if (!response.ok) {
        throw new Error('Ağ hatası oluştu.');
      }

      setSubmitStatus('success');
      setTimeout(() => {
        setShowModal(false);
        setSubmitStatus('idle');
        setSelectedModules([]);
        setFormData({ fullName: "", phone: "", email: "" });
      }, 3000);

    } catch (error) {
      console.error("Hata:", error);
      setSubmitStatus('error');
    } finally {
      setIsLoading(false);
    }
  };

  // Drag Scroll Handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (scrollContainerRef.current) {
      setIsDragging(true);
      setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
      setScrollLeft(scrollContainerRef.current.scrollLeft);
    }
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5; // Adjust scroll speed
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div className="section zubuz-section-padding3">
      <div className="container">

        {/* Custom Scrollbar Styles - Hidden but functional */}
        <style>
          {`
            .pricing-scroll-container {
              -ms-overflow-style: none;  /* IE and Edge */
              scrollbar-width: none;  /* Firefox */
            }
            .pricing-scroll-container::-webkit-scrollbar {
              display: none;
            }
          `}
        </style>

        <div
          className="pricing-scroll-container"
          ref={scrollContainerRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          style={{
            display: 'flex',
            overflowX: 'auto',
            gap: '30px',
            paddingBottom: '30px',
            scrollSnapType: isDragging ? 'none' : 'x mandatory',
            WebkitOverflowScrolling: 'touch',
            padding: '10px 5px 30px 5px',
            cursor: isDragging ? 'grabbing' : 'grab',
            userSelect: 'none'
          }}
        >
          {pricingModules.map((module, index) => {
            const isSelected = selectedModules.includes(module.title);
            return (
              <div
                key={index}
                style={{
                  flex: '0 0 320px',
                  scrollSnapAlign: 'start'
                }}
              >
                <div
                  className={`zubuz-pricing-wrap ${hoveredIndex === index || isSelected ? "active" : ""}`}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  style={{
                    height: '100%',
                    transition: 'all 0.3s ease',
                    cursor: 'default',
                    display: 'flex',
                    flexDirection: 'column',
                    border: isSelected ? '2px solid #0055FF' : ''
                  }}
                >
                  <div className="zubuz-pricing-header">
                    <h5>{module.title}</h5>
                  </div>

                  <div className="zubuz-pricing-description">
                    <p>{module.description}</p>
                  </div>
                  <div className="zubuz-pricing-body">
                    <p style={{ fontWeight: 'bold', marginBottom: '15px' }}>{module.title} Modülüne Dahil Olanlar:</p>
                    <ul>
                      {module.features.map((feature, fIndex) => (
                        <li key={fIndex}>
                          <img src="/assets/images/v3/check.png" alt="" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* Buton değişti: Link yerine div/button */}
                  <div
                    className={`zubuz-pricing-btn ${hoveredIndex === index || isSelected ? "active" : ""}`}
                    style={{ marginTop: 'auto', cursor: 'pointer' }}
                    onClick={() => toggleModule(module.title)}
                  >
                    {isSelected ? '✓ Seçildi' : 'Seç'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination Dots */}
        <div className="d-flex justify-content-center mt-4 gap-2">
          {pricingModules.map((_, index) => (
            <div
              key={index}
              onClick={() => {
                if (scrollContainerRef.current) {
                  const itemWidth = 320;
                  const gap = 30;
                  const totalItemWidth = itemWidth + gap;
                  scrollContainerRef.current.scrollTo({
                    left: index * totalItemWidth,
                    behavior: 'smooth'
                  });
                }
              }}
              style={{
                width: visibleIndices.includes(index) ? '12px' : '10px',
                height: visibleIndices.includes(index) ? '12px' : '10px',
                borderRadius: '50%',
                backgroundColor: visibleIndices.includes(index) ? '#106C9D' : '#e0e0e0',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                opacity: visibleIndices.includes(index) ? 1 : 0.6
              }}
            />
          ))}
        </div>

        {/* Teklif Alma Alanı - Modernize Edilmiş Tasarım */}
        <div className="row justify-content-center mt-5">
          <div className="col-lg-10">
            <div style={{
              background: 'linear-gradient(145deg, #ffffff, #f0f4f8)',
              padding: '40px',
              borderRadius: '24px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
              border: '1px solid rgba(255,255,255,0.8)'
            }}>
              <div className="row align-items-center">
                <div className="col-lg-5 mb-4 mb-lg-0">
                  <h3 style={{ fontWeight: 'bold', color: '#111', marginBottom: '10px' }}>Özel Teklif Alın</h3>
                  <p style={{ fontSize: '16px', color: '#555', marginBottom: '0' }}>
                    Seçtiğiniz <span style={{ color: '#0055FF', fontWeight: 'bold' }}>{selectedModules.length} modül</span> ve işletmeniz için en uygun fiyatlandırmayı sunalım.
                  </p>
                </div>

                <div className="col-lg-7">
                  <div className="row g-3 align-items-end">
                    <div className="col-md-6">
                      <label className="form-label" style={{ fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                        Şirket Sayısı
                      </label>
                      <div className="input-group">
                        <input
                          type="number"
                          min="1"
                          className="form-control form-control-lg"
                          style={{
                            border: '2px solid #e0e0e0',
                            borderRadius: '12px',
                            padding: '12px 20px',
                            fontWeight: '500',
                            fontSize: '18px'
                          }}
                          value={companyCount}
                          onChange={(e) => setCompanyCount(Number.parseInt(e.target.value) || 1)}
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <button
                        className="zubuz-default-btn"
                        onClick={handleGetOfferClick}
                        style={{
                          width: '100%',
                          borderRadius: '12px',
                          padding: '14px 20px',
                          fontSize: '16px',
                          background: '#111',
                          color: '#fff',
                          border: 'none',
                          boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                      >
                        <span>Hemen Teklif İste</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* İletişim Modalı */}
      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        centered
        contentClassName="border-0 rounded-4 shadow-lg"
      >
        <Modal.Header closeButton className="border-0 pb-0 pt-4 px-4">
          <Modal.Title style={{ fontWeight: 'bold', fontSize: '1.5rem' }}>İletişim Bilgileri</Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-4">
          {(() => {
            if (submitStatus === 'success') {
              return (
                <Alert variant="success" className="rounded-3">
                  <h5 className="alert-heading mb-2">Harika!</h5>
                  Talebiniz başarıyla alındı. En kısa sürede sizinle iletişime geçeceğiz.
                </Alert>
              );
            }
            if (submitStatus === 'error') {
              return (
                <Alert variant="danger" className="rounded-3">
                  Bir hata oluştu. Lütfen daha sonra tekrar deneyin.
                </Alert>
              );
            }
            return (
              <p className="text-muted mb-4">Size özel teklifimizi hazırlayabilmemiz için lütfen aşağıdaki bilgileri eksiksiz doldurunuz.</p>
            );
          })()}

          {submitStatus !== 'success' && (
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label style={{ fontWeight: '500', fontSize: '0.95rem' }}>Ad Soyad</Form.Label>
                <Form.Control
                  type="text"
                  name="fullName"
                  required
                  placeholder="Adınız Soyadınız"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="py-3 px-3 rounded-3 border-light-subtle bg-light"
                  style={{ fontSize: '1rem' }}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label style={{ fontWeight: '500', fontSize: '0.95rem' }}>Telefon Numarası</Form.Label>
                <Form.Control
                  type="tel"
                  name="phone"
                  required
                  placeholder="0555 555 55 55"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="py-3 px-3 rounded-3 border-light-subtle bg-light"
                  style={{ fontSize: '1rem' }}
                />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label style={{ fontWeight: '500', fontSize: '0.95rem' }}>E-posta Adresi</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  required
                  placeholder="ornek@sirket.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="py-3 px-3 rounded-3 border-light-subtle bg-light"
                  style={{ fontSize: '1rem' }}
                />
              </Form.Group>

              <div className="d-grid gap-2 mt-4">
                <Button
                  type="submit"
                  size="lg"
                  disabled={isLoading}
                  className="rounded-3 py-3 border-0"
                  style={{
                    background: '#111',
                    color: '#fff',
                    fontWeight: '600',
                    fontSize: '1.1rem',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#333'}
                  onMouseLeave={(e) => e.currentTarget.style.background = '#111'}
                >
                  {isLoading ? <Spinner animation="border" size="sm" /> : 'Teklifi Gönder'}
                </Button>
              </div>
            </Form>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default PricingSection;
