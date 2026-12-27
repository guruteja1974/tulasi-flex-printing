import { createContext, lazy, Suspense, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { isOwnSlot, owner } from '../data/owner.js';
import { OWNER_SERVICE } from '../data/ownerService.js';

const STORAGE_KEY = 'tulasi-owner';
const SAVED_KEY = 'tulasi-owner-saved';
const NOTHING_SAVED = { revision: 0, photos: {}, lists: null };

// What the owner saved that this copy of the site does not have yet. Publishing takes a few minutes,
// and browsers keep a page for ten, so the owner is shown their own changes from here meanwhile.
function savedChanges() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(SAVED_KEY));
    return saved?.revision > owner.revision ? saved : NOTHING_SAVED;
  } catch {
    return NOTHING_SAVED;
  }
}

// Loaded only after a login. Hiding the buttons is a convenience: the owner service itself refuses
// every change that comes without a valid session.
const OwnerTools = lazy(() => import('./OwnerTools.jsx'));

function savedSession() {
  try {
    const session = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
    return OWNER_SERVICE && session?.token && session.expires > Date.now() ? session : null;
  } catch {
    return null;
  }
}

const OwnerContext = createContext(null);

export function OwnerProvider({ children }) {
  const [session, setSession] = useState(savedSession);
  // The open editor. A picture: { slot, src }, with `remove` when it is to be deleted. A product list:
  // { service, title }, with `item` when that item is to be deleted.
  const [editing, setEditing] = useState(null);
  // `photos` has the address of each new photo by slot, or null for the original picture again.
  const [saved, setSaved] = useState(savedChanges);

  useEffect(() => {
    try {
      sessionStorage.setItem(SAVED_KEY, JSON.stringify(saved));
    } catch {
      // The changes are still shown until the page is closed.
    }
  }, [saved]);

  const start = useCallback((next) => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // The session still works until the page is closed.
    }
    setSession(next);
  }, []);

  const end = useCallback(() => {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Nothing was saved.
    }
    setSession(null);
    setEditing(null);
  }, []);

  useEffect(() => {
    if (!session) return undefined;
    const timer = setTimeout(end, session.expires - Date.now());
    return () => clearTimeout(timer);
  }, [session, end]);

  const value = useMemo(() => ({
    session,
    start,
    end,
    editing,
    edit: setEditing,
    saved,
    lists: saved.lists ?? owner.lists,
    isOwn: (slot) => (slot in saved.photos ? Boolean(saved.photos[slot]) : isOwnSlot(slot)),
    addSaved: ({ revision, lists, photo }, slot) => setSaved((before) => ({
      revision,
      lists,
      photos: slot ? { ...before.photos, [slot]: photo } : before.photos,
    })),
  }), [session, start, end, editing, saved]);

  return (
    <OwnerContext value={value}>
      {children}
      {session && <Suspense><OwnerTools /></Suspense>}
    </OwnerContext>
  );
}

export const useOwner = () => useContext(OwnerContext);
