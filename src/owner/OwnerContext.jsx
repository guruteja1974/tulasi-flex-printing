import { createContext, lazy, Suspense, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { isOwnSlot, owner } from '../data/owner.js';
import { OWNER_SERVICE } from '../data/ownerService.js';

const STORAGE_KEY = 'tulasi-owner';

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
  // Slots saved since the page was opened: true with a new photo, false with the original again.
  const [changed, setChanged] = useState({});
  // The owner's changes to the product lists, with those saved since the page was opened.
  const [lists, setLists] = useState(owner.lists);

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
    lists,
    setLists,
    isOwn: (slot) => changed[slot] ?? isOwnSlot(slot),
    markOwn: (slot, own) => setChanged((before) => ({ ...before, [slot]: own })),
  }), [session, start, end, editing, changed, lists]);

  return (
    <OwnerContext value={value}>
      {children}
      {session && <Suspense><OwnerTools /></Suspense>}
    </OwnerContext>
  );
}

export const useOwner = () => useContext(OwnerContext);
