import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import ContactEditor from './ContactEditor.jsx';
import { useOwner } from './OwnerContext.jsx';
import PhotoEditor from './PhotoEditor.jsx';
import { liveRevision } from './service.js';
import './owner.css';

const CHECK_MS = 10000;
const GIVE_UP_MS = 10 * 60 * 1000;

// Finds everything that can be changed on the page, with the place of its button.
function findSpots() {
  const header = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0;
  return [...document.querySelectorAll('[data-slot]')].flatMap((element) => {
    const box = element.getBoundingClientRect();
    if (box.width < 24 || !element.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return [];
    const row = element.tagName === 'BUTTON';
    const x = row ? box.right - 3 : box.right - 8;
    const y = row ? box.top + box.height / 2 : box.top + 8;
    // Pictures that have scrolled out of a carousel, or under the header, have no button.
    const frame = element.closest('.track')?.getBoundingClientRect();
    if (frame && (x > frame.right + 4 || box.left < frame.left - 4)) return [];
    if (y < Math.max(0, header) || y > innerHeight || x < 0 || x > innerWidth + 8) return [];
    return [{ element, slot: element.dataset.slot, row, x, y }];
  });
}

// The Edit buttons lie over the page instead of inside it, because many pictures are already part of
// a button or a link.
function EditButtons() {
  const { t } = useLanguage();
  const { edit } = useOwner();
  const [spots, setSpots] = useState([]);

  useEffect(() => {
    let frame = 0;
    let last = '';
    const follow = () => {
      const next = findSpots();
      const key = next.map(({ slot, x, y }) => `${slot} ${Math.round(x)} ${Math.round(y)}`).join('|');
      if (key !== last) {
        last = key;
        setSpots(next);
      }
      frame = requestAnimationFrame(follow);
    };
    follow();
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="owner-spots">
      {spots.map(({ element, slot, row, x, y }, index) => (
        <button
          type="button"
          key={`${slot} ${index}`}
          className={row ? 'row' : undefined}
          style={{ transform: `translate(${x}px,${y}px) translate(-100%,${row ? '-50%' : '0'})` }}
          aria-label={row ? `${t(['Edit', 'మార్చండి'])}: ${element.textContent}` : undefined}
          onClick={() => edit({ slot, src: element.currentSrc || null })}
        >
          ✎{!row && ` ${t(['Edit', 'మార్చండి'])}`}
        </button>
      ))}
    </div>
  );
}

export default function OwnerTools() {
  const { t } = useLanguage();
  const { end, editing, edit } = useOwner();
  const showToast = useToast();
  const [contactOpen, setContactOpen] = useState(false);
  // The newest saved change that visitors do not have yet.
  const [waitingFor, setWaitingFor] = useState(null);
  const [state, setState] = useState(null);
  const since = useRef(0);

  useEffect(() => {
    if (!waitingFor) return undefined;
    const timer = setInterval(async () => {
      const live = await liveRevision().catch(() => 0);
      if (live >= waitingFor) {
        setState('live');
        setWaitingFor(null);
      } else if (Date.now() - since.current > GIVE_UP_MS) {
        setState('late');
        setWaitingFor(null);
      }
    }, CHECK_MS);
    return () => clearInterval(timer);
  }, [waitingFor]);

  const saved = ({ revision }) => {
    since.current = Date.now();
    setWaitingFor(revision);
    setState('waiting');
    showToast(t(['Saved', 'సేవ్ అయింది']));
  };

  return (
    <>
      <EditButtons />
      <div className="owner-bar" role="region" aria-label={t(['Owner tools', 'యజమాని సాధనాలు'])}>
        {state && (
          <p role="status">
            {state === 'waiting' && t(['Saved. Customers will see it in about 1 to 3 minutes.', 'సేవ్ అయింది. 1 నుండి 3 నిమిషాల్లో కస్టమర్లకు కనిపిస్తుంది.'])}
            {state === 'live' && <>{t(['Your change is live.', 'మీ మార్పు వెబ్‌సైట్‌లో వచ్చింది.'])} <button type="button" onClick={() => location.reload()}>{t(['Show it', 'చూడండి'])}</button></>}
            {state === 'late' && t(['Saved, but the site is taking longer than usual. Please look again later.', 'సేవ్ అయింది, కానీ వెబ్‌సైట్‌కు ఎక్కువ సమయం పడుతోంది. తర్వాత చూడండి.'])}
          </p>
        )}
        <div>
          <button type="button" onClick={() => setContactOpen(true)}>{t(['Phone & email', 'ఫోన్ & ఈమెయిల్'])}</button>
          <button type="button" onClick={end}>{t(['Log out', 'లాగౌట్'])}</button>
        </div>
      </div>
      {editing && <PhotoEditor key={editing.slot} {...editing} onSaved={saved} onClose={() => edit(null)} />}
      {contactOpen && <ContactEditor onSaved={saved} onClose={() => setContactOpen(false)} />}
    </>
  );
}
