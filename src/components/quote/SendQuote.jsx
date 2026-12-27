import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { useOrder } from '../../context/OrderContext.jsx';
import { quoteMessage, quoteParts } from '../../data/quoteMessage.js';
import { PHONE, whatsAppLink } from '../../data/siteData.js';
import { WhatsAppIcon } from '../common/Icons.jsx';
import { quoteCard } from './quoteCard.js';
import { useCustomerCheck } from './useCustomerCheck.js';

const isPhone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
const isMac = /Macintosh/.test(navigator.userAgent);

const COPIED = isPhone
  ? 'Image copied – press and hold in the WhatsApp chat, tap Paste and Send.'
  : isMac
    ? 'Image copied – press ⌘+V in the WhatsApp chat and Send.'
    : 'Image copied – press Ctrl+V in the WhatsApp chat and Send.';

const canShare = (file) => {
  try {
    return Boolean(navigator.share && navigator.canShare?.({ files: [file] }));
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

// Opens a chat in a new tab. False when the browser stops the tab from opening.
function openChat(link) {
  const tab = window.open(link, '_blank');
  if (tab) tab.opener = null;
  return Boolean(tab);
}

// Sends the quotation to WhatsApp as a picture, in the best way the browser allows:
// 1. the device's share menu, 2. copied, to be pasted in the shop's chat, 3. downloaded, to be attached.
// Only when the picture cannot be made does the whole quotation go as text.
export default function SendQuote({ items, withGst = false, className }) {
  const { t } = useLanguage();
  const [hint, setHint] = useState(null);
  const { customer } = useOrder();
  const checkCustomer = useCustomerCheck();
  const message = quoteMessage(items, t, { customer, withGst });
  const chat = whatsAppLink(t('Quotation attached'));
  // Made before the button is pressed: browsers only allow sharing and copying right after a press.
  const card = useRef({});

  const makeCard = () => {
    const entry = { message };
    entry.promise = quoteCard(quoteParts(items, t, { customer, withGst })).then((files) => { entry.files = files; return files; });
    entry.promise.catch(() => {});
    card.current = entry;
    return entry;
  };

  useEffect(() => {
    setHint(null);
    const timer = setTimeout(makeCard, 250);
    return () => clearTimeout(timer);
    // The message holds everything that is on the card.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [message]);

  // Waits only when the picture is not ready yet, so that the press still counts.
  const withCard = async (action) => {
    if (!checkCustomer()) return;
    const entry = card.current.message === message ? card.current : makeCard();
    let files = entry.files;
    try {
      files ??= await entry.promise;
    } catch {
      card.current = {};
      openChat(whatsAppLink(message));
      return;
    }
    await action(files);
  };

  const copyAndOpen = async ({ jpg, png }) => {
    let way = 'copied';
    try {
      // Before the chat opens: a page that is not in front may not copy.
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]);
    } catch {
      download(jpg);
      way = 'downloaded';
    }
    setHint(way);
    openChat(chat);
  };

  const send = async (files) => {
    if (!canShare(files.jpg)) return copyAndOpen(files);
    setHint('share');
    try {
      // The picture alone: some apps keep only the text when they are given both.
      await navigator.share({ files: [files.jpg] });
    } catch (error) {
      // A closed share menu, or one that is already open, is not a failure.
      if (error.name !== 'AbortError' && error.name !== 'InvalidStateError') await copyAndOpen(files);
    }
  };

  return (
    <>
      <button type="button" className={className} onClick={() => withCard(send)}>
        <WhatsAppIcon width="22" height="22" aria-hidden="true" />{t('Send Quote on WhatsApp')}
      </button>
      <div className="sendhint" role="status">
        {hint === 'share' && (
          <>
            <b>{t('Choose WhatsApp, then the shop’s chat: {phone}.', { phone: PHONE })}</b>
            <button type="button" onClick={() => withCard(copyAndOpen)}>
              {t('Not in your list? Copy the image and open the shop’s chat')}
            </button>
          </>
        )}
        {(hint === 'copied' || hint === 'downloaded') && (
          <>
            <b>
              {t(hint === 'copied'
                ? COPIED
                : 'The quotation picture is downloaded (Tulasi-Quotation.jpg). Please attach it in the WhatsApp chat.')}
            </b>
            <a href={chat} target="_blank" rel="noopener noreferrer">{t('Chat did not open? Open the shop’s chat')}</a>
          </>
        )}
      </div>
    </>
  );
}
