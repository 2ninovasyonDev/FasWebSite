
import {
  FaLinkedin,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaClock,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  const iconStyle = {
    color: "#0056b3",
    marginRight: "10px",
    fontSize: "1.1em",
    minWidth: "20px",
  };

  const textStyle = {
    color: "#555555",
    fontSize: "15px",
    lineHeight: "1.8",
    display: "flex",
    alignItems: "flex-start",
  };

  const titleStyle = {
    color: "#1a1a1a",
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "10px",
    position: "relative" as const,
  };

  return (
    <footer className="zubuz-footer-section white-bg" style={{ paddingTop: "10px" }}>
      <div className="container">

        <div className="zubuz-footer-top" style={{ marginTop: "5px" }}>
          <div className="row">
            {/* Logo & About */}
            <div className="col-xl-4 col-lg-5 col-md-12 mb-2 mb-lg-0">
              <div className="zubuz-footer-textarea">
                <Link to="/">
                  <img
                    src="/assets/images/logo/beyaz_logo.png"
                    alt="FAS Audit Logo"
                    style={{ marginBottom: "5px", maxWidth: "140px" }}
                  />
                </Link>
                <p style={{ color: "#555", fontSize: "14px", lineHeight: "1.4", marginBottom: "5px" }}>
                  FAS Audit, denetim süreçlerinizi dijitalleştirerek verimliliğinizi artıran
                  ve mevzuat uyumluluğunu garanti altına alan güvenilir çözüm ortağınızdır.
                </p>
                <div className="zubuz-social-icon social-box">
                  <ul style={{ padding: 0 }}>
                    <li>
                      <a
                        href="https://www.linkedin.com/in/fas-financial-audit-software-bağımsız-denetim-programı-77580b1ab"
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: "30px",
                          height: "30px",
                          background: "#f5f5f5",
                          borderRadius: "50%",
                          color: "#0077b5",
                          transition: "all 0.3s ease"
                        }}
                      >
                        <FaLinkedin size={14} />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Spacer */}
            <div className="col-xl-1 d-none d-xl-block"></div>

            {/* Contact Info */}
            <div className="col-xl-3 col-lg-3 col-md-6 mb-2 mb-md-0">
              <div className="zubuz-footer-menu extar-margin">
                <div className="zubuz-footer-title">
                  <p style={titleStyle}>Bize Ulaşın</p>
                </div>
                <ul style={{ padding: 0 }}>
                  <li style={{ marginBottom: "5px" }}>
                    <div style={textStyle}>
                      <span style={{ ...iconStyle, marginTop: "3px" }}><FaMapMarkerAlt /></span>
                      <span style={{ fontSize: "13px" }}>
                        Anadolu Üniversitesi, Yunus Emre Kampüsü Teknopark Binası Kat:2 No: 206 Tepebaşı/Eskişehir
                      </span>
                    </div>
                  </li>
                  <li style={{ marginBottom: "4px" }}>
                    <a href="mailto:bilgi@2Ninovasyon.com" style={textStyle}>
                      <span style={iconStyle}><FaEnvelope /></span>
                      <span style={{ fontSize: "13px" }}>bilgi@2Ninovasyon.com</span>
                    </a>
                  </li>
                  <li style={{ marginBottom: "4px" }}>
                    <a href="tel:+902223359037" style={textStyle}>
                      <span style={iconStyle}><FaPhoneAlt /></span>
                      <span style={{ fontSize: "13px" }}>+90 222 335 90 37</span>
                    </a>
                  </li>
                  <li>
                    <a href="tel:+902223350580" style={textStyle}>
                      <span style={iconStyle}><FaPhoneAlt /></span>
                      <span style={{ fontSize: "13px" }}>+90 222 335 05 80</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Working Hours */}
            <div className="col-xl-4 col-lg-4 col-md-6">
              <div className="zubuz-footer-menu extar-margin">
                <div className="zubuz-footer-title">
                  <p style={titleStyle}>Çalışma Saatleri</p>
                </div>
                <ul style={{ padding: 0 }}>
                  <li style={{ marginBottom: "5px" }}>
                    <div style={textStyle}>
                      <span style={iconStyle}><FaClock /></span>
                      <div>
                        <strong style={{ display: "block", color: "#333", fontWeight: "500", fontSize: "13px" }}>Hafta İçi</strong>
                        <span style={{ fontSize: "13px" }}>Pazartesi - Cuma: 9:00 - 18:00</span>
                      </div>
                    </div>
                  </li>
                  <li>
                    <div style={textStyle}>
                      <span style={{ ...iconStyle, color: "#999" }}><FaClock /></span>
                      <div>
                        <strong style={{ display: "block", color: "#999", fontWeight: "500", fontSize: "13px" }}>Hafta Sonu</strong>
                        <span style={{ fontSize: "13px" }}>Cumartesi - Pazar: Kapalı</span>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="zubuz-footer-bottom center" style={{ borderTop: "1px solid #eee", marginTop: "0px", paddingTop: "5px", paddingBottom: "5px" }}>
          <div className="zubuz-copywright">
            <p style={{ color: "#666", fontSize: "14px" }}>
              &copy; {new Date().getFullYear()} FAS Audit. Tüm hakları saklıdır. &nbsp;|&nbsp;
              <Link to="/gizlilik-politikasi" style={{ color: "#666", textDecoration: "none" }}> Gizlilik Politikası</Link> &nbsp;|&nbsp;
              <Link to="/iptal-iade-kosullari" style={{ color: "#666", textDecoration: "none" }}> İptal - İade Koşulları</Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
