import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { quoteMessage, quoteParts } from '../../data/quoteMessage.js';
import { PHONE, whatsAppLink } from '../../data/siteData.js';
import { WhatsAppIcon } from '../common/Icons.jsx';
import { quoteCard } from './quoteCard.js';

// iPads say they are Macs, but have a touch screen.
const isPhone = () =>
  /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

const canShare = (file) => {
  try {
    return isPhone() && Boolean(navigator.canShare?.({ files: [file] }));
  } catch {
    return false;
  }
};

function download(file) {
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = file.name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

// Sends the quotation as a picture. Phones share the picture and the message to WhatsApp; elsewhere
// the picture is downloaded and the shop's chat opens with the message typed in.
export default function SendQuote({ items, withGst = false, className }) {
  const { t } = useLanguage();
  const [hint, setHint] = useState(null);
  const message = quoteMessage(items, t, { withGst });
  const link = whatsAppLink(message);
  // Made before the button is pressed: a phone only allows sharing right after a tap.
  const card = useRef({});

  useEffect(() => {
    const timer = setTimeout(() => {
      const entry = { message };
      entry.promise = quoteCard(quoteParts(items, t, { withGst })).then((file) => { entry.file = file; return file; });
      entry.promise.catch(() => {});
      card.current = entry;
    }, 250);
    return () => clearTimeout(timer);
    // The message holds everything that is on the card.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [message]);

  const send = async (event) => {
    const ready = card.current.message === message ? card.current.file : null;
    if (ready && canShare(ready)) {
      event.preventDefault();
      setHint('share');
      try {
        await navigator.share({ files: [ready], text: message });
      } catch (error) {
        // Closing the share menu is not a problem; anything else goes the other way.
        if (error.name !== 'AbortError') {
          download(ready);
          setHint('attach');
        }
      }
      return;
    }
    // The link itself opens the chat.
    try {
      const file = ready ?? (await (card.current.message === message && card.current.promise
        ? card.current.promise
        : quoteCard(quoteParts(items, t, { withGst }))));
      download(file);
      setHint('attach');
    } catch {
      setHint(null);
    }
  };

  return (
    <>
      <a className={className} href={link} target="_blank" rel="noopener noreferrer" onClick={send}>
        <WhatsAppIcon width="22" height="22" aria-hidden="true" />{t('Send Quote on WhatsApp')}
      </a>
      <p className="sendhint" role="status">
        {hint === 'share' && (
          <>
            {t('In WhatsApp, choose the shop’s chat: {phone}.', { phone: PHONE })}{' '}
            <a href={link} target="_blank" rel="noopener noreferrer">{t('Not in your list? Open the shop’s chat')}</a>
          </>
        )}
        {hint === 'attach' && t('The quotation picture is downloaded (Tulasi-Quotation.jpg). Please attach it in the WhatsApp chat.')}
      </p>
    </>
  );
}
