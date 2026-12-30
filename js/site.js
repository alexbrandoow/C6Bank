/* Seções, rolagem e animações */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize);
  const root = document.documentElement;

  /* ---------- títulos que sobem letra a letra ---------- */
  $$('[data-split]').forEach(h => {
    h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
    let i = 0;
    const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 1) return c.tagName === 'BR' || walk(c);
      if (c.nodeType !== 3) return;
      const f = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(w => {
        if (!w) return;
        if (/^\s+$/.test(w)) return f.append(' ');
        const s = document.createElement('span'); s.className = 'w'; s.setAttribute('aria-hidden', 'true');
        [...w].forEach(ch => { const l = document.createElement('span'); l.className = 'l'; l.style.setProperty('--i', i++); l.textContent = ch; s.append(l) });
        f.append(s);
      });
      c.replaceWith(f);
    });
    walk(h);
  });
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target) } }), { threshold: .3 });
  document.fonts.ready.then(() => $$('[data-split]').forEach(h => seen.observe(h)));

  /* ---------- roda de cartões ---------- */
  const hero = $('.hero'), wheel = $('#wheel');
  const ordem = ['carbon', 'amarelo', 'ceu', 'sunset', 'prata', 'branco', 'boreal', 'vinho', 'pink'];
  const deck = [...ordem, ...ordem].map(id => { const c = C6.card(id); wheel.append(c); return c });
  let ang = 4, vel = 0, open = calm ? 1 : 0, topId = '', heroOn = true, drag = null, moved = 0;
  new IntersectionObserver(e => heroOn = e[0].isIntersecting).observe(hero);
  const t0 = performance.now();
  function spin() {
    if (!drag) { ang += vel + (calm ? 0 : .025); vel *= .94 }
    const o = 1 - Math.pow(1 - open, 4), cs = parseFloat(getComputedStyle(deck[0]).fontSize), R = 72 * cs;
    let best = 0, bd = 999;
    deck.forEach((c, i) => {
      let a = ((i * 20 + ang + 180) % 360 + 360) % 360 - 180;
      const d = Math.abs(a); if (d < bd) { bd = d; best = i }
      const s = 1 + .07 * Math.max(0, 1 - d / 16);
      c.style.transform = `rotate(${a * o}deg) translateY(${-R * (.55 + .45 * o)}px) scale(${s})`;
      c.style.visibility = d > 125 ? 'hidden' : '';
      c.style.zIndex = Math.round(a + 180);
    });
    const id = deck[best].dataset.color;
    if (id !== topId) {
      topId = id;
      const k = id === 'branco' || id === 'prata' ? C6.color('amarelo') : C6.color(id);
      root.style.setProperty('--accent', k.c); root.style.setProperty('--accent-fg', C6.hex[k.t]);
    }
  }
  const angAt = e => { const r = wheel.getBoundingClientRect(); return Math.atan2(e.clientX - r.left, r.top - e.clientY) * 180 / Math.PI };
  wheel.addEventListener('pointerdown', e => { drag = angAt(e); moved = 0; vel = 0 });
  addEventListener('pointermove', e => { if (drag == null) return; const a = angAt(e), d = a - drag; drag = a; if (Math.abs(d) < 90) { ang += d; vel = d; moved += Math.abs(d) } });
  ['pointerup', 'pointercancel'].forEach(t => addEventListener(t, () => drag = null));
  wheel.addEventListener('dragstart', e => e.preventDefault());
  wheel.addEventListener('click', e => {
    const c = e.target.closest('.card'); if (!c || moved > 2) return;
    if (c.dataset.color === 'carbon') return $('#carbon').scrollIntoView();
    setColor(c.dataset.color); $('#cores').scrollIntoView();
  });

  /* ---------- app preso na tela ---------- */
  const demo = $('#app'), words = $$('.words b'), copies = $$('.demo-copy>div'), steps = $$('.demo-steps button'), floats = $$('.float'), phone = $('#phone');
  const telas = ['inicio', 'pix', 'global', 'invest'], fgs = ['marble', 'ink', 'marble', 'ink'], bgs = ['#121212', '#ffce2e', '#183852', '#efefee'];
  let step = 0, tilt = { x: 0, y: 0 }, mouse = { x: 0, y: 0 };
  function setStep(k) {
    if (k === step) return;
    step = k; demo.dataset.step = k; demo.dataset.fg = fgs[k]; demo.dataset.bg = bgs[k];
    [copies, floats].forEach(l => l.forEach((e, i) => e.classList.toggle('on', i === k)));
    steps.forEach((e, i) => i === k ? e.setAttribute('aria-current', 'true') : e.removeAttribute('aria-current'));
    if (C6.app.view !== telas[k]) C6.app.go(telas[k], true);
  }
  const stepY = k => { const t = demo.getBoundingClientRect().top + scrollY; return t + (k + .5) / 4 * (demo.offsetHeight - innerHeight) };
  const toStep = (k, smooth) => scrollTo({ top: stepY(k), behavior: smooth && !calm ? 'smooth' : 'instant' });
  steps.forEach((b, i) => b.addEventListener('click', () => { toStep(i); setStep(i) }));
  C6.app.on.view = v => { const k = telas.indexOf(v); if (k >= 0 && k !== step) { toStep(k); setStep(k) } };
  const fPix = $('#fPix');
  C6.app.on.amount = (v, n) => { fPix.classList.remove('done'); $('strong', fPix).textContent = v ? 'Pix pronto' : 'Digite um valor'; $('em', fPix).textContent = C6.money(v); $('span', fPix).textContent = 'para ' + n };
  C6.app.on.sent = (v, n) => { fPix.classList.add('done'); $('strong', fPix).textContent = 'Pix enviado'; $('em', fPix).textContent = C6.money(v); $('span', fPix).textContent = `para ${n}, agora mesmo` };
  function sizePhone() {
    const r = rem(), wide = matchMedia('(min-width:1024px) and (min-aspect-ratio:1/1)').matches;
    const deitado = !wide && innerHeight <= 500 && innerWidth > innerHeight;
    demo.style.setProperty('--s', deitado ? (innerHeight - r * 2) / 868 : wide ? r / 10 : Math.max(.36, Math.min((innerHeight - r * 7.6 - $('.demo-copy .on h2').offsetHeight - r * 1.4 - r * 7.4) / 868, (innerWidth - 40) / 414)));
  }
  addEventListener('resize', sizePhone); sizePhone(); document.fonts.ready.then(sizePhone);

  /* ---------- cores ---------- */
  const cores = $('#cores'), wave = $('.wave'), word = $('.cores-word'), sw = $('#swatches'), nome = $('#nome');
  const tiltBox = document.createElement('div'); tiltBox.className = 'tilt';
  const big = C6.card('boreal', nome.value); tiltBox.append(big); $('#coresCard').append(tiltBox);
  let atual = 'boreal', flip = 0, waveT;
  C6.colors.forEach(k => {
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-label', k.nome); b.title = k.nome; b.dataset.id = k.id; b.style.setProperty('--c', k.c);
    b.addEventListener('click', () => setColor(k.id, b)); sw.append(b);
  });
  sw.addEventListener('keydown', e => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault();
    const n = (C6.colors.findIndex(k => k.id === atual) + d + C6.colors.length) % C6.colors.length; sw.children[n].focus(); setColor(C6.colors[n].id, sw.children[n]);
  });
  const marca = () => $$('button', sw).forEach(b => { const on = b.dataset.id === atual; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1 });
  function setColor(id, from) {
    if (id === atual) return;
    const old = C6.color(atual), k = C6.color(id); atual = id; marca();
    clearTimeout(waveT);
    cores.style.setProperty('--cb', old.c);
    wave.classList.remove('go'); wave.style.background = k.c;
    const s = cores.getBoundingClientRect(), r = from ? from.getBoundingClientRect() : s;
    const x = r.left - s.left + r.width / 2 + 'px', y = r.top - s.top + r.height / 2 + 'px';
    wave.style.setProperty('--x', x); wave.style.setProperty('--y', y); wave.style.clipPath = `circle(0 at ${x} ${y})`;
    void wave.offsetWidth; wave.classList.add('go');
    const done = () => { cores.style.setProperty('--cb', k.c); wave.classList.remove('go') };
    waveT = setTimeout(done, calm ? 0 : 960);
    setTimeout(() => {
      cores.style.setProperty('--cf', C6.hex[k.t]); cores.style.setProperty('--wo', k.t === 'ink' ? (id === 'branco' ? 0 : .38) : .14);
      word.textContent = k.nome; C6.paintCard(big, id); cores.dataset.fg = k.t; cores.dataset.bg = k.c; navSync();
    }, calm ? 0 : 260);
    if (!calm) flip += 360;
    C6.app.setColor(id);
  }
  marca();
  nome.addEventListener('input', () => { $('.card-name', big).textContent = nome.value; C6.app.setName(nome.value) });

  /* ---------- números que rolam ---------- */
  function roller(el) {
    const probe = document.createElement('span'); probe.style.cssText = 'position:absolute;visibility:hidden;font-size:100px'; el.append(probe);
    let W = Array(10).fill('.6em'), last = '';
    const measure = () => { W = W.map((_, d) => { probe.textContent = d; return (probe.getBoundingClientRect().width / 100 - .035).toFixed(3) + 'em' }) };
    const col = () => { const s = document.createElement('span'); s.className = 'd'; s.innerHTML = '<i>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<b>${n}</b>`).join('') + '</i>'; return s };
    function set(t) {
      last = t;
      const old = [...el.children].filter(c => c !== probe).reverse(), now = [...t].reverse();
      now.forEach((ch, i) => {
        const dig = /\d/.test(ch); let c = old[i];
        if (!c || c.classList.contains('d') !== dig) { const n = dig ? col() : document.createElement('span'); if (c) c.replaceWith(n); else el.prepend(n); old[i] = c = n; if (dig) { c.style.setProperty('--n', 0); void c.offsetWidth } }
        if (dig) { c.style.setProperty('--n', ch); c.style.setProperty('--w', W[ch]) } else c.textContent = ch;
      });
      old.slice(now.length).forEach(c => c.remove());
    }
    document.fonts.ready.then(() => { measure(); if (last) set(last) });
    return set;
  }
  const rIn = roller($('#rIn')), rOut = roller($('#rOut')), fx = $('#fx');
  let cur = 'USD';
  function cambio() {
    const t = fx.value / 1000, raw = 50 * Math.pow(200, t), st = raw < 200 ? 10 : raw < 1000 ? 50 : raw < 4000 ? 100 : 500, brl = Math.round(raw / st) * st;
    const sai = C6.buy(brl, cur), a = C6.money(brl), b = C6.money(sai, cur), nota = `${cur === 'USD' ? 'US$' : '€'} 1 = ${C6.money(C6.FX[cur])}`;
    rIn(a); rOut(b); fill(fx);
    fx.setAttribute('aria-valuetext', a); $('#fxSr').textContent = `${a} viram ${b}`;
    $('#fxNote').textContent = 'Cotação ilustrativa: ' + nota;
    const f = $('#fFx'); $('em', f).textContent = C6.money(C6.buy(1000, cur), cur); $('small', f).textContent = 'Cotação ilustrativa: ' + nota;
  }
  const fill = r => { const p = (r.value - r.min) / (r.max - r.min); r.style.setProperty('--f', p * 100 + '%') };
  fx.addEventListener('input', cambio);
  $$('[data-cur]', $('.global-seg')).forEach(b => b.addEventListener('click', () => { cur = b.dataset.cur; press(b); cambio() }));
  const press = b => $$('button', b.parentNode).forEach(x => x.setAttribute('aria-pressed', x === b));
  cambio();

  /* ---------- carbon ---------- */
  const cTilt = document.createElement('div'); cTilt.className = 'tilt';
  const cCard = C6.card('carbon'); cTilt.append(cCard); $('#carbonCard').append(cTilt);
  const gasto = $('#gasto'), pts = $('#pontos'); let pv = 5185, pt = 5185;
  gasto.addEventListener('input', () => {
    pt = Math.floor(gasto.value / C6.FX.USD * 3.5);
    const s = 'R$ ' + Number(gasto.value).toLocaleString('pt-BR'); $('#gastoV').textContent = s;
    gasto.setAttribute('aria-valuetext', `${s}, até ${pt} pontos`); fill(gasto); wake();
  });
  fill(gasto);

  /* ---------- empresas ---------- */
  const cards = (a, b) => `<div class="art-cards" data-cards="${a},${b}"></div>`;
  const slip = (t, v, d) => `<div class="art-slip"><span>${t}</span><b>${v}</b><span>${d}</span></div>`;
  const dados = {
    pj: [
      ['Pix ilimitado e sem custo', 'Receba e pague quantas vezes precisar. Pix Cobrança e link de pagamento ajudam a vender.', slip('Pix recebido', 'R$ 2.350,00', 'Pedido de exemplo')],
      ['Cartão C6 Business', 'Crédito e débito sem anuidade, com cor à sua escolha. Crédito sujeito a análise.', cards('azul', 'ceu')],
      ['C6 Pay, a maquininha', 'Venda no cartão e receba no C6 Bank. Quem atinge o faturamento mensal ganha reembolso da taxa de adesão.', '<div class="art-pos"><div><svg><use href="#c6"/></svg>R$ 89,90</div><p>' + '<i></i>'.repeat(12) + '</p></div>'],
      ['100 TEDs e 100 boletos grátis', 'Todo mês, 100 TEDs e 100 depósitos por boleto sem custo. Benefícios variam conforme o tipo de conta.', '<div class="art-big">100</div>']
    ],
    pf: [
      ['Cartão C6 com anuidade zero', 'O C6 Platinum pontua no crédito e no débito. Crédito sujeito a análise.', cards('pink', 'boreal')],
      ['Pontos que não expiram', 'Junte no seu ritmo e troque por cashback quando quiser. Consulte as condições no app.', slip('Seus pontos', '12.480', 'Sem data para acabar')],
      ['Real, dólar e euro no mesmo app', 'Abra a Conta Global e use o cartão em mais de 190 países.', cards('vinho', 'branco')],
      ['C6 Tag sem mensalidade no Carbon', 'Para até 4 carros, usando o cartão de crédito no mês anterior.', '<div class="art-big">4</div>']
    ]
  };
  const rows = $('#rows'), hov = matchMedia('(hover:hover) and (min-width:1024px)');
  function abre(i) { $$('.row', rows).forEach((r, j) => { r.classList.toggle('open', i === j); $('button', r).setAttribute('aria-expanded', i === j); $('.row-body', r).inert = i !== j }) }
  function perfil(p, i = p === 'pj' ? 1 : 0) {
    rows.innerHTML = dados[p].map(([t, d, a], k) => `<div class="row"><h3><button class="row-btn" aria-controls="r${k}">${t}<i></i></button></h3><div class="row-body" id="r${k}"><div><p>${d}</p></div></div><div class="row-art" aria-hidden="true">${a}</div></div>`).join('');
    $$('[data-cards]', rows).forEach(e => e.append(...e.dataset.cards.split(',').map(c => C6.card(c))));
    $$('.row', rows).forEach((r, k) => {
      let t; $('button', r).addEventListener('click', () => abre(r.classList.contains('open') && !hov.matches ? -1 : k));
      r.addEventListener('pointerenter', e => { if (hov.matches && e.pointerType === 'mouse') t = setTimeout(() => abre(k), 90) });
      r.addEventListener('pointerleave', () => clearTimeout(t));
    });
    abre(-1); requestAnimationFrame(() => requestAnimationFrame(() => abre(i)));
  }
  $$('[data-perfil]').forEach(b => b.addEventListener('click', () => { press(b); perfil(b.dataset.perfil) }));
  perfil('pj');

  /* ---------- menu, links e download ---------- */
  const nav = $('#nav'), tog = $('.nav-toggle'), secs = $$('section,.foot');
  let lastY = scrollY, up = false;
  function menu(on) { root.classList.toggle('menu-on', on); tog.setAttribute('aria-expanded', on); tog.setAttribute('aria-label', on ? 'Fechar menu' : 'Abrir menu') }
  tog.addEventListener('click', () => menu(!root.classList.contains('menu-on')));
  addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('menu-on')) { menu(false); tog.focus() } });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    menu(false);
    if (a.dataset.step) { e.preventDefault(); toStep(+a.dataset.step, true) }
    if (a.dataset.row) { press($('[data-perfil=pj]')); perfil('pj', +a.dataset.row) }
  }));
  function navSync() {
    const h = nav.offsetHeight / 2;
    const s = secs.filter(x => { const r = x.getBoundingClientRect(); return r.top <= h && r.bottom > h }).pop();
    if (!s) return;
    nav.dataset.fg = s.dataset.fg;
    const r = s.getBoundingClientRect(), quieto = s === demo ? r.top <= 0 && r.bottom >= innerHeight : Math.abs(r.top) < 60;
    nav.classList.toggle('solid', !quieto && scrollY > 40);
    nav.classList.toggle('up', !quieto && !up && scrollY > 80);
  }

  const dlg = $('#baixar'), lojas = { ios: ['https://apps.apple.com/br/app/id1463463143', 'Abrir na App Store'], android: ['https://play.google.com/store/apps/details?id=com.c6bank.app', 'Abrir no Google Play'] };
  function loja(k) { $('#qr').src = `assets/qr-${k}.svg`; const l = $('#lojaLink'); [l.href, l.textContent] = lojas[k]; press($(`[data-loja=${k}]`)) }
  $$('[data-loja]').forEach(b => b.addEventListener('click', () => loja(b.dataset.loja)));
  $$('[data-baixar]').forEach(b => b.addEventListener('click', () => {
    const so = /android/i.test(navigator.userAgent) ? 'android' : /iphone|ipad|ipod/i.test(navigator.userAgent) ? 'ios' : '';
    if (so) return open_(lojas[so][0]);
    dlg.showModal();
  }));
  const open_ = u => window.open(u, '_blank', 'noopener');
  $('.get-x').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close() });

  /* ---------- barra de rolagem ---------- */
  const barra = document.createElement('div'); barra.className = 'barra'; barra.setAttribute('aria-hidden', 'true'); document.body.append(barra);
  let bh = 0, pega = null;
  function rola() {
    const total = root.scrollHeight, vis = innerHeight;
    barra.hidden = total <= vis + 1; bh = Math.max(56, vis * vis / total);
    barra.style.height = bh + 'px'; barra.style.transform = `translateY(${clamp(scrollY / (total - vis || 1), 0, 1) * (vis - bh)}px)`;
  }
  barra.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); barra.setPointerCapture(e.pointerId); barra.classList.add('pega'); pega = { y: e.clientY, s: scrollY } });
  barra.addEventListener('pointermove', e => { if (pega) scrollTo({ top: pega.s + (e.clientY - pega.y) / (innerHeight - bh) * (root.scrollHeight - innerHeight), behavior: 'instant' }) });
  ['pointerup', 'pointercancel'].forEach(t => barra.addEventListener(t, () => { pega = null; barra.classList.remove('pega') }));
  addEventListener('scroll', rola, { passive: true }); new ResizeObserver(rola).observe(document.body); addEventListener('resize', rola); rola();

  /* ---------- laço único de animação ---------- */
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1; wake() } }, { passive: true });
  const photo = $('.carbon-photo img'), pbox = $('.carbon-photo'), flogo = $('.fim-logo'), fim = $('.fim');
  let fr = 0, running = false;
  const near = r => r.top < innerHeight && r.bottom > 0;
  function onScroll() {
    const y = scrollY, dy = y - lastY;
    if (Math.abs(dy) > 2) { up = dy < 0; if (y < innerHeight * 1.2) vel += clamp(dy * .012, -1.4, 1.4); lastY = y }
    wake();
  }
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', wake);

  function frame() {
    running = false;
    let more = false;
    if (open < 1) { const t = (performance.now() - t0 - 250) / 1500; open = clamp(t, 0, 1); more = true }
    if (heroOn) { spin(); more = more || !calm || Math.abs(vel) > .01 }

    const d = demo.getBoundingClientRect();
    if (near(d)) {
      const p = clamp(-d.top / (d.height - innerHeight), 0, .9999); setStep(Math.floor(p * 4));
      const loc = p * 4 - step - .5;
      words.forEach((w, i) => w.style.transform = `translateX(${-50 - (i === step ? loc : i < step ? .5 : -.5) * 26}%)`);
    }
    navSync();
    const kx = calm ? 0 : mouse.x, ky = calm ? 0 : mouse.y;
    tilt.x += (kx - tilt.x) * .08; tilt.y += (ky - tilt.y) * .08;
    if (Math.abs(kx - tilt.x) + Math.abs(ky - tilt.y) > .002) more = true;
    if (near(d)) { phone.style.setProperty('--ry', tilt.x * 5 + 'deg'); phone.style.setProperty('--rx', -tilt.y * 3 + 'deg') }

    if (near(cores.getBoundingClientRect())) {
      fr += (flip - fr) * .075; if (Math.abs(flip - fr) > .1) more = true; else fr = flip;
      tiltBox.style.transform = `rotate(-9deg) rotateY(${tilt.x * 22 + fr}deg) rotateX(${-tilt.y * 16}deg)`;
      big.style.setProperty('--sh', tilt.x * 60 + '%');
    }
    const c = pbox.getBoundingClientRect();
    if (near(c) || near($('#carbon').getBoundingClientRect())) {
      cTilt.style.transform = `rotate(8deg) rotateY(${tilt.x * 20}deg) rotateX(${-tilt.y * 14}deg)`;
      cCard.style.setProperty('--sh', tilt.x * 60 + '%');
      if (!calm) photo.style.transform = `translateY(${-clamp((innerHeight - c.top) / (innerHeight + c.height), 0, 1) * 13.7}%)`;
      if (pv !== pt) { pv += (pt - pv) * .16; if (Math.abs(pt - pv) < 1) pv = pt; pts.textContent = Math.round(pv).toLocaleString('pt-BR'); more = true }
    }
    const z = fim.getBoundingClientRect();
    if (near(z) && !calm) flogo.style.transform = `translateY(${clamp(z.top / innerHeight, 0, 1) * 45}%)`;
    if (more) wake();
  }
  function wake() { if (!running) { running = true; requestAnimationFrame(frame) } }
  wake();
})();
