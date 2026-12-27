import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { OWNER_SERVICE } from '../../data/ownerService.js';
import { useOwner } from '../../owner/OwnerContext.jsx';
import { callService } from '../../owner/service.js';

export default function Owner() {
  const { t } = useLanguage();
  const { session, start, end } = useOwner();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      start(await callService('login', { username, password }));
      navigate('/services');
    } catch (problem) {
      setPassword('');
      setError(problem.text);
      setBusy(false);
    }
  };

  if (session) {
    return (
      <div className="login">
        <h1>{t(['You are logged in', 'మీరు లాగిన్ అయ్యారు'])}</h1>
        <p>{t(['Open any page and tap Edit on a picture to change it.', 'ఏ పేజీ అయినా తెరిచి, చిత్రంపై మార్చండి నొక్కండి.'])}</p>
        <Link className="btn o" to="/services">{t('Services')}</Link>
        <button type="button" className="btn bk" onClick={end}>{t(['Log out', 'లాగౌట్'])}</button>
      </div>
    );
  }

  return (
    <form className="login" onSubmit={submit}>
      <h1>{t(['Owner login', 'యజమాని లాగిన్'])}</h1>
      <p>{t(['Only for the owner of the shop.', 'ఇది షాపు యజమాని కోసం మాత్రమే.'])}</p>
      <label htmlFor="owner-name">{t(['Username', 'యూజర్‌నేమ్'])}</label>
      <input id="owner-name" required autoComplete="username" autoCapitalize="none" spellCheck="false" value={username} onChange={(event) => setUsername(event.target.value)} />
      <label htmlFor="owner-password">{t(['Password', 'పాస్‌వర్డ్'])}</label>
      <input id="owner-password" type="password" required autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} />
      {error && <p className="bad" role="alert">{t(error)}</p>}
      <button type="submit" className="btn o" disabled={busy || !OWNER_SERVICE}>
        {busy ? t(['Please wait…', 'కాస్త ఆగండి…']) : t(['Log in', 'లాగిన్'])}
      </button>
    </form>
  );
}
