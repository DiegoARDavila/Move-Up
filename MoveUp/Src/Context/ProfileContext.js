import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../Firebase/config';
import { useAuth } from './AuthContext';

const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [draft, setDraft] = useState({});

  // Acompanha o documento users/{uid} em tempo real
  useEffect(() => {
    if (!user) {
      setProfile(null);
      return undefined;
    }
    const unsubscribe = onSnapshot(
      doc(db, 'users', user.uid),
      (snap) => setProfile(snap.exists() ? snap.data() : null),
      () => setProfile(null)
    );
    return unsubscribe;
  }, [user?.uid]);

  // Guarda as respostas do onboarding até o cadastro ser criado
  const setDraftField = useCallback((field, option) => {
    setDraft((d) => ({ ...d, [field]: option }));
  }, []);

  const createProfile = useCallback(
    async (uid, base) => {
      await setDoc(
        doc(db, 'users', uid),
        {
          ...base,
          goal: draft.goal?.label ?? null,
          level: draft.level?.label ?? null,
          weeklyGoal: draft.frequency ? Number(draft.frequency.id) : null,
          createdAt: serverTimestamp(),
        },
        { merge: true }
      );
      setDraft({});
    },
    [draft]
  );

  const value = useMemo(() => {
    const fullName =
      profile?.name || user?.displayName || user?.email?.split('@')[0] || 'Atleta';
    return {
      name: fullName,
      firstName: fullName.split(' ')[0],
      email: user?.email ?? '',
      level: profile?.level ?? null,
      goal: profile?.goal ?? 'Não definido',
      weeklyGoal: profile?.weeklyGoal ?? null,
      setDraftField,
      createProfile,
    };
  }, [profile, user, setDraftField, createProfile]);

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile deve ser usado dentro de <ProfileProvider>');
  return ctx;
}