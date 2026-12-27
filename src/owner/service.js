import { OWNER_SERVICE } from '../data/ownerService.js';

const MESSAGES = {
  'wrong-login': ['The username or password is wrong.', 'యూజర్‌నేమ్ లేదా పాస్‌వర్డ్ తప్పు.'],
  locked: ['Too many wrong tries. Please wait 15 minutes.', 'చాలాసార్లు తప్పుగా ఇచ్చారు. 15 నిమిషాలు ఆగండి.'],
  'session-over': ['Your login has ended. Please log in again.', 'మీ లాగిన్ సమయం ముగిసింది. మళ్లీ లాగిన్ అవ్వండి.'],
  'not-set-up': ['The login is not set up yet.', 'లాగిన్ ఇంకా సిద్ధం కాలేదు.'],
  'too-large': ['The photo is too large.', 'ఫోటో చాలా పెద్దది.'],
  'bad-picture': ['This file is not a photo that can be used.', 'ఈ ఫైల్ వాడదగిన ఫోటో కాదు.'],
  exists: ['This service already has an item with this name.', 'ఈ పేరుతో ఇప్పటికే ఒక ఐటమ్ ఉంది.'],
  'bad-item': ['Use English letters and numbers in the English name.', 'ఇంగ్లీష్ పేరులో ఇంగ్లీష్ అక్షరాలు, అంకెలు మాత్రమే వాడండి.'],
  'bad-phone': ['Enter a 10-digit mobile number.', '10 అంకెల మొబైల్ నంబర్ ఇవ్వండి.'],
  'bad-email': ['Enter a correct email address.', 'సరైన ఈమెయిల్ ఇవ్వండి.'],
  'github-key': ['The GitHub key has expired or is wrong. Please make a new one.', 'GitHub కీ గడువు ముగిసింది లేదా తప్పు. కొత్తది తయారు చేయండి.'],
  offline: ['No connection. Please check your internet.', 'కనెక్షన్ లేదు. ఇంటర్నెట్ చూసుకోండి.'],
  failed: ['It did not work. Please try again.', 'కుదరలేదు. మళ్లీ ప్రయత్నించండి.'],
};

export class ServiceError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
    this.text = MESSAGES[code] ?? MESSAGES.failed;
  }
}

export async function callService(path, body, token) {
  let response;
  try {
    response = await fetch(`${OWNER_SERVICE}/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
      body: JSON.stringify(body),
    });
  } catch {
    throw new ServiceError('offline');
  }
  const answer = await response.json().catch(() => ({}));
  if (!response.ok) throw new ServiceError(answer.error);
  return answer;
}

// The version of the owner's changes that visitors get now.
export async function liveRevision() {
  const response = await fetch(`${import.meta.env.BASE_URL}owner.json?t=${Date.now()}`, { cache: 'no-store' });
  return (await response.json()).revision;
}
