import { Link } from 'react-router-dom';
import {
  AwardIcon,
  BoltIcon,
  CartIcon,
  EditIcon,
  HeadsetIcon,
  LayersIcon,
  TruckIcon,
} from '../../components/common/Icons.jsx';
import PageBanner from '../../components/common/PageBanner.jsx';
import ServiceIcon from '../../components/common/ServiceIcon.jsx';
import ServicePicture from '../../components/common/ServicePicture.jsx';
import WhatsAppButton from '../../components/common/WhatsAppButton.jsx';
import { servicePath, services } from '../../data/services.js';

export default function Services() {
  return (
    <>
      <PageBanner
        title={<>Our <em>Services</em></>}
        subtitle={<>Complete Printing &amp; Advertising Solutions<br />Under One Roof</>}
        image="services-banner"
      />
      <div className="w">
        <div className="sv">
          {services.map((service) => (
            <Link className="sc" to={servicePath(service)} key={service.key}>
              <ServicePicture service={service} />
              <div className="tx">
                <div className="hd"><ServiceIcon service={service} /><h3>{service.title}</h3></div>
                <p>{service.text}</p>
                <span className="lm" style={{ color: service.color }}>View {service.items.length} Services →</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="feat">
          <div><AwardIcon /><span>Premium<br />Print Quality</span></div>
          <div><BoltIcon /><span>Quick<br />Turnaround</span></div>
          <div><EditIcon /><span>Custom<br />Design Support</span></div>
          <div><LayersIcon /><span>Wide Material<br />Options</span></div>
          <div><TruckIcon /><span>Delivery<br />On Time</span></div>
        </div>
        <div className="cta">
          <HeadsetIcon className="big" />
          <h3><em>Need a Custom Print?</em><br />Get a Free Quote Now!</h3>
          <p>Tell us your requirement and<br />we'll take care of the rest!</p>
          <Link className="btn y" to="/quote"><CartIcon />Get Quote</Link>
          <WhatsAppButton className="line" />
        </div>
      </div>
    </>
  );
}
