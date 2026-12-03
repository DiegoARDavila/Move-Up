// Paleta padrão e paleta de alto contraste
const defaultColors = {
  background: '#151515',
  card: '#151515',
  border: '#262626',
  primary: '#0066CC',
  primaryDark: '#003366',
  text: '#FFFFFF',
  textMuted: '#9AA4B5',
  success: '#22C55E',
  inactive: '#8A9BB8',
};

const highContrastColors = {
  background: '#000000',
  card: '#000000',
  border: '#9A9A9A',
  primary: '#1B76D4',
  primaryDark: '#002B5C',
  text: '#FFFFFF',
  textMuted: '#E0E0E0',
  success: '#3DDC84',
  inactive: '#B8C4DA',
};

// Objeto único e mutável: ao trocar a paleta, todas as telas enxergam as novas cores
export const colors = { ...defaultColors };

export const fonts = {
  title: 'Montserrat_700Bold',
  subtitle: 'Montserrat_600SemiBold',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
};

export const radius = { sm: 12, md: 16, lg: 24, pill: 999 };
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };

// --- Acessibilidade: contraste e tamanho do texto ---

let textScale = 1;
let themeVersion = 0;

export function applyAccessibilityTheme({ contrast, scale }) {
  Object.assign(colors, contrast ? highContrastColors : defaultColors);
  textScale = scale;
  themeVersion += 1; // invalida os estilos já calculados
}

// Números grandes (placar de repetições, etc.) crescem só pela metade
function scaleFont(size) {
  const factor = size >= 32 ? 1 + (textScale - 1) / 2 : textScale;
  return Math.round(size * factor);
}

function scaleStyle(style) {
  if (textScale === 1 || !style || typeof style !== 'object') return style;
  const out = { ...style };
  if (typeof out.fontSize === 'number') out.fontSize = scaleFont(out.fontSize);
  if (typeof out.lineHeight === 'number') out.lineHeight = scaleFont(out.lineHeight);
  return out;
}

// Substitui StyleSheet.create: os estilos são recalculados quando o tema muda
export function makeStyles(factory) {
  let cache = {};
  let cachedVersion = -1;

  const resolve = () => {
    if (cachedVersion !== themeVersion) {
      const raw = factory();
      cache = {};
      Object.keys(raw).forEach((key) => {
        cache[key] = scaleStyle(raw[key]);
      });
      cachedVersion = themeVersion;
    }
    return cache;
  };

  return new Proxy({}, { get: (_, key) => resolve()[key] });
}