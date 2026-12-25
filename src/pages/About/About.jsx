import { Link } from 'react-router-dom';
import {
  BoltIcon,
  MailIcon,
  PeopleIcon,
  PhoneIcon,
  PinIcon,
  SendIcon,
  ShieldIcon,
} from '../../components/common/Icons.jsx';
import PageBanner from '../../components/common/PageBanner.jsx';
import Photo from '../../components/common/Photo.jsx';
import {
  EMAIL_INFO,
  EMAIL_ORDERS,
  PHONE_PRIMARY,
  PHONE_SECONDARY,
} from '../../data/siteData.js';

const work = [
  ['wwd-digital', 'Digital Printing', <>High-Resolution<br />&amp; Vibrant Prints</>, '#f1e8fb'],
  ['wwd-flex', 'Flex Printing', <>Big &amp; Bold<br />Displays</>, '#fff3e3'],
  ['wwd-adv', 'Advertising Solutions', <>Banners, Hoardings<br />&amp; Branding</>, '#e6f2fd'],
  ['wwd-sign', 'Sign Boards & Fabrication', <>Design, Fabrication<br />&amp; Installation</>, '#e6f6ea'],
  ['wwd-wedding', 'Wedding & Commercial Printing', <>Invitations, Cards,<br />Brochures &amp; More</>, '#fde8ef'],
];

export default function About() {
  return (
    <>
      <PageBanner
        title={<>About <em>Us</em></>}
        subtitle={<>A Trusted Name in Printing &amp; Advertising<br />for Over 30 Years</>}
        image="about-header"
      />
      <div className="w">
        <div className="story">
          <Photo name="story" alt="Wide-format printer printing a landscape" />
          <div>
            <h2>Our <em>Story</em></h2>
            <div className="uline" />
            <p>
              <b>TULASI FLEX PRINTING &amp; ARTS</b> is a well-known printing and advertising service
              provider in Jaggayyapeta, with 30+ years of industry experience. We combine quality
              printing, creative design and reliable service to bring your ideas to life — from small
              prints to large outdoor advertising.
            </p>
          </div>
          <div className="lau">
            <b>30+</b>
            <span>Years of<br />Industry<br />Experience</span>
            <span style={{ color: 'var(--or)', fontSize: 22 }}>— ★ —</span>
          </div>
          <div className="pts">
            <div><PeopleIcon />Trusted by Businesses &amp; Individuals</div>
            <div><ShieldIcon />High-Quality Printing &amp; Durable Materials</div>
            <div><BoltIcon />On-Time Delivery &amp; Reliable Support</div>
          </div>
        </div>
        <div className="wwd">
          <div>
            <h2>What <em>We Do</em></h2>
            <div className="uline" />
            <div className="wcards">
              {work.map(([image, title, text, background]) => (
                <div className="wc" key={image} style={{ background, color: '#1d1230' }}>
                  <Photo name={image} />
                  <b>{title}</b>
                  <span style={{ color: '#4d4560' }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="why">
            <h3>Why <em>Choose Us?</em></h3>
            <ul className="chk">
              <li>30+ Years of Experience</li>
              <li>Creative &amp; Custom Designs</li>
              <li>Quality Printing at Best Prices</li>
              <li>End-to-End Service</li>
              <li>Local Support in Jaggayyapeta</li>
            </ul>
          </div>
        </div>
      </div>
      <section className="foot">
        <div className="w">
          <div>
            <PinIcon />
            <span><b>Our Location</b>Jaggayyapeta, NTR District,<br />Andhra Pradesh, India</span>
          </div>
          <div>
            <PhoneIcon />
            <span><b>Contact Us</b>{PHONE_PRIMARY}<br />{PHONE_SECONDARY}</span>
          </div>
          <div>
            <MailIcon />
            <span><b>Email Us</b>{EMAIL_INFO}<br />{EMAIL_ORDERS}</span>
          </div>
          <Link className="btn" to="/quote"><SendIcon />Send Inquiry</Link>
        </div>
      </section>
    </>
  );
}
