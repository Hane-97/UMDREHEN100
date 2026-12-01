// iOSショートカット「WebページでJavaScriptを実行」専用の completion() を
// 通常のブラウザやGitHub Pages上でもエラーなく動作させるための互換定義
declare global {
  interface Window {
    completion?: () => void;
  }
}

if (typeof window.completion !== 'function') {
  window.completion = function () {};
}

export {};
