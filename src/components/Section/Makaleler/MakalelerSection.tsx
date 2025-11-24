import { useState } from "react";
import { articles } from "../../../db/makaleler-data";
import { FaFilePdf, FaDownload, FaEye, FaTimes } from "react-icons/fa";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";

const MakalelerSection = () => {
  const [activeCategory, setActiveCategory] = useState("Tümü");
  const [previewPdf, setPreviewPdf] = useState<string | null>(null);

  const categories = ["Tümü", ...new Set(articles.map((a) => a.category))];

  const filteredArticles =
    activeCategory === "Tümü"
      ? articles
      : articles.filter((a) => a.category === activeCategory);

  return (
    <div className="section zubuz-section-padding2 bg-light">
      <div className="container">
        {/* Filter Tabs */}
        <div className="row mb-5">
          <div className="col-12 text-center">
            <div className="d-inline-flex flex-wrap justify-content-center gap-2 p-2 bg-white shadow-sm" style={{ borderRadius: "50px" }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`btn btn-sm px-4 py-2 fw-bold border-0 ${
                    activeCategory === cat
                      ? "text-white shadow"
                      : "text-secondary bg-transparent"
                  }`}
                  style={{
                    borderRadius: "30px",
                    transition: "all 0.3s ease",
                    backgroundColor: activeCategory === cat ? "#1E6C93" : "transparent", // Bootstrap primary color default
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Masonry Grid */}
        <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 2, 992: 3 }}>
          <Masonry gutter="30px">
            {filteredArticles.map((article) => (
              <div
                key={article.id}
                className="card border-0 shadow-hover overflow-hidden h-100 bg-white"
                style={{ borderRadius: "24px", transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)" }}
              >
                <div className="card-body p-4 d-flex flex-column">
                  <div className="mb-4 d-flex align-items-center justify-content-between">
                    <div
                      className="icon-box p-3 rounded-circle d-flex align-items-center justify-content-center"
                      style={{
                        width: "50px",
                        height: "50px",
                        background: "rgba(30, 108, 147, 0.1)",
                        color: "#1E6C93",
                      }}
                    >
                      <FaFilePdf size={24} />
                    </div>
                    <span className="badge bg-light text-dark border rounded-pill px-3 py-2">
                      {article.category}
                    </span>
                  </div>

                  <h3 className="card-title h5 fw-bold mb-3 text-dark" style={{ minHeight: "3rem" }}>
                    {article.title}
                  </h3>
                  <p className="card-text text-muted mb-4" style={{ lineHeight: "1.7", fontSize: "0.95rem" }}>
                    {article.shortDescription}
                  </p>

                  <div className="mt-auto d-flex gap-2 pt-4 border-top border-light">
                    <button
                      onClick={() => setPreviewPdf(article.pdfPath)}
                      className="btn btn-light flex-grow-1 rounded-pill d-flex align-items-center justify-content-center gap-2 py-2 fw-medium"
                      style={{ transition: "background 0.2s", color: "#1E6C93" }}
                    >
                      <FaEye /> İncele
                    </button>
                    <a
                      href={article.pdfPath}
                      download
                      className="btn btn-primary flex-grow-1 rounded-pill d-flex align-items-center justify-content-center gap-2 py-2 fw-medium shadow-sm"
                      style={{ background: "#1E6C93", borderColor: "#1E6C93" }}
                    >
                      <FaDownload /> İndir
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </Masonry>
        </ResponsiveMasonry>

        {/* PDF Modal Overlay */}
        {previewPdf && (
          <div
            className="fixed-top w-100 h-100 d-flex align-items-center justify-content-center"
            style={{ backgroundColor: "rgba(0,0,0,0.85)", zIndex: 9999, backdropFilter: "blur(5px)" }}
            onClick={() => setPreviewPdf(null)}
          >
            <div
              className="bg-white rounded-4 overflow-hidden position-relative shadow-lg animate__animated animate__zoomIn"
              style={{ width: "90%", height: "90%", maxWidth: "1200px" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="d-flex justify-content-between align-items-center px-4 py-3 border-bottom bg-light">
                <h5 className="m-0 fw-bold text-secondary">Döküman Önizleme</h5>
                <button
                  onClick={() => setPreviewPdf(null)}
                  className="btn btn-light rounded-circle p-2 d-flex align-items-center justify-content-center"
                  style={{ width: "36px", height: "36px" }}
                >
                  <FaTimes />
                </button>
              </div>
              <iframe src={previewPdf} className="w-100 h-100 border-0" title="PDF Preview" style={{ height: "calc(100% - 60px)" }}></iframe>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .shadow-hover:hover {
            transform: translateY(-10px);
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15) !important;
        }
      `}</style>
    </div>
  );
};

export default MakalelerSection;

