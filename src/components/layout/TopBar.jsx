import { EMAIL_INFO, PHONE, PHONE_LINK, PREVIEW_NOTE } from '../../data/siteData.js';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { MailIcon, PhoneIcon, PinIcon } from '../common/Icons.jsx';

export default function TopBar() {
  const { t } = useLanguage();
  return (
    <>
      <div className="note">{t(PREVIEW_NOTE)}</div>
      <div className="top">
        <div className="w">
          <span><PinIcon fill="#ffb300" />{t('Jaggayyapeta, NTR District, Andhra Pradesh')}</span>
          <span className="sp hide"><PhoneIcon fill="#ffb300" /><a href={PHONE_LINK}>{PHONE}</a></span>
          <span className="hide"><MailIcon fill="#ffb300" />{EMAIL_INFO}</span>
          <span className="soc hide">
            {t('Follow Us:')}
            <i style={{ background: '#1877f2' }}>f</i>
            <i style={{ background: 'linear-gradient(45deg,#f9a825,#e91e63,#7b1fa2)' }}>◎</i>
            <i style={{ background: '#e53935' }}>▶</i>
          </span>
        </div>
      </div>
    </>
  );
}
