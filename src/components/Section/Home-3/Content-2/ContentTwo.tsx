const ContentSectionTwo = () => {
  return (
    <div className="section zubuz-section-padding2 dark-bg">
      <div className="container">
        <div className="row">
          <div className="col-lg-5 order-lg-2">
            <div className="zubuz-v3-thumb2">
              <img src="/assets/images/v3/thumb-v3-3.png" alt="" />
              <div className="zubuz-v3-card2">
                <img src="/assets/images/v3/card-v3-5.png" alt="" />
              </div>
            </div>
          </div>
          <div className="col-lg-7">
            <div className="zubuz-default-content m-right light">
              <h2>Veri Odaklı, Tam Entegre Denetim Yaklaşımı</h2>
              <p>FAS Audit, denetçilerin en çok zaman kaybettiği manuel veri toplama ve kontrol süreçlerini tamamen otomatikleştirir:</p>
              <div className="zubuz-extara-mt">
                <div className="zubuz-iconbox-wrap-left mw-100">
                  <div className="zubuz-iconbox-number">1</div>
                  <div className="zubuz-iconbox-data data-small light">
                    <span>XBRL standartlarına uygun XML veri alma:</span>
                    <p>
                    Finansal tabloları doğrudan XBRL formatında içeri aktarır, hesap kodlarını ve dipnot alanlarını otomatik işler.
                    </p>
                  </div>
                </div>
                <div className="zubuz-iconbox-wrap-left mw-100">
                  <div className="zubuz-iconbox-number">2</div>
                  <div className="zubuz-iconbox-data data-small light">
                    <span>UBL Fatura Okuma & Veri Tabanına Yazma:</span>
                    <p>
                    E-Fatura ve e-Arşiv faturalarını UBL formatında okuyarak tüm satır ve vergi detaylarını veri tabanına işler.
                    </p>
                  </div>
                </div>
                <div className="zubuz-iconbox-wrap-left mw-100">
                  <div className="zubuz-iconbox-number">3</div>
                  <div className="zubuz-iconbox-data data-small light">
                    <span>Yasal Defterlerin Sistem İçi Oluşturulması:</span>
                    <p style={{ marginBottom: '2rem' }}>
                    Yevmiye defteri, defteri kebir ve envanter kayıtları sistem içinde otomatik oluşturulur; denetim testlerine altyapı sağlar.
                    </p>
                  </div>
                </div>
              </div>
              <p>Bu sayede denetçi, veri toplama ve kontrol yerine <strong>analiz, değerlendirme ve profesyonel yargı</strong> gerektiren alanlara odaklanır.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentSectionTwo;
