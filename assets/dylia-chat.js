/* Chat DYLIA de Dynamic GYM. Carga el widget del asistente virtual
   cuando la página ya terminó de cargar, para no frenar el contenido. */
(function () {
  if (window.__dyliaChatLoaded) return;
  window.__dyliaChatLoaded = true;
  function start() {
    var root = document.createElement('div');
    root.id = 'ia-sdk-root';
    document.body.appendChild(root);
    var s = document.createElement('script');
    s.src = 'https://whatsapp-ai-saas.hnoslozano1624.workers.dev/widget.js';
    s.async = true;
    s.onload = function () {
      if (window.iaSdk && window.iaSdk.init) {
        window.iaSdk.init({ data: { pk: 'c8fad69e32c31947c5cf20f6e5462572' }, config: { style: { zIndex: 999999 } } });
      }
    };
    document.body.appendChild(s);
  }
  function later() {
    if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 2500 });
    else setTimeout(start, 1200);
  }
  if (document.readyState === 'complete') later();
  else window.addEventListener('load', later);
})();
