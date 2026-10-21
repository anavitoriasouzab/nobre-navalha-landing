// Evento de conversão: clique em qualquer link de WhatsApp (GA4/GTM, se existirem na página).
document.addEventListener('click', function (e) {
  var a = e.target.closest ? e.target.closest('a[href^="https://wa.me/"]') : null;
  if (!a) return;
  var local = a.closest('header') ? 'topo' : (a.classList.contains('float-wa') ? 'botao_fixo' : 'pagina');
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'whatsapp_click', local: local });
  if (typeof window.gtag === 'function') window.gtag('event', 'whatsapp_click', { local: local });
});

// Botão fixo de WhatsApp (celular): só aparece depois do hero, para não duplicar o botão principal
(function () {
  function atualizar() {
    document.body.classList.toggle('show-float', window.scrollY > window.innerHeight * 0.75);
  }
  window.addEventListener('scroll', atualizar, { passive: true });
  atualizar();
})();

// Esconde o botão fixo quando o CTA final já está na tela (evita vermelho sobre vermelho e botão repetido)
(function () {
  var cta = document.querySelector('.cta');
  if (!cta || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (entries) {
    document.body.classList.toggle('hide-float', entries[0].isIntersecting);
  }, { threshold: 0.25 }).observe(cta);
})();
