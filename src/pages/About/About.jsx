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
import PrinterPicture from '../../components/printer/PrinterPicture.jsx';
import PrintingSheet from '../../components/printer/PrintingSheet.jsx';
import { pressSheet, stickerSheet } from '../../components/printer/sheet.js';
import LotusLights from './LotusLights.jsx';
import ShopMap from './ShopMap.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { isReplaced } from '../../data/owner.js';
import {
  EMAIL,
  EMAIL_LINK,
  PHONE,
  PHONE_LINK,
} from '../../data/siteData.js';

const work = [
  ['wwd-digital', 'Digital Printing', 'High-Resolution\n& Vibrant Prints', '#f1e8fb'],
  ['wwd-flex', 'Flex Printing', 'Big & Bold\nDisplays', '#fff3e3', 'wwd-flex-ad2'],
  ['wwd-adv', 'Advertising Solutions', 'Banners, Hoardings\n& Branding', '#e6f2fd'],
  ['wwd-sign', 'Sign Boards & Fabrication', 'Design, Fabrication\n& Installation', '#e6f6ea'],
  ['wwd-wedding', 'Wedding & Commercial Printing', 'Invitations, Cards,\nBrochures & More', '#fde8ef'],
];

// The Digital Printing picture: a sheet is printed and feeds out of the machine, over and over.
function PrintingPress() {
  return (
    <div className="v3 press">
      <div>
        <PrinterPicture name="wwd-digital" />
        <PrintingSheet sheet={pressSheet} picture="wwd-digital" empty="wwd-digital-empty" />
      </div>
    </div>
  );
}

// The sticker machine in Our Story: the sheet of stickers feeds out of it, over and over.
function StickerMachine() {
  const { t } = useLanguage();
  return (
    <div className="v3">
      <div>
        <PrinterPicture name="story" alt={t('Tulasi sticker printing machine')} />
        <PrintingSheet sheet={stickerSheet} picture="story" empty="story-empty" />
      </div>
    </div>
  );
}

export default function About() {
  const { t, rich } = useLanguage();
  return (
    <>
      <PageBanner
        title={rich('About *Us*')}
        subtitle={rich('A Trusted Name in Printing & Advertising\nfor Over 30 Years')}
        image="about-header"
        className="abt"
      >
        {!isReplaced('about-header') && <LotusLights />}
      </PageBanner>
      <div className="w">
        <div className="story">
          <StickerMachine />
          <div>
            <h2>{rich('Our *Story*')}</h2>
            <div className="uline" />
            <p>
              <b>TULASI FLEX PRINTING &amp; ARTS</b>{' '}
              {t('is a well-known printing and advertising service provider in Jaggayyapeta, with 30+ years of industry experience. We combine quality printing, creative design and reliable service to bring your ideas to life — from small prints to large outdoor advertising.')}
            </p>
          </div>
          <div className="lau">
            <b>30+</b>
            <span>{rich('Years of\nIndustry\nExperience')}</span>
            <span style={{ color: 'var(--or)', fontSize: 22 }}>— ★ —</span>
          </div>
          <div className="pts">
            <div><PeopleIcon />{t('Trusted by Businesses & Individuals')}</div>
            <div><ShieldIcon />{t('High-Quality Printing & Durable Materials')}</div>
            <div><BoltIcon />{t('On-Time Delivery & Reliable Support')}</div>
          </div>
        </div>
        <div className="wwd">
          <div>
            <h2>{rich('What *We Do*')}</h2>
            <div className="uline" />
            <div className="wcards">
              {work.map(([image, title, text, background, secondAd]) => (
                <div className="wc" key={image} style={{ background, color: '#1d1230' }}>
                  {image === 'wwd-digital' ? <PrintingPress /> : <Photo name={image} overlay={secondAd} />}
                  <b>{t(title)}</b>
                  <span style={{ color: '#4d4560' }}>{rich(text)}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="why">
            <h3>{rich('Why *Choose Us?*')}</h3>
            <ul className="chk">
              <li>{t('30+ Years of Experience')}</li>
              <li>{t('Creative & Custom Designs')}</li>
              <li>{t('Quality Printing at Best Prices')}</li>
              <li>{t('End-to-End Service')}</li>
              <li>{t('Local Support in Jaggayyapeta')}</li>
            </ul>
          </div>
        </div>
      </div>
      <ShopMap />
      <section className="foot">
        <div className="w">
          <div>
            <PinIcon />
            <span><b>{t('Our Location')}</b>{rich('Jaggayyapeta, NTR District,\nAndhra Pradesh, India')}</span>
          </div>
          <div>
            <PhoneIcon />
            <span><b>{t('Contact Us')}</b><a href={PHONE_LINK}>{PHONE}</a></span>
          </div>
          <div>
            <MailIcon />
            <span><b>{t('Email Us')}</b><a href={EMAIL_LINK}>{EMAIL}</a></span>
          </div>
          <Link className="btn" to="/quote"><SendIcon />{t('Send Inquiry')}</Link>
        </div>
      </section>
    </>
  );
}
