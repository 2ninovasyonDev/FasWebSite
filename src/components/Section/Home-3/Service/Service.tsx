
import { Link } from "react-router-dom";
import SerciveCard from "../../../Ui/Cards/Sercive";
import service_data from "../../../../db/service-data";
const ServiceSection = () => {


  return (
    <div className="section zubuz-section-padding3">
      <div className="container">
        <div className="zubuz-section-title zubuz-two-column-title">
          <div className="row">
            <div className="col-lg-7">
              <h2>Neden FAS Audit?</h2>
            </div>
            <div className="col-lg-5 d-flex align-items-center">
              <div className="zubuz-title-btn">
                <Link className="zubuz-default-btn pill" to="/hakkimizda">
                  <span>Hakkımızda</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="row gy-4">
          {service_data.slice(0, 6)?.map((service, index) => (
            <SerciveCard
              key={index}
              title={service?.title}
              icon={service?.icon}
              description={service?.description}
              link={service?.link}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceSection;
