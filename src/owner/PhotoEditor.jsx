import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { owner } from '../data/owner.js';
import OwnerDialog from './OwnerDialog.jsx';
import { preparePhoto, toBase64 } from './preparePhoto.js';
import { ServiceError } from './service.js';
import { useSave } from './useSave.js';

export default function PhotoEditor({ slot, src, onSaved, onClose }) {
  const { t } = useLanguage();
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const { save, busy, error, setError } = useSave((answer) => {
    onSaved(answer);
    onClose();
  });
  const [group, name] = [slot.slice(0, slot.indexOf(':')), slot.slice(slot.indexOf(':') + 1)];
  const replaced = Boolean((group === 'picture' ? owner.pictures : owner.products)[name]);

  useEffect(() => () => URL.revokeObjectURL(preview), [preview]);

  const choose = async (file) => {
    if (!file) return;
    setError(null);
    try {
      const blob = await preparePhoto(file);
      setPhoto(blob);
      setPreview(URL.createObjectURL(blob));
    } catch {
      setError(new ServiceError('bad-picture').text);
    }
  };

  return (
    <OwnerDialog title={t(['Upload your designs', 'మీ డిజైన్లు అప్‌లోడ్ చేయండి'])} onClose={onClose}>
      {group === 'product' && <p><b>{name.slice(name.indexOf('/') + 1)}</b></p>}
      {(preview ?? src) && (
        <figure>
          <img src={preview ?? src} alt="" />
          <figcaption>{preview ? t(['New photo', 'కొత్త ఫోటో']) : t(['Now on the site', 'ఇప్పుడు వెబ్‌సైట్‌లో ఉన్నది'])}</figcaption>
        </figure>
      )}
      <label className="pick">
        {preview ? t(['Choose another photo', 'వేరే ఫోటో ఎంచుకోండి']) : t(['Choose a photo', 'ఫోటో ఎంచుకోండి'])}
        <input type="file" accept="image/*" disabled={busy} onChange={(event) => choose(event.target.files[0])} />
      </label>
      {group === 'picture' && <small>{t(['It changes in every place where this picture is used.', 'ఈ చిత్రం వాడిన ప్రతి చోటా మారుతుంది.'])}</small>}
      {error && <p className="bad" role="alert">{t(error)}</p>}
      <div className="do">
        {replaced && !photo && (
          <button type="button" disabled={busy} onClick={() => save(() => ({ slot, original: true }))}>
            {t(['Put back the original', 'పాత చిత్రం తిరిగి పెట్టండి'])}
          </button>
        )}
        <button
          type="button"
          className="go"
          disabled={!photo || busy}
          onClick={() => save(async () => ({ slot, picture: await toBase64(photo) }))}
        >
          {busy ? t(['Saving…', 'సేవ్ అవుతోంది…']) : t(['Save', 'సేవ్ చేయండి'])}
        </button>
      </div>
    </OwnerDialog>
  );
}
