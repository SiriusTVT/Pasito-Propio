const temaSolicitado = new URLSearchParams(location.search).get('tema') || '';
const filtros = document.querySelector('.filtros-clases');

if (filtros) {
  const enlaces = [...filtros.querySelectorAll('[data-filtro]')];
  const tema = enlaces.some(enlace => enlace.dataset.filtro === temaSolicitado) ? temaSolicitado : '';
  const clases = [...document.querySelectorAll('.clase-cartel')];

  for (const enlace of enlaces) {
    if (enlace.dataset.filtro === tema) enlace.setAttribute('aria-current', 'true');
    else enlace.removeAttribute('aria-current');
  }
  for (const clase of clases) {
    clase.hidden = Boolean(tema && clase.dataset.tema !== tema);
    if (tema && !clase.hidden) {
      const destino = new URL(clase.href);
      destino.searchParams.set('tema', tema);
      clase.href = destino.href;
    }
  }
  const total = clases.filter(clase => !clase.hidden).length;
  document.querySelector('.resultados-clases').textContent = total === 1 ? '1 clase' : total + ' clases';
  filtros.hidden = false;
} else if (temaSolicitado) {
  for (const enlace of document.querySelectorAll('[data-volver-al-catalogo]')) {
    const destino = new URL(enlace.href);
    destino.searchParams.set('tema', temaSolicitado);
    enlace.href = destino.href;
  }
}
