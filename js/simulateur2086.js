document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('sim-form');
  const results = document.getElementById('sim-results');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const prixCession     = parseFloat(document.getElementById('prix-cession').value);
    const prixAcquisition = parseFloat(document.getElementById('prix-acquisition').value);
    const valeurPortefeuille = parseFloat(document.getElementById('valeur-portefeuille').value);

    if (isNaN(prixCession) || isNaN(prixAcquisition) || isNaN(valeurPortefeuille) || valeurPortefeuille <= 0) {
      alert('Veuillez remplir tous les champs correctement.');
      return;
    }

    // Formule 2086 : proportion cédée × prix total d'acquisition
    const fractionCedee = prixCession / valeurPortefeuille;
    const coutAcquisitionAffecte = prixAcquisition * fractionCedee;
    const plusValue = prixCession - coutAcquisitionAffecte;
    const impot = Math.max(0, plusValue * 0.30);

    const fmt = (n) => n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
    const fmtPct = (n) => (n * 100).toFixed(2) + '%';

    document.getElementById('res-fraction').textContent   = fmtPct(fractionCedee);
    document.getElementById('res-cout-affecte').textContent = fmt(coutAcquisitionAffecte);
    document.getElementById('res-plus-value').textContent  = fmt(plusValue);
    document.getElementById('res-impot').textContent       = fmt(impot);

    const pvEl = document.getElementById('res-plus-value');
    pvEl.className = 'value ' + (plusValue >= 0 ? 'positive' : 'negative');

    results.style.display = 'block';
    results.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  // Reset
  const resetBtn = document.getElementById('sim-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      results.style.display = 'none';
    });
  }
});
