const ContentSection = () => {
  return (
    <div className="section zubuz-section-padding5">
      <div className="container">
        <div className="row">
          <div className="col-lg-5">
            <div className="zubuz-v3-thumb">
              <img src="/assets/images/v3/thumb-v3-2.png" alt="" />
              <div className="zubuz-v3-card">
                <img src="/assets/images/v3/card-v3-4.png" alt="" />
              </div>
            </div>
          </div>
          <div className="col-lg-7">
            <div className="zubuz-default-content m-left">
              <h2>
                Piyasa şartlarına
                <br />
                hızlı uyum
              </h2>
              <p>
              İşletmelerin değişen mevzuat ve finansal gerekliliklere zamanında uyum sağlaması, sürdürülebilirlik için kritik öneme sahip. FAS olarak sunduğumuz çözümler; süreçlerinizi hızlandırarak riskleri azaltmayı ve karar alma gücünü artırmayı hedefler.
              </p>
              <div className="zubuz-extara-mt">
                <div className="zubuz-iconbox-wrap-left mw-100">
                  <div className="zubuz-iconbox-icon none-bg">
                    <img src="/assets/images/v3/icon11.png" alt="" />
                  </div>
                  <div className="zubuz-iconbox-data data-small">
                    <span>Hızlı denetim hazırlığı:</span>
                    <p>
                    Finansal verilerinizi standartlara uygun şekilde düzenleyerek denetim sürecine kolay geçiş sağlar.
                    </p>
                  </div>
                </div>
                <div className="zubuz-iconbox-wrap-left mw-100">
                  <div className="zubuz-iconbox-icon none-bg">
                    <img src="/assets/images/v3/icon10.png" alt="" />
                  </div>
                  <div className="zubuz-iconbox-data data-small">
                    <span>Mevzuata çabuk uyum:</span>
                    <p>
                    Yeni düzenlemelere hızlı adaptasyon sağlayarak operasyonel aksaklık riskini azaltır.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentSection;
