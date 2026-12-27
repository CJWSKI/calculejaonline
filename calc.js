// Funções usadas por todas as calculadoras
const brl = x => (isFinite(x) ? x : 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const num = id => {
  const n = parseFloat(document.getElementById(id).value);
  return isFinite(n) ? n : 0;
};
const put = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
const watch = fn => { document.addEventListener('input', fn); document.addEventListener('change', fn); fn(); };
