const CallUsSection = () => {
  return (
    <div className="section dark-bg zubuz-section-padding6 dark-bg">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-6">
            <a href="tel:+902223359037">
              <div className="zubuz-iconbox-wrap-left text-center-lg rt-mb-24">
                <div className="zubuz-iconbox-icon">
                  <img src="/assets/images/icon/call2.svg" alt="Telefon" />
                </div>
                <div className="zubuz-iconbox-data light">
                  <h3>Bizi Arayın</h3>
                  <p>
                    +90 222 335 90 37
                    <br />
                    +90 222 335 05 80
                  </p>
                </div>
              </div>
            </a>
          </div>
          <div className="col-lg-4 col-md-6">
            <a href="mailto:bilgi@2Ninovasyon.com">
              <div className="zubuz-iconbox-wrap-left text-center-lg rt-mb-24">
                <div className="zubuz-iconbox-icon">
                  <img src="/assets/images/icon/email3.svg" alt="Email" />
                </div>
                <div className="zubuz-iconbox-data light">
                  <h3>Bize E-posta Gönderin</h3>
                  <p>
                    bilgi@2Ninovasyon.com
                    <br />
                    &nbsp;
                  </p>
                </div>
              </div>
            </a>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="zubuz-iconbox-wrap-left text-center-lg rt-mb-24">
              <div className="zubuz-iconbox-icon">
                <img src="/assets/images/icon/map2.svg" alt="Adres" />
              </div>
              <div className="zubuz-iconbox-data light">
                <h3>Ofis Adresimiz</h3>
                <p>
                  Anadolu Üniversitesi, Yunus Emre Kampüsü Teknopark Binası Kat:2 No: 206 Tepebaşı/Eskişehir
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CallUsSection;
