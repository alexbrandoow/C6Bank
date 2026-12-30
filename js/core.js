/* Peças compartilhadas: cores, cartão, ícones e formatação de valores */
const C6 = {
  FX: { USD: 5.40, EUR: 6.30 },   // cotações ilustrativas: ligar à cotação real do C6 antes de publicar
  SPREAD: 0.0075,
  colors: [
    { id: 'pink',    nome: 'Pink',       c: '#f08fb4', t: 'ink' },
    { id: 'amarelo', nome: 'Amarelo',    c: '#ffce2e', t: 'ink' },
    { id: 'ceu',     nome: 'Azul claro', c: '#8cc4ea', t: 'ink' },
    { id: 'sunset',  nome: 'Sunset',     c: '#f2744b', t: 'ink' },
    { id: 'boreal',  nome: 'Boreal',     c: '#1f5a48', t: 'marble' },
    { id: 'vinho',   nome: 'Vinho',      c: '#6e2f42', t: 'marble' },
    { id: 'azul',    nome: 'Azul',       c: '#183852', t: 'marble' },
    { id: 'prata',   nome: 'Prata',      c: '#c9ccd1', t: 'ink' },
    { id: 'branco',  nome: 'Branco',     c: '#fbfbfb', t: 'ink' }
  ],
  carbon: { id: 'carbon', nome: 'Carbon', c: '#121212', t: 'marble' },
  hex: { ink: '#121212', marble: '#fbfbfb' },
  color(id) { return id === 'carbon' ? this.carbon : this.colors.find(x => x.id === id) },

  paintCard(el, id) {
    const k = this.color(id);
    el.dataset.color = id;
    el.style.setProperty('--c', k.c);
    el.style.setProperty('--t', this.hex[k.t]);
    if (id === 'carbon') { el.style.setProperty('--g', '.18'); el.style.setProperty('--m1', '#6d6d6d'); el.style.setProperty('--m2', '#c9ccd1') }
  },
  card(id, nome = '') {
    const el = document.createElement('div');
    el.className = 'card';
    el.innerHTML = `<span class="card-label">${id === 'carbon' ? 'Carbon' : 'C6 Bank'}</span><i class="card-chip"></i>
      <svg class="card-nfc" viewBox="0 0 26 30" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M3 10c2 3 2 7 0 10M10 6c4 5 4 13 0 18M17 2c6 8 6 18 0 26"/></svg>
      <span class="card-name"></span><i class="card-mc"></i><svg class="card-logo"><use href="#c6"/></svg><i class="card-shine"></i>`;
    el.querySelector('.card-name').textContent = nome;
    this.paintCard(el, id);
    return el;
  },

  money(v, cur = 'BRL') {
    const s = Math.abs(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return ({ BRL: 'R$ ', USD: 'US$ ', EUR: '€ ' })[cur] + s;
  },
  /* reais para moeda estrangeira, já com spread */
  buy(brl, cur) { return brl / (this.FX[cur] * (1 + this.SPREAD)) },
  sell(v, cur) { return v * this.FX[cur] * (1 - this.SPREAD) },

  icons: {
    scan: 'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M8 9v6M11 9v6M14 9v6M16.5 9v6',
    swap: 'M7 7h13M17 4l3 3-3 3M17 17H4M7 14l-3 3 3 3', shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4', dots: 'M5 12h.01M12 12h.01M19 12h.01',
    home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', card: 'M6 3h12v18H6zM14 7v3', chart: 'M4 4h16v16H4zM8 14l3-3 2 2 4-4',
    eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6', bell: 'M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20h4',
    back: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', down: 'M12 4v14M6 12l6 6 6-6', bag: 'M5 8h14l1 12H4zM9 8a3 3 0 0 1 6 0',
    cup: 'M5 8h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10h2a2 2 0 0 1 0 5h-2', plane: 'M3 13l18-8-7 16-3-6z', del: 'M9 5h12v14H9l-6-7zM12 9l6 6M18 9l-6 6',
    lock: 'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3', check: 'M5 13l5 5 9-11', send: 'M12 20V5M6 11l6-6 6 6'
  },
  icon(n, s = 24) {
    return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n === 'dots' ? 2.6 : 1.6}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${this.icons[n]}"/></svg>`;
  }
};
