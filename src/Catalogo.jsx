import { montar } from './montar.jsx';
import Pie from './Pie.jsx';

function Catalogo() {
  const tema = new URLSearchParams(location.search).get('tema');
  const filtrado = ['juego', 'lenguaje', 'emociones'].includes(tema);
  return <>
<header className="wrap"><a className="marca" href="index.html#inicio"><span className="brote" aria-hidden="true">❧</span><span>Pasito Propio<small>Stephanía Camacho Guzmán</small></span></a><nav aria-label="Menú principal"><a href="index.html#actividades">En familia</a><a aria-current="page" href="clases-magistrales.html">Clases magistrales</a><a href="index.html#perfil">Sobre Stephanía</a><a href="index.html#actividades-de-campo">Actividades de campo</a><a className="navlibro" href="index.html#relato">Su relato</a></nav></header>
<main id="inicio" className="catalogo biblioteca"><div className="wrap">
<p className="kicker">Psicología educativa</p><h1>Clases magistrales</h1>
<p>Explora las clases por tema. Cada una incluye tres lecciones con ideas para llevar al aula o probar en familia.</p>
<nav className="filtros-clases" aria-label="Filtrar clases por tema">
<a data-filtro="" aria-current={(!filtrado) ? 'true' : undefined} href="clases-magistrales.html">Todas</a>
<a data-filtro="juego" aria-current={(tema === 'juego') ? 'true' : undefined} href="?tema=juego">Juego y aprendizaje</a>
<a data-filtro="lenguaje" aria-current={(tema === 'lenguaje') ? 'true' : undefined} href="?tema=lenguaje">Lenguaje y lectoescritura</a>
<a data-filtro="emociones" aria-current={(tema === 'emociones') ? 'true' : undefined} href="?tema=emociones">Educación socioemocional</a>
</nav>
<p className="resultados-clases" role="status" aria-live="polite">{filtrado ? '1 clase' : '3 clases'}</p>
<div className="carteles"><a className="clase-cartel" data-tema="juego" hidden={filtrado && tema !== 'juego'} href={'clase-aprender-con-bloques.html' + (filtrado ? '?tema=' + tema : '')}>
<img src="juego-con-bloques.webp" alt="" loading="lazy" /><div><span>Juego y aprendizaje</span><h2>Aprender con las manos</h2><small>Abrir clase</small></div></a>
<a className="clase-cartel" data-tema="lenguaje" hidden={filtrado && tema !== 'lenguaje'} href={'clase-leer-en-compania.html' + (filtrado ? '?tema=' + tema : '')}>
<img src="proceder-en-la-vida-mia.webp" alt="" loading="lazy" /><div><span>Lenguaje y lectoescritura</span><h2>Un cuento, dos voces</h2><small>Abrir clase</small></div></a>
<a className="clase-cartel" data-tema="emociones" hidden={filtrado && tema !== 'emociones'} href={'clase-palabras-para-las-emociones.html' + (filtrado ? '?tema=' + tema : '')}>
<img src="portada.webp" alt="" loading="lazy" /><div><span>Educación socioemocional</span><h2>Palabras para lo que siento</h2><small>Abrir clase</small></div></a></div>
</div></main>
<Pie />
  </>;
}

montar(<Catalogo />);
