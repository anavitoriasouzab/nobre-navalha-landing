// Movimento da página: scroll suave (Lenis) + animações de entrada e de scroll (GSAP).
// Receitas: skill "efeitos-gsap-lenis". Sem movimento reduzido: nada aqui roda e o conteúdo fica visível.
(function () {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger, window.SplitText);

  var mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', function () {
    var lenis = null;

    /* ---- Scroll suave sincronizado com o ScrollTrigger ---- */
    if (window.Lenis) {
      lenis = new Lenis({ lerp: 0.1 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }
    function tick(time) { lenis.raf(time * 1000); }

    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        var alvo = id.length > 1 ? document.querySelector(id) : null;
        if (!alvo || !lenis) return;
        e.preventDefault();
        lenis.scrollTo(alvo, { offset: -72 });
      });
    });

    /* ---- Barra de progresso e topo que some ao descer ---- */
    gsap.to('.progress', {
      scaleX: 1, ease: 'none',
      scrollTrigger: { trigger: document.documentElement, start: 0, end: 'max', scrub: 0.2 }
    });

    var head = document.querySelector('.site-head');
    if (lenis && head) {
      lenis.on('scroll', function (e) {
        head.classList.toggle('is-hidden', e.direction === 1 && e.scroll > 240);
      });
    }

    /* ---- Hero: título em linhas, fundo com parallax, saída suave ---- */
    if (window.SplitText) {
      SplitText.create('.hero h1', {
        type: 'lines', autoSplit: true,
        onSplit: function (self) {
          return gsap.from(self.lines, { yPercent: 40, autoAlpha: 0, duration: 1, stagger: 0.12, ease: 'power4.out', delay: 0.15, clearProps: 'transform,opacity,visibility' });
        }
      });
    }
    gsap.fromTo('.hero__since', { autoAlpha: 0, rotate: -14, scale: 0.8 }, { autoAlpha: 1, rotate: -7, scale: 1, duration: 1, ease: 'back.out(1.6)', delay: 0.9 });
    gsap.from('.hero__rating', { autoAlpha: 0, y: 24, duration: 0.9, ease: 'power3.out', delay: 1.1 });

    gsap.to('.hero__bg', {
      yPercent: 12, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    gsap.to('.hero__copy', {
      yPercent: -10, autoAlpha: 0.15, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'center top', end: 'bottom top', scrub: true }
    });

    /* ---- Faixa de frases: anda em sentidos opostos conforme o scroll ---- */
    document.querySelectorAll('.band__row').forEach(function (row) {
      var dir = parseFloat(row.dataset.dir) || -1;
      gsap.fromTo(row, { xPercent: dir < 0 ? 0 : -28 }, {
        xPercent: dir < 0 ? -28 : 0, ease: 'none',
        scrollTrigger: { trigger: '.band', start: 'top bottom', end: 'bottom top', scrub: 0.6 }
      });
    });

    /* ---- Títulos das seções: palavra por linha, ao entrar ---- */
    if (window.SplitText) {
      gsap.utils.toArray('main h2').forEach(function (el) {
        SplitText.create(el, {
          type: 'lines', autoSplit: true,
          onSplit: function (self) {
            return gsap.from(self.lines, {
              yPercent: 40, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out', clearProps: 'transform,opacity,visibility',
              scrollTrigger: { trigger: el, start: 'top 88%', once: true }
            });
          }
        });
      });
    }

    /* ---- Planos: os canhotos "saem da impressora" um a um ---- */
    gsap.from('.ticket', {
      y: 70, autoAlpha: 0, duration: 0.9, stagger: 0.14, ease: 'power3.out',
      clearProps: 'transform,opacity,visibility',
      scrollTrigger: { trigger: '.tickets', start: 'top 82%', once: true }
    });
    gsap.from('.plans .lede', {
      y: 30, autoAlpha: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: '.plans__head', start: 'top 80%', once: true }
    });

    /* ---- Por que a Nobre Navalha ---- */
    gsap.from('.why__item', {
      y: 36, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: '.why__list', start: 'top 82%', once: true }
    });
    gsap.fromTo('.why__photo img', { yPercent: -6, scale: 1.08 }, {
      yPercent: 6, scale: 1.08, ease: 'none',
      scrollTrigger: { trigger: '.why__photo', start: 'top bottom', end: 'bottom top', scrub: true }
    });

    /* ---- Avaliações, dúvidas, pedido de horário, mapa e CTA ---- */
    gsap.from('.quote', {
      y: 34, autoAlpha: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: '.quotes', start: 'top 82%', once: true }
    });
    gsap.from('.score', {
      scale: 0.9, autoAlpha: 0, duration: 0.9, ease: 'back.out(1.5)',
      scrollTrigger: { trigger: '.score', start: 'top 88%', once: true }
    });
    gsap.from('.faq details', {
      y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out',
      scrollTrigger: { trigger: '.faq__list', start: 'top 85%', once: true }
    });
    gsap.from('#agendamento-root', {
      y: 50, autoAlpha: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '#agendamento-root', start: 'top 88%', once: true }
    });
    gsap.from('.place__card', {
      x: -50, autoAlpha: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '.place', start: 'top 70%', once: true }
    });
    gsap.timeline({
      defaults: { ease: 'power3.out' },
      scrollTrigger: { trigger: '.cta', start: 'top 78%', once: true }
    })
      .from('.cta .btn--white', { autoAlpha: 0, y: 28, duration: 0.7, clearProps: 'transform,opacity,visibility' }, 0.3)
      .from('.cta__ps', { y: 24, autoAlpha: 0, duration: 0.8, clearProps: 'transform,opacity,visibility' }, 0.6);

    /* ---- Como funciona: a história vai passo a passo, com a foto fixa ---- */
    var steps = gsap.utils.toArray('.steps li');
    var how = document.querySelector('.how');
    var pinMM = gsap.matchMedia();

    pinMM.add('(min-width: 901px) and (min-height: 640px)', function () {
      how.classList.add('how--story');
      var ativo = -1;
      function acender(i) {
        if (i === ativo) return;
        ativo = i;
        steps.forEach(function (li, k) { li.classList.toggle('is-active', k === i); });
      }
      acender(0);

      gsap.timeline({
        scrollTrigger: {
          trigger: '.how__in', start: 'top 14%', end: '+=' + steps.length * 55 + '%',
          pin: true, scrub: true, anticipatePin: 1, refreshPriority: 1,
          onUpdate: function (self) {
            acender(Math.min(steps.length - 1, Math.floor(self.progress * steps.length)));
          }
        }
      }).fromTo('.how__photo img', { scale: 1.05, yPercent: -3 }, { scale: 1.22, yPercent: 3, ease: 'none' }, 0);

      return function () { how.classList.remove('how--story'); };
    });

    pinMM.add('(max-width: 900px), (max-height: 639px)', function () {
      gsap.from('.steps li', {
        y: 30, autoAlpha: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.steps', start: 'top 85%', once: true }
      });
    });

    /* ---- Recalcula posições quando tudo carregou (fotos, fontes, ilhas React) ---- */
    window.addEventListener('load', function () {
      ScrollTrigger.refresh();
      setTimeout(ScrollTrigger.refresh, 800);
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });

    return function () {
      pinMM.revert();
      if (lenis) { gsap.ticker.remove(tick); lenis.destroy(); }
    };
  });
})();
