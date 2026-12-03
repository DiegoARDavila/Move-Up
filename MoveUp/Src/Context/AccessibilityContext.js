import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, Linking, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import * as Speech from 'expo-speech';
import { applyAccessibilityTheme } from '../Theme';

const STORAGE_KEY = 'moveup:accessibility';

export const TEXT_SCALES = { normal: 1, large: 1.25, xlarge: 1.5 };

const DEFAULTS = {
  textSize: 'normal',
  contrast: false,
  reduceMotion: false,
  haptics: true,
  audio: false,
};

const AccessibilityContext = createContext(null);

export function AccessibilityProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULTS);
  const [loaded, setLoaded] = useState(false);
  // Muda quando texto/contraste mudam: o App usa como key para redesenhar as telas
  const [themeKey, setThemeKey] = useState(0);
  const [systemReduceMotion, setSystemReduceMotion] = useState(false);
  const [screenReaderOn, setScreenReaderOn] = useState(false);
  const settingsRef = useRef(DEFAULTS);

  // Carrega as preferências salvas antes de mostrar qualquer tela
  useEffect(() => {
    let active = true;
    (async () => {
      let stored = {};
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) stored = JSON.parse(raw);
      } catch (e) {
        // sem preferências salvas: usa o padrão
      }
      if (!active) return;
      const merged = { ...DEFAULTS, ...stored };
      settingsRef.current = merged;
      applyAccessibilityTheme({
        contrast: merged.contrast,
        scale: TEXT_SCALES[merged.textSize] ?? 1,
      });
      setSettings(merged);
      setLoaded(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  // Acompanha os ajustes de acessibilidade do próprio aparelho
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setSystemReduceMotion).catch(() => {});
    AccessibilityInfo.isScreenReaderEnabled().then(setScreenReaderOn).catch(() => {});
    const motionSub = AccessibilityInfo.addEventListener('reduceMotionChanged', setSystemReduceMotion);
    const readerSub = AccessibilityInfo.addEventListener('screenReaderChanged', setScreenReaderOn);
    return () => {
      motionSub.remove();
      readerSub.remove();
    };
  }, []);

  const update = useCallback((key, value) => {
    const next = { ...settingsRef.current, [key]: value };
    settingsRef.current = next;
    setSettings(next);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});

    if (key === 'textSize' || key === 'contrast') {
      applyAccessibilityTheme({
        contrast: next.contrast,
        scale: TEXT_SCALES[next.textSize] ?? 1,
      });
      setThemeKey((k) => k + 1);
    }
    if (key === 'audio' && !value) Speech.stop();
  }, []);

  // Vibração: type = 'light' | 'medium' | 'success'
  const haptic = useCallback((type = 'light') => {
    if (!settingsRef.current.haptics) return;
    try {
      if (type === 'success') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } else {
        Haptics.impactAsync(
          type === 'medium' ? Haptics.ImpactFeedbackStyle.Medium : Haptics.ImpactFeedbackStyle.Light
        );
      }
    } catch (e) {
      // aparelho sem vibração
    }
  }, []);

  // Descrição em áudio: fala o texto só se a opção estiver ligada
  const speak = useCallback((text) => {
    if (!settingsRef.current.audio) return;
    try {
      Speech.stop();
      Speech.speak(text, { language: 'pt-BR' });
    } catch (e) {
      // sem voz disponível
    }
  }, []);

  const stopSpeaking = useCallback(() => {
    try {
      Speech.stop();
    } catch (e) {
      // nada a fazer
    }
  }, []);

  // O leitor de tela é do sistema (TalkBack/VoiceOver): abrimos os ajustes do aparelho
  const openSystemSettings = useCallback(() => {
    if (Platform.OS === 'android') {
      Linking.sendIntent('android.settings.ACCESSIBILITY_SETTINGS').catch(() => Linking.openSettings());
    } else {
      Linking.openSettings();
    }
  }, []);

  const value = useMemo(
    () => ({
      ...settings,
      reduceMotionSetting: settings.reduceMotion,
      reduceMotion: settings.reduceMotion || systemReduceMotion,
      loaded,
      themeKey,
      screenReaderOn,
      update,
      haptic,
      speak,
      stopSpeaking,
      openSystemSettings,
    }),
    [settings, systemReduceMotion, loaded, themeKey, screenReaderOn, update, haptic, speak, stopSpeaking, openSystemSettings]
  );

  return <AccessibilityContext.Provider value={value}>{children}</AccessibilityContext.Provider>;
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) throw new Error('useAccessibility deve ser usado dentro de <AccessibilityProvider>');
  return ctx;
}