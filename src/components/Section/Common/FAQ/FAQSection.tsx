 
import Accordion from "react-bootstrap/Accordion";

const FAQSection = () => {
  return (
    <div className="section zubuz-section-padding2">
      <div className="container">
        <div className="zubuz-section-title center">
          <h2 style={{ whiteSpace: 'nowrap' }}>Sıkça Sorulan Sorular</h2>
        </div>
        <div className="zubuz-accordion-wrap zubuz-accordion-wrap2">
          <Accordion defaultActiveKey="0" flush>
            <Accordion.Item eventKey="0">
              <Accordion.Header>
                FAS Denetim hangi alanlarda hizmet vermektedir?
              </Accordion.Header>
              <Accordion.Body>
                FAS Denetim olarak Bağımsız Denetim, Vergi Danışmanlığı, Kurumsal Finansman, Yönetim Danışmanlığı ve Risk Yönetimi alanlarında kapsamlı hizmetler sunuyoruz. İşletmenizin ihtiyaçlarına özel çözümler geliştirerek sürdürülebilir büyümenize katkı sağlıyoruz.
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="1">
              <Accordion.Header>
                Bağımsız denetim yaptırmanın avantajları nelerdir?
              </Accordion.Header>
              <Accordion.Body>
                Bağımsız denetim, finansal tablolarınızın uluslararası standartlara uygunluğunu ve güvenilirliğini belgeler. Bu sayede yatırımcılar, kredi kuruluşları ve diğer paydaşlar nezdinde şeffaflık ve itibar kazanırsınız. Ayrıca iç kontrol sistemlerinizdeki riskleri tespit etmenize yardımcı olur.
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="2">
              <Accordion.Header>
                Vergi danışmanlığı süreciniz nasıl işliyor?
              </Accordion.Header>
              <Accordion.Body>
                Uzman ekibimizle güncel vergi mevzuatını yakından takip ediyoruz. İşletmeniz için en uygun vergi planlamasını yaparak riskleri minimize ediyor, yasal yükümlülüklerinizi eksiksiz yerine getirmenizi sağlıyor ve mevcut teşviklerden maksimum düzeyde yararlanmanıza destek oluyoruz.
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="3">
              <Accordion.Header>
                Hangi sektörlerde deneyimlisiniz?
              </Accordion.Header>
              <Accordion.Body>
                Üretim, enerji, inşaat, turizm, perakende, sağlık ve teknoloji başta olmak üzere geniş bir yelpazedeki sektörlerde deneyime sahibiz. Her sektörün kendine özgü dinamiklerine hakim uzman kadromuzla, sektörel ihtiyaçlarınıza yönelik özelleştirilmiş hizmetler sunuyoruz.
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="4">
              <Accordion.Header>
                Hizmet teklifi almak için ne yapmalıyım?
              </Accordion.Header>
              <Accordion.Body>
                Hizmetlerimiz hakkında detaylı bilgi ve teklif almak için iletişim sayfamızdaki formu doldurabilir, e-posta gönderebilir veya bizi doğrudan arayabilirsiniz. Ekibimiz ihtiyaçlarınızı analiz ederek size en uygun çözümü sunmak üzere en kısa sürede sizinle iletişime geçecektir.
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default FAQSection;
