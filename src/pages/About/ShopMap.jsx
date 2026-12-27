import { PinIcon } from '../../components/common/Icons.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { DIRECTIONS_LINK, mapLink } from '../../data/siteData.js';

export default function ShopMap() {
  const { t, rich, language } = useLanguage();
  return (
    <section className="w shopmap" id="location">
      <div className="hd">
        <div>
          <h2>{rich(['Find *Our Shop*', 'మా *షాపుకు దారి*'])}</h2>
          <div className="uline" />
          <p>{t('Jaggayyapeta, NTR District, Andhra Pradesh')}</p>
        </div>
        <a className="btn o" href={DIRECTIONS_LINK} target="_blank" rel="noopener noreferrer">
          <PinIcon />{t(['Get directions', 'దారి చూడండి'])}
        </a>
      </div>
      <iframe
        key={language}
        src={mapLink(language)}
        title={t(['Tulasi Flex Printing & Arts on Google Maps', 'గూగుల్ మ్యాప్స్‌లో తులసి ఫ్లెక్స్ ప్రింటింగ్ & ఆర్ట్స్'])}
        loading="lazy"
        allowFullScreen
      />
    </section>
  );
}
