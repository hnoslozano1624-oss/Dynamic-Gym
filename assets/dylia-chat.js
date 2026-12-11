/* Chat DYLIA de Dynamic GYM. Carga el widget del asistente virtual. */
(function () {
  if (window.__dyliaChatLoaded) return;
  window.__dyliaChatLoaded = true;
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
})();
