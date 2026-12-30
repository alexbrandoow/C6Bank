/* App de demonstração. Nenhum dado sai da página e nada aqui é real. */
C6.app = (() => {
  const root = document.getElementById('phone'), ic = C6.icon.bind(C6), m = C6.money.bind(C6);
  const contatos = [['Lucas Carvalho', 'LC', '--pink'], ['Bianca Rocha', 'BR', '--sky'], ['Tiago Nunes', 'TN', '--yellow']];
  const S = {
    view: 'inicio', hide: false, cents: 15000, fresh: true, to: { nome: 'Lucas Carvalho', ini: 'LC', cor: '--pink', via: 'Chave celular' },
    bal: { BRL: 4280.5, USD: 1600, EUR: 0 }, cur: 'USD', per: '1A', where: 'global', inv: { br: 38450, global: 12480 },
    tx: {
      BRL: [['bag', 'Mercado da esquina', 'Débito', -86.4], ['down', 'Pix recebido', 'Bianca Rocha', 320], ['cup', 'Padaria', 'Débito', -18.9]],
      USD: [['cup', 'Café em Nova York', 'Débito internacional', -6.5], ['bag', 'Livraria', 'Débito internacional', -28], ['down', 'Compra de dólar', 'Câmbio 24h', 200]],
      EUR: []
    }
  };
  const cb = { view() {}, amount() {}, sent() {} };

  root.innerHTML = `<div class="scr">
  <div class="a-bar"><b>9:41</b><i></i><u></u></div>

  <div class="view" id="v-inicio">
    <div class="a-row"><div><span class="ash">Bom dia,</span><br><b style="font-size:20px" data-nome1>Alex</b></div><div style="display:flex">
      <button class="a-ib" data-do="hide" aria-label="Ocultar valores" aria-pressed="false">${ic('eye')}</button><button class="a-ib" data-do="avisos" aria-label="Avisos">${ic('bell')}</button></div></div>
    <div class="a-row" style="margin-top:12px"><h4>Saldos</h4><button class="a-link" data-do="extrato">Exibir extratos</button></div>
    <div class="a-bal">
      <div class="g"><p><i class="flag"></i>Real</p><strong data-v="BRL"></strong><button data-go="invest">Investir ${ic('next', 18)}</button></div>
      <div class="g"><p><i class="flag USD"></i>Dólar</p><strong data-v="USD"></strong><button class="y" data-do="comprar" data-cur="USD">Comprar dólar ${ic('next', 18)}</button></div>
      <div class="g"><p><i class="flag EUR"></i>Euro</p><strong data-v="EUR"></strong><button data-do="comprar" data-cur="EUR">Comprar euro ${ic('next', 18)}</button></div>
    </div>
    <h4 style="margin-top:26px">Ações rápidas</h4>
    <div class="a-quick"><button class="g" data-do="pagar">${ic('scan', 25)}Pagar</button><button class="g" data-go="pix">${ic('swap', 25)}Transferir</button><button class="g" data-do="seguranca">${ic('shield', 25)}Segurança</button><button class="g" data-go="menu">${ic('dots', 25)}Todos</button></div>
    <h4>Pix</h4>
    <form class="a-pix"><input aria-label="Chave Pix de demonstração" placeholder="Digite uma chave" autocomplete="off" maxlength="40"><button aria-label="Continuar para o Pix">${ic('next')}</button></form>
    <button class="g a-fat" data-go="cartoes"><span class="ash">Fatura atual</span><strong data-fat>R$ 1.932,18</strong><span class="ash" style="font-size:13px">Fecha em 6 dias</span><i></i><span data-mini></span></button>
  </div>

  <div class="view" id="v-pix">
    <div class="a-top"><button class="a-ib" data-go="inicio" aria-label="Voltar">${ic('back')}</button>Enviar Pix<span></span></div>
    <button class="g a-who" data-do="contatos"><i class="av"></i><span><b></b><small></small></span>${ic('next', 20)}</button>
    <div class="a-amt">Quanto você quer enviar?<strong></strong><small></small></div>
    <div class="a-chips"><button data-add="20">+ 20</button><button data-add="50">+ 50</button><button data-add="100">+ 100</button></div>
    <div class="a-keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '00', 0].map(k => `<button data-key="${k}">${k}</button>`).join('')}<button data-key="del" aria-label="Apagar">${ic('del')}</button></div>
    <button class="a-go" data-do="enviar"></button>
  </div>

  <div class="view" id="v-global">
    <div class="a-top"><button class="a-ib" data-go="inicio" aria-label="Voltar">${ic('back')}</button>Conta Global<button class="a-ib" data-do="hide" aria-label="Ocultar valores" aria-pressed="false">${ic('eye')}</button></div>
    <div class="a-cur"><button data-tab="BRL"><i class="flag"></i>Real</button><button data-tab="USD"><i class="flag USD"></i>Dólar</button><button data-tab="EUR"><i class="flag EUR"></i>Euro</button></div>
    <span class="ash">Saldo disponível</span><strong class="a-sal" data-sal></strong>
    <div class="a-acts"><button class="g y" data-do="comprar">${ic('swap')}<span data-lc>Comprar<br>dólar</span></button><button class="g" data-do="vender">${ic('down')}<span>Converter<br>para real</span></button><button class="g" data-do="fora">${ic('plane')}<span>Transferir<br>para fora</span></button></div>
    <h4>Últimos lançamentos</h4><div class="a-txs"></div>
  </div>

  <div class="view" id="v-invest">
    <div class="a-row"><b style="font-size:24px">C6 Invest</b><button class="a-ib" data-do="hide" aria-label="Ocultar valores" aria-pressed="false">${ic('eye')}</button></div>
    <div class="g a-segm"><button data-where="br">Brasil</button><button data-where="global">Global Invest</button></div>
    <span class="ash" data-quando>Saldo bruto</span><strong class="a-sal" data-inv></strong>
    <div class="a-chart" role="img" aria-label="Gráfico ilustrativo do saldo investido"><svg viewBox="0 0 390 180" fill="none"><path data-area fill="#ffce2e" fill-opacity=".12"/><path data-line stroke="#ffce2e" stroke-width="3" stroke-linejoin="round"/></svg><i></i></div>
    <div class="a-per">${['1M', '6M', '1A', 'Tudo'].map(p => `<button data-per="${p}">${p}</button>`).join('')}</div>
    <h4>Self-service</h4>
    <div class="a-cat"></div>
    <button class="a-go" data-do="investir">Investir</button>
  </div>

  <div class="view" id="v-cartoes">
    <b style="font-size:24px">Cartões</b>
    <div class="a-card"></div>
    <div class="a-list"><button class="g" data-do="lock" aria-pressed="false">${ic('lock')}<span>Bloquear cartão</span><i class="sw"></i></button>
      <button class="g" data-do="fatura">${ic('scan')}<span>Fatura atual</span><em data-fat2>R$ 1.932,18</em></button></div>
  </div>

  <div class="view" id="v-assist">
    <b style="font-size:24px">C6 Assistant</b><br><span class="ash">Conversa de demonstração</span>
    <div class="a-chat" aria-live="polite"><p>Oi, <span data-nome1>Alex</span>! Como posso ajudar?</p></div>
    <div class="a-ask"><button class="g" data-q="saldo">Quanto tenho na conta?</button><button class="g" data-q="dolar">Quanto custam 100 dólares?</button><button class="g" data-q="pix">Quero fazer um Pix</button></div>
  </div>

  <div class="view" id="v-menu">
    <b style="font-size:24px">Menu</b>
    <div class="a-list" style="margin-top:20px">
      <button class="g" data-go="pix">${ic('swap')}<span>Pix e transferências</span>${ic('next', 18)}</button><button class="g" data-do="pagar">${ic('scan')}<span>Pagar boleto</span>${ic('next', 18)}</button>
      <button class="g" data-go="global">${ic('plane')}<span>Conta Global</span>${ic('next', 18)}</button><button class="g" data-go="invest">${ic('chart')}<span>C6 Invest</span>${ic('next', 18)}</button>
      <button class="g" data-go="cartoes">${ic('card')}<span>Cartões</span>${ic('next', 18)}</button><button class="g" data-do="seguranca">${ic('shield')}<span>Segurança</span>${ic('next', 18)}</button></div>
  </div>

  <div class="a-tabs">${[['inicio', 'home', 'Início'], ['cartoes', 'card', 'Cartões'], ['assist', '', 'Assistant'], ['invest', 'chart', 'Invest'], ['menu', 'dots', 'Menu']].map(([v, i, l]) => `<button data-go="${v}">${i ? ic(i) : '<i class="orb"></i>'}${l}</button>`).join('')}</div>
  <div class="a-shade" data-do="close"></div><div class="a-sheet" role="group" inert></div>
  <div class="a-ok" inert>${ic('check')}<h4>Pix enviado</h4><strong></strong><p></p><button class="a-go" data-do="feito">Pronto</button></div>
  <div class="a-home"></div></div>`;

  const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  const scr = $('.scr'), sheet = $('.a-sheet'), okv = $('.a-ok');
  const nomeMoeda = { USD: 'dólar', EUR: 'euro' };
  const mini = C6.card('pink'); $('[data-mini]').append(mini);
  const grande = C6.card('pink', 'Alex Brandow'); $('.a-card').append(grande);
  const val = (v, c) => S.hide ? m(0, c).replace('0,00', '••••') : m(v, c);

  /* ---------- telas ---------- */
  function go(v, quiet) {
    S.view = v;
    closeSheet(); okv.classList.remove('on'); okv.inert = true;
    $$('.view').forEach(x => { const on = x.id === 'v-' + v; x.classList.toggle('on', on); x.inert = !on });
    const tab = { pix: 'inicio', global: 'inicio' }[v] || v;
    $$('.a-tabs button').forEach(b => b.classList.toggle('on', b.dataset.go === tab));
    $('.a-tabs').classList.toggle('off', v === 'pix'); $('.a-tabs').inert = v === 'pix';
    paint();
    if (!quiet) cb.view(v);
  }

  function paint() {
    $$('[data-v]').forEach(e => e.textContent = val(S.bal[e.dataset.v], e.dataset.v));
    $$('[data-do=hide]').forEach(b => { b.setAttribute('aria-pressed', S.hide); b.style.opacity = S.hide ? .5 : 1 });
    $('[data-fat]').textContent = $('[data-fat2]').textContent = val(1932.18, 'BRL');
    // pix
    const v = S.cents / 100;
    $('.a-who .av').textContent = S.to.ini; $('.a-who .av').style.background = `var(${S.to.cor})`;
    $('.a-who b').textContent = S.to.nome; $('.a-who small').textContent = S.to.via;
    $('.a-amt strong').textContent = m(v); $('.a-amt strong').style.fontSize = v >= 10000 ? '46px' : '';
    const low = v > S.bal.BRL;
    $('.a-amt small').textContent = low ? 'Valor maior que o saldo disponível' : 'Saldo disponível ' + val(S.bal.BRL, 'BRL');
    if (!low) $('.a-amt').classList.remove('err');
    $('[data-do=enviar]').textContent = v ? 'Enviar ' + m(v) : 'Digite um valor';
    // global
    $$('[data-tab]').forEach(b => { b.classList.toggle('on', b.dataset.tab === S.cur); b.setAttribute('aria-pressed', b.dataset.tab === S.cur) });
    $('[data-sal]').textContent = val(S.bal[S.cur], S.cur);
    $('[data-lc]').innerHTML = 'Comprar<br>' + (nomeMoeda[S.cur] || 'dólar');
    $('.a-txs').innerHTML = S.tx[S.cur].slice(0, 3).map(([i, a, d, n, novo]) => `<div class="a-tx${novo ? ' new' : ''}"><i>${ic(i, 22)}</i><span>${a}<small>${d}</small></span><em class="${n > 0 ? 'in' : ''}">${n > 0 ? '+' : '−'} ${val(n, S.cur)}</em></div>`).join('') || `<p class="ash" style="padding:22px 0">Você ainda não tem movimentações em euro. Compre a partir de R$ 100.</p>`;
    S.tx[S.cur].forEach(t => t.length = 4);
    invest();
  }

  /* ---------- investimentos ---------- */
  let pts = [], hover = null;
  const seeds = { '1M': 3, '6M': 8, '1A': 5, 'Tudo': 12 };
  function serie() {
    const k = seeds[S.per] + (S.where === 'br' ? 20 : 0), end = S.inv[S.where], gain = { '1M': .012, '6M': .05, '1A': .1, 'Tudo': .34 }[S.per];
    pts = Array.from({ length: 40 }, (_, i) => { const t = i / 39; return end * (1 - gain * (1 - t) + gain * .22 * Math.sin(i * .55 + k) * Math.sin(Math.PI * t)) });
  }
  function invest() {
    serie();
    const lo = Math.min(...pts), hi = Math.max(...pts), xy = pts.map((p, i) => [i * 10, 150 - (p - lo) / (hi - lo || 1) * 130]);
    let d = `M${xy[0]}`; for (let i = 1; i < 40; i++) { const [a, b] = xy[i - 1], [c, e] = xy[i]; d += `C${a + 5} ${b} ${c - 5} ${e} ${c} ${e}` }
    $('[data-line]').setAttribute('d', d); $('[data-area]').setAttribute('d', d + 'V180H0Z');
    const i = hover ?? 34, dot = $('.a-chart i'); dot.style.left = xy[i][0] + 'px'; dot.style.top = xy[i][1] + 'px';
    const cur = S.where === 'br' ? 'BRL' : 'USD';
    $('[data-inv]').textContent = val(hover == null ? S.inv[S.where] : pts[i], cur);
    $('[data-quando]').textContent = hover == null ? 'Saldo bruto' : 'Neste ponto do gráfico';
    $$('[data-per]').forEach(b => b.classList.toggle('on', b.dataset.per === S.per));
    $$('[data-where]').forEach(b => b.classList.toggle('on', b.dataset.where === S.where));
  }
  function cats() {
    const l = S.where === 'br' ? [['CDB', '--sky'], ['Ações', '--yellow'], ['Fundos', '--pink'], ['Renda fixa', '--green']] : [['Time Deposit', '--sky'], ['ETFs', '--yellow'], ['ADRs', '--pink'], ['REITs', '--green']];
    $('.a-cat').innerHTML = l.map(([n, c]) => `<button class="g" data-cat="${n}"><i style="background:var(${c})"></i>${n}</button>`).join('');
  }
  const ch = $('.a-chart');
  const track = e => { const r = ch.getBoundingClientRect(); hover = Math.max(0, Math.min(39, Math.round((e.clientX - r.left) / r.width * 39))); invest() };
  ch.addEventListener('pointerdown', e => { ch.setPointerCapture(e.pointerId); track(e) });
  ch.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || e.buttons) track(e) });
  ['pointerleave', 'pointerup', 'pointercancel'].forEach(t => ch.addEventListener(t, e => { if (t === 'pointerup' && e.pointerType === 'mouse') return; hover = null; invest() }));

  /* ---------- gavetas ---------- */
  function openSheet(html) { sheet.innerHTML = html + '<button class="a-close" data-do="close">Fechar</button>'; sheet.inert = false; scr.classList.add('sheet-on') }
  function closeSheet() { scr.classList.remove('sheet-on'); sheet.inert = true }
  const info = (t, p) => openSheet(`<h4>${t}</h4><p>${p}</p>`);

  let op = null; // operação com valores prontos: comprar, vender ou investir
  function amountSheet(o) { op = o; op.v = o.opts[1]; drawOp() }
  function drawOp() {
    const o = op, ok = o.v <= S.bal[o.from];
    openSheet(`<h4>${o.title}</h4><p>${o.sub}</p><div class="a-chips">${o.opts.map(v => `<button data-op="${v}" class="${v === o.v ? 'on' : ''}">${m(v, o.from).replace(',00', '')}</button>`).join('')}</div>
      <span class="ash">${o.label}</span><p class="big">${m(o.calc(o.v), o.to)}</p><p>${ok ? o.note : 'Saldo insuficiente para este valor.'}</p><button class="a-go" data-do="confirmar" ${ok ? '' : 'disabled style="opacity:.4"'}>${o.cta}</button>`);
  }
  const nota = c => `Cotação ilustrativa: ${m(C6.FX[c])} por ${nomeMoeda[c]}`;
  const comprar = c => amountSheet({ title: 'Comprar ' + nomeMoeda[c], sub: 'Quanto você quer converter?', from: 'BRL', to: c, opts: [100, 500, 1000], label: 'Você recebe', calc: v => C6.buy(v, c), note: nota(c), cta: 'Confirmar compra', done(v, r) { S.cur = c; add('BRL', 'swap', 'Compra de ' + nomeMoeda[c], 'Câmbio 24h', -v); add(c, 'down', 'Compra de ' + nomeMoeda[c], 'Câmbio 24h', r); go('global') } });
  const vender = c => amountSheet({ title: 'Converter para real', sub: `Quanto você quer trazer de volta?`, from: c, to: 'BRL', opts: [50, 100, 500], label: 'Você recebe', calc: v => C6.sell(v, c), note: nota(c), cta: 'Converter agora', done(v, r) { add(c, 'swap', 'Conversão para real', 'Câmbio 24h', -v); add('BRL', 'down', 'Conversão de ' + nomeMoeda[c], 'Câmbio 24h', r); go('global') } });
  function investir(nome) {
    const c = S.where === 'br' ? 'BRL' : 'USD';
    amountSheet({ title: 'Investir' + (nome ? ' em ' + nome : ''), sub: 'Escolha um valor para simular.', from: c, to: c, opts: [100, 500, 1000], label: 'Saldo investido depois', calc: v => S.inv[S.where] + v, note: 'Simulação. Não é recomendação de investimento.', cta: 'Simular aplicação', done(v) { S.inv[S.where] += v; add(c, 'chart', 'Aplicação', nome || 'C6 Invest', -v); go('invest') } });
  }
  function add(c, i, a, d, n) { S.bal[c] = Math.round((S.bal[c] + n) * 100) / 100; S.tx[c].unshift([i, a, d, n, true]) }

  const doit = {
    hide() { S.hide = !S.hide; paint() },
    close: closeSheet,
    avisos: () => info('Tudo em dia', 'Você não tem avisos novos. Quando algo acontecer na conta, aparece aqui.'),
    extrato() { S.cur = 'BRL'; go('global') },
    pagar: () => info('Pagar boleto', 'No app, a câmera lê o código de barras e preenche tudo para você.'),
    seguranca: () => info('Segurança', 'Aqui você ajusta limites, bloqueia cartões e controla os acessos à sua conta.'),
    fatura: () => info('Fatura atual', `${m(1932.18)} até agora. Fecha em 6 dias.`),
    fora: () => info('Transferir para fora', 'No app, você envia dinheiro para contas no exterior direto do seu saldo.'),
    comprar(b) { comprar(b.dataset.cur || (S.cur === 'EUR' ? 'EUR' : 'USD')) },
    vender() { S.cur === 'BRL' ? info('Você já está em real', 'Escolha dólar ou euro acima para converter.') : vender(S.cur) },
    investir: () => investir(),
    confirmar() { if (op && op.v <= S.bal[op.from]) op.done(op.v, Math.round(op.calc(op.v) * 100) / 100) },
    contatos: () => openSheet(`<h4>Para quem?</h4><p>Contatos de exemplo.</p>` + contatos.map(([n, i, c], k) => `<button class="a-who" data-to="${k}"><i class="av" style="background:var(${c})">${i}</i><span><b>${n}</b><small>Chave celular</small></span></button>`).join('')),
    lock(b) { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); $('.a-card').classList.toggle('lock', on); b.querySelector('span').textContent = on ? 'Cartão bloqueado' : 'Bloquear cartão' },
    enviar() {
      const v = S.cents / 100, a = $('.a-amt');
      if (!v || v > S.bal.BRL) { a.classList.remove('err'); void a.offsetWidth; a.classList.add('err'); return }
      add('BRL', 'swap', 'Pix enviado', escape_(S.to.nome), -v); paint();
      okv.querySelector('strong').textContent = m(v); okv.querySelector('p').textContent = 'para ' + S.to.nome;
      okv.classList.add('on'); okv.inert = false; cb.sent(v, S.to.nome);
    },
    feito() { S.cents = 0; go('inicio'); cb.amount(0, S.to.nome) }
  };
  const escape_ = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);

  function key(k) {
    if (k === 'del') S.cents = Math.floor(S.cents / 10);
    else { const n = Number((S.fresh ? '' : S.cents) + k); if (n <= 9999999) S.cents = n }
    S.fresh = false; paint(); cb.amount(S.cents / 100, S.to.nome);
  }
  const resp = {
    saldo: () => `Você tem ${m(S.bal.BRL)} em real e ${m(S.bal.USD)} em dólar.`,
    dolar: () => `Com a cotação ilustrativa, 100 dólares saem por ${m(100 * C6.FX.USD * (1 + C6.SPREAD))}.`,
    pix: () => 'Claro. Abrindo o Pix para você.'
  };
  function ask(b) {
    const c = $('.a-chat'), say = (t, me) => { const p = document.createElement('p'); p.textContent = t; if (me) p.className = 'me'; c.append(p); while (c.children.length > 7) c.firstChild.remove() };
    say(b.textContent, true);
    setTimeout(() => { say(resp[b.dataset.q]()); if (b.dataset.q === 'pix') setTimeout(() => S.view === 'assist' && go('pix'), 1100) }, 600);
  }

  root.addEventListener('click', e => {
    const b = e.target.closest('button,[data-do]'); if (!b || b.disabled) return;
    const d = b.dataset;
    if (d.go) go(d.go);
    else if (d.do) doit[d.do](b);
    else if (d.key) key(d.key);
    else if (d.add) { S.cents = Math.min(9999999, S.cents + d.add * 100); S.fresh = false; paint(); cb.amount(S.cents / 100, S.to.nome) }
    else if (d.tab) { S.cur = d.tab; paint() }
    else if (d.per) { S.per = d.per; invest() }
    else if (d.where) { S.where = d.where; cats(); invest() }
    else if (d.cat) investir(d.cat);
    else if (d.op) { op.v = +d.op; drawOp() }
    else if (d.q) ask(b);
    else if (d.to) { const [nome, ini, cor] = contatos[d.to]; S.to = { nome, ini, cor, via: 'Chave celular' }; closeSheet(); paint(); cb.amount(S.cents / 100, nome) }
  });
  $('.a-pix').addEventListener('submit', e => {
    e.preventDefault();
    const i = e.target.querySelector('input'), k = i.value.trim();
    if (k) S.to = { nome: k, ini: k[0].toUpperCase(), cor: '--sky', via: 'Chave digitada' };
    i.value = ''; i.blur(); go('pix'); cb.amount(S.cents / 100, S.to.nome);
  });
  root.addEventListener('keydown', e => {
    if (e.key === 'Escape' && scr.classList.contains('sheet-on')) return closeSheet();
    if (S.view !== 'pix' || e.target.matches('input') || okv.classList.contains('on')) return;
    if (/^\d$/.test(e.key)) key(e.key); else if (e.key === 'Backspace') { e.preventDefault(); key('del') }
  });

  cats(); go('inicio', true);
  return {
    go, on: cb, get view() { return S.view },
    setColor(id) { C6.paintCard(mini, id); C6.paintCard(grande, id) },
    setName(n) { grande.querySelector('.card-name').textContent = n; $$('[data-nome1]').forEach(e => e.textContent = n.trim().split(/\s+/)[0] || 'Você') }
  };
})();
