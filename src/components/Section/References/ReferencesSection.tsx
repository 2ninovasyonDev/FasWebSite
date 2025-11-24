import { useEffect } from "react";
import { references } from "../../../db/references-data";
// @ts-ignore
import WOW from "wow.js";

const ReferencesSection = () => {
  useEffect(() => {
    const wow = new WOW({
      boxClass: "wow",
      animateClass: "animated",
      offset: 0,
      mobile: true,
      live: true,
    });
    wow.init();
  }, []);

  const sortedReferences = [...references].sort((a, b) => a.OrderNumber - b.OrderNumber);

  return (
    <div className="section-padding" style={{ background: "#fcfcfc", paddingTop: "80px", paddingBottom: "80px" }}>
      <div className="container">
        
        {/* Header Section */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-10 col-xl-8 text-center">
            <div className="wow fadeInUp" data-wow-delay="0.1s">
              
              <div className="d-inline-block mb-3">
                <span 
                  className="px-3 py-1 rounded-pill text-uppercase fw-bold"
                  style={{ 
                    fontSize: "11px", 
                    letterSpacing: "1.5px",
                    backgroundColor: "#eef2ff",
                    color: "#1E6C93",
                    border: "1px solid #e0e7ff"
                  }}
                >
                  Güvenilir İş Ortaklarımız
                </span>
              </div>

              <h2 
                className="display-5 fw-bold mb-4" 
                style={{ 
                  color: "#111827", 
                  letterSpacing: "-1px",
                  lineHeight: "1.1"
                }}
              >
                Sektörün Liderleri <br className="d-none d-md-block" />
                <span className="position-relative d-inline-block">
                  <span className="position-relative z-1" style={{ color: "#1E6C93" }}>FAS Audit</span>
                  <span 
                    className="position-absolute bottom-0 start-0 w-100" 
                    style={{ 
                      height: "12px", 
                      background: "rgba(30, 108, 147, 0.1)", 
                      zIndex: "-1",
                      transform: "rotate(-2deg) scale(1.1)"
                    }}
                  ></span>
                </span> ile Çalışıyor
              </h2>

              <p 
                className="lead mx-auto text-secondary" 
                style={{ 
                  maxWidth: "650px", 
                  fontSize: "18px",
                  fontWeight: "400"
                }}
              >
                Türkiye'nin en prestijli kurumlarına sunduğumuz bağımsız denetim ve danışmanlık hizmetleriyle değer yaratıyoruz.
              </p>
              
            </div>
          </div>
        </div>
        
        {/* References Grid - NO BORDERS, PURE ELEVATION */}
        <div className="row g-4 mt-2">
          {sortedReferences.map((ref, index) => {
            const delay = 0.1 + (index % 6) * 0.05;
            
            return (
              <div 
                key={ref.Id} 
                className="col-6 col-md-4 col-lg-3 col-xl-2 wow fadeInUp" 
                data-wow-delay={`${delay}s`}
              >
                <div 
                  className="reference-card h-100 d-flex align-items-center justify-content-center bg-white position-relative overflow-hidden"
                  style={{
                    transition: "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
                    borderRadius: "20px",
                    minHeight: "130px",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.02)", // Default subtle shadow
                    cursor: "pointer",
                    transform: "translateZ(0)" // Hardware acceleration
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-10px) scale(1.02)";
                    e.currentTarget.style.boxShadow = "0 20px 40px rgba(30, 108, 147, 0.12)"; // Blue tint shadow on hover
                    e.currentTarget.style.zIndex = "10";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0) scale(1)";
                    e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.02)";
                    e.currentTarget.style.zIndex = "1";
                  }}
                >
                  {/* Hover Background Gradient Effect */}
                  <div 
                    className="hover-bg position-absolute top-0 start-0 w-100 h-100"
                    style={{
                      background: "radial-gradient(circle at center, rgba(255,255,255,0) 0%, rgba(37,99,235,0.02) 100%)",
                      opacity: "0",
                      transition: "opacity 0.4s ease"
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.opacity = "1"}
                    onMouseLeave={(e) => e.currentTarget.style.opacity = "0"}
                  ></div>

                  <img
                    src={ref.PicUrl}
                    alt={ref.Name}
                    className="img-fluid position-relative z-2"
                    style={{
                      maxHeight: "55px",
                      maxWidth: "85%",
                      objectFit: "contain",
                      filter: "grayscale(100%) opacity(0.6)",
                      transition: "all 0.4s ease",
                      mixBlendMode: "multiply" // Better blending with white bg
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.filter = "grayscale(0%) opacity(1)";
                      e.currentTarget.style.transform = "scale(1.1)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.filter = "grayscale(100%) opacity(0.6)";
                      e.currentTarget.style.transform = "scale(1)";
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Stats/Trust Section */}
        <div className="row mt-5 justify-content-center">
            <div className="col-auto">
              <div 
                className="d-flex align-items-center gap-3 px-4 py-2 rounded-pill bg-white shadow-sm"
                style={{ border: "1px solid rgba(0,0,0,0.03)" }}
              >
                <div className="d-flex">
                  {[1,2,3,4,5].map(i => (
                    <i key={i} className="bi bi-star-fill text-warning small me-1">★</i>
                  ))}
                </div>
                <span className="small fw-bold text-secondary">Yüzlerce Mutlu Müşteri</span>
              </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default ReferencesSection;
