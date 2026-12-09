import React from 'react';

const KEYWORDS = new Set([
  'auto', 'break', 'case', 'catch', 'class', 'const', 'const_cast',
  'continue', 'default', 'delete', 'do', 'dynamic_cast', 'else', 'enum',
  'explicit', 'export', 'extern', 'false', 'for', 'friend', 'goto', 'if',
  'inline', 'mutable', 'namespace', 'new', 'operator', 'private',
  'protected', 'public', 'register', 'reinterpret_cast', 'return',
  'sizeof', 'static', 'static_cast', 'struct', 'switch', 'template',
  'this', 'throw', 'true', 'try', 'typedef', 'typeid', 'typename',
  'union', 'using', 'virtual', 'volatile', 'while',
]);

const TYPES = new Set([
  'bool', 'char', 'double', 'float', 'int', 'long', 'short', 'signed',
  'unsigned', 'void', 'wchar_t', 'string', 'ifstream', 'ofstream', 'fstream',
]);

const STD_IDENTIFIERS = new Set([
  'std', 'cin', 'cout', 'cerr', 'endl', 'getline', 'ios', 'fixed',
  'setprecision', 'main', 'strlen', 'strchr', 'strrchr', 'strstr',
  'strcpy', 'strncpy', 'strcat', 'strncat', 'strcmp', 'sqrt', 'pow', 'exit',
]);

const TOKEN_REGEX =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;

export function highlightCpp(code: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  TOKEN_REGEX.lastIndex = 0;
  while ((match = TOKEN_REGEX.exec(code)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(code.slice(lastIndex, match.index));
    }
    const token = match[0];

    if (token.startsWith('//') || token.startsWith('/*')) {
      nodes.push(
        <span key={key++} className="text-slate-400 dark:text-slate-500 italic">
          {token}
        </span>
      );
    } else if (token.startsWith('#')) {
      nodes.push(
        <span key={key++} className="text-fuchsia-600 dark:text-fuchsia-400 font-medium">
          {token}
        </span>
      );
    } else if (token.startsWith('"') || token.startsWith("'")) {
      nodes.push(
        <span key={key++} className="text-emerald-600 dark:text-emerald-400">
          {token}
        </span>
      );
    } else if (/^\d/.test(token)) {
      nodes.push(
        <span key={key++} className="text-amber-600 dark:text-amber-300">
          {token}
        </span>
      );
    } else if (KEYWORDS.has(token)) {
      nodes.push(
        <span key={key++} className="text-indigo-600 dark:text-indigo-400 font-semibold">
          {token}
        </span>
      );
    } else if (TYPES.has(token)) {
      nodes.push(
        <span key={key++} className="text-sky-600 dark:text-sky-400 font-medium">
          {token}
        </span>
      );
    } else if (STD_IDENTIFIERS.has(token)) {
      nodes.push(
        <span key={key++} className="text-cyan-600 dark:text-cyan-300">
          {token}
        </span>
      );
    } else {
      nodes.push(token);
    }

    lastIndex = TOKEN_REGEX.lastIndex;
  }

  if (lastIndex < code.length) {
    nodes.push(code.slice(lastIndex));
  }

  return nodes;
}
