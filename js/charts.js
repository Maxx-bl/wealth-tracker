function initLineChart(ctx) {
  const labels = ['Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc', 'Jan', 'Fév', 'Mar', 'Avr', 'Mai'];
  const data = [98400, 102300, 99100, 107800, 111200, 109500, 115600, 118900, 114200, 121400, 124700, 127430];

  const gradient = ctx.createLinearGradient(0, 0, 0, 220);
  gradient.addColorStop(0, 'rgba(181,135,74,0.28)');
  gradient.addColorStop(1, 'rgba(181,135,74,0)');

  return new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        data,
        borderColor: '#b5874a',
        borderWidth: 2.5,
        backgroundColor: gradient,
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 5,
        pointHoverBackgroundColor: '#b5874a',
        pointHoverBorderColor: '#ede5d8',
        pointHoverBorderWidth: 2,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#ede5d8',
          borderColor: '#cbc2b2',
          borderWidth: 1,
          titleColor: '#7a6a52',
          bodyColor: '#2c1f10',
          bodyFont: { weight: '600', size: 14 },
          padding: 12,
          callbacks: {
            label: (ctx) => `  €${ctx.parsed.y.toLocaleString('fr-FR')}`,
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: { color: '#a09078', font: { size: 11 } }
        },
        y: {
          grid: { color: '#dbd2c3' },
          border: { display: false, dash: [4, 4] },
          ticks: {
            color: '#a09078',
            font: { size: 11 },
            callback: (v) => '€' + (v / 1000).toFixed(0) + 'k'
          }
        }
      }
    }
  });
}

function initDonutChart(ctx) {
  return new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Actions', 'Crypto', 'Cash', 'Immo'],
      datasets: [{
        data: [40, 35, 15, 10],
        backgroundColor: ['#8badd4', '#c9a46a', '#a89878', '#8ab896'],
        borderWidth: 3,
        borderColor: '#ede5d8',
        hoverOffset: 6,
      }]
    },
    options: {
      responsive: true,
      cutout: '72%',
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#ede5d8',
          borderColor: '#cbc2b2',
          borderWidth: 1,
          titleColor: '#7a6a52',
          bodyColor: '#2c1f10',
          bodyFont: { weight: '600' },
          padding: 12,
          callbacks: {
            label: (ctx) => `  ${ctx.label} : ${ctx.parsed}%`
          }
        }
      }
    }
  });
}
