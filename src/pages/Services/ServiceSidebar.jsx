import { NavLink } from 'react-router-dom';
import { ChevronIcon } from '../../components/common/DetailIcons.jsx';
import { HeadsetIcon, LayersIcon } from '../../components/common/Icons.jsx';
import ServiceLineIcon from '../../components/common/ServiceLineIcon.jsx';
import WhatsAppButton from '../../components/common/WhatsAppButton.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { servicePath, services } from '../../data/services.js';
import { whatsAppLink } from '../../data/siteData.js';

export default function ServiceSidebar({ current }) {
  const { t, rich } = useLanguage();
  return (
    <aside className="left">
      <nav className="list" aria-label={t('Our Services')}>
        <h2><LayersIcon aria-hidden="true" />{t('Our Services')}</h2>
        {services.map((service) => (
          <NavLink key={service.key} to={servicePath(service)} className={service === current ? 'on' : undefined}>
            <ServiceLineIcon service={service} />
            <span>{t(service.title)}</span>
            <ChevronIcon />
          </NavLink>
        ))}
      </nav>
      <div className="need">
        <h2><HeadsetIcon aria-hidden="true" /><span>{rich('Need a Custom\n*Printing Solution?*')}</span></h2>
        <p>{t('Talk to our team for the best options and pricing.')}</p>
        <WhatsAppButton
          className="wt"
          href={whatsAppLink(`Hello, I need a custom printing solution: ${current.title}.`)}
        />
      </div>
    </aside>
  );
}
