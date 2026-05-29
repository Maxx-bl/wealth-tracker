const assets = [
  { ticker: 'BTC',  name: 'Bitcoin',          type: 'crypto', qty: 0.82,  price: 58420,  avgBuy: 34200,  icon: '₿', color: '#c9a46a' },
  { ticker: 'ETH',  name: 'Ethereum',          type: 'crypto', qty: 4.5,   price: 3120,   avgBuy: 1850,   icon: 'Ξ', color: '#9a8ec4' },
  { ticker: 'AAPL', name: 'Apple Inc.',         type: 'stock',  qty: 25,    price: 189.5,  avgBuy: 152.3,  icon: 'A', color: '#8badd4' },
  { ticker: 'MSFT', name: 'Microsoft Corp.',    type: 'stock',  qty: 15,    price: 415.2,  avgBuy: 310.0,  icon: 'M', color: '#7ab8a8' },
  { ticker: 'IWDA', name: 'iShares MSCI World', type: 'etf',    qty: 80,    price: 98.4,   avgBuy: 76.5,   icon: 'W', color: '#8ab896' },
  { ticker: 'EUR',  name: 'Liquidités',         type: 'cash',   qty: 19110, price: 1,      avgBuy: 1,      icon: '€', color: '#a89878' },
];

function formatEur(n) {
  return '€' + n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatPct(n) {
  const sign = n >= 0 ? '+' : '';
  return sign + n.toFixed(2) + '%';
}

function renderTable() {
  const tbody = document.getElementById('assets-tbody');
  if (!tbody) return;

  tbody.innerHTML = assets.map(a => {
    const value   = a.qty * a.price;
    const cost    = a.qty * a.avgBuy;
    const pnl     = value - cost;
    const pnlPct  = ((a.price - a.avgBuy) / a.avgBuy) * 100;
    const isUp    = pnl >= 0;

    const badgeClass = { crypto: 'badge-crypto', stock: 'badge-stock', cash: 'badge-cash', etf: 'badge-etf' }[a.type];
    const typeLabel  = { crypto: 'Crypto', stock: 'Action', cash: 'Cash', etf: 'ETF' }[a.type];

    return `
      <tr>
        <td>
          <div class="asset-name">
            <div class="asset-icon" style="background:${a.color}22;color:${a.color}">${a.icon}</div>
            <div>
              <div class="asset-ticker">${a.ticker}</div>
              <div class="asset-fullname">${a.name}</div>
            </div>
          </div>
        </td>
        <td><span class="badge ${badgeClass}">${typeLabel}</span></td>
        <td>${a.qty.toLocaleString('fr-FR')}</td>
        <td>${formatEur(a.price)}</td>
        <td style="font-weight:600">${formatEur(value)}</td>
        <td class="${isUp ? 'positive' : 'negative'}">${formatEur(pnl)}<br><small>${formatPct(pnlPct)}</small></td>
      </tr>
    `;
  }).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderTable();

  const lineCtx = document.getElementById('line-chart');
  const donutCtx = document.getElementById('donut-chart');

  if (lineCtx && donutCtx) {
    initLineChart(lineCtx.getContext('2d'));
    initDonutChart(donutCtx.getContext('2d'));
  }
});
