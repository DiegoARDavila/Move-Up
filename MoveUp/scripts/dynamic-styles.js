// Converte `StyleSheet.create({...})` em `makeStyles(() => ({...}))` em todos os arquivos de Src/.
// Rode uma vez, na pasta MoveUp/:  node scripts/dynamic-styles.js
// É seguro rodar de novo: arquivos já convertidos são ignorados.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'Src');

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return entry.name.endsWith('.js') ? [full] : [];
  });
}

const OPEN = /const styles = StyleSheet\.create\(\{/;
const CLOSE_AT_END = /\}\);\s*$/;
const THEME_IMPORT = /import \{([^}]*)\} from '((?:\.\.?\/)+Theme)';/;
const RN_IMPORT = /import \{([^}]*)\} from 'react-native';/;

const converted = [];
const problems = [];

for (const file of walk(root)) {
  let src = fs.readFileSync(file, 'utf8');
  if (!OPEN.test(src)) continue;

  const rel = path.relative(path.join(__dirname, '..'), file);
  const eol = src.includes('\r\n') ? '\r\n' : '\n';

  if (!CLOSE_AT_END.test(src) || !THEME_IMPORT.test(src)) {
    problems.push(rel);
    continue;
  }

  src = src.replace(OPEN, 'const styles = makeStyles(() => ({');
  src = src.replace(CLOSE_AT_END, '}));' + eol);

  src = src.replace(THEME_IMPORT, (_, names, from) => {
    const list = names.split(',').map((n) => n.trim()).filter(Boolean);
    if (!list.includes('makeStyles')) list.push('makeStyles');
    return `import { ${list.join(', ')} } from '${from}';`;
  });

  // Remove StyleSheet do import do react-native se não for mais usado
  if (!/StyleSheet\./.test(src)) {
    src = src.replace(RN_IMPORT, (full, names) => {
      const list = names.split(',').map((n) => n.trim()).filter((n) => n && n !== 'StyleSheet');
      if (list.length === 0) return '';
      const multiline = names.includes('\n');
      return multiline
        ? `import {${eol}${list.map((n) => `  ${n},`).join(eol)}${eol}} from 'react-native';`
        : `import { ${list.join(', ')} } from 'react-native';`;
    });
  }

  fs.writeFileSync(file, src);
  converted.push(rel);
}

console.log(`Convertidos: ${converted.length}`);
converted.forEach((f) => console.log('  ok  ' + f));
if (problems.length) {
  console.log(`\nNão consegui converter (padrão diferente do esperado): ${problems.length}`);
  problems.forEach((f) => console.log('  !!  ' + f));
  process.exitCode = 1;
}