window.MathJax = {
  tex: {
    // 明确指定行内公式和块级公式的分隔符
    inlineMath: [["\\(", "\\)"]],
    displayMath: [["\\[", "\\]"]],
    processEscapes: true,
    processEnvironments: true
  },
  options: {
    // 关键：只让 MathJax 扫描被 arithmatex 包裹的元素
    ignoreHtmlClass: ".*|",
    processHtmlClass: "arithmatex"
  }
};

// 适配 Material 主题的即时导航，确保页面切换后公式能重新渲染
document$.subscribe(() => {
  MathJax.startup.output.clearCache();
  MathJax.typesetClear();
  MathJax.texReset();
  MathJax.typesetPromise();
});
