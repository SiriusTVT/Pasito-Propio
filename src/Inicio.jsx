import { montar } from './montar.jsx';
import Pie from './Pie.jsx';
import { useEffect } from 'react';

function Inicio() {
  useEffect(() => {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.instagram.com/embed.js';
    document.body.append(script);
    return () => script.remove();
  }, []);
  return <>
<header className="wrap"><a className="marca" href="#inicio"><span className="brote" aria-hidden="true">❧</span><span>Pasito Propio<small>Stephanía Camacho Guzmán</small></span></a><nav aria-label="Menú principal"><a href="#actividades">En familia</a><a id="clases-magistrales" href="clases-magistrales.html">Clases magistrales</a><a href="#perfil">Sobre Stephanía</a><a href="#actividades-de-campo">Actividades de campo</a><a className="navlibro" href="#relato">Su relato</a></nav></header>
<main id="inicio">
<section className="hero">
<img className="hero-foto" fetchPriority="high" src="portada.webp" width="1600" height="1200" alt="Stephanía junto a un grupo de niños en un salón de clase decorado para Navidad." />
<div className="intro wrap"><div className="kicker">Psicología infantil y educativa</div><h1>Cada niño aprende <em>a su ritmo.</em></h1><p>Un cuento, un juego o una buena pregunta pueden abrir una conversación. Descubre ideas para acompañar a los niños mientras aprenden y expresan lo que sienten.</p><a className="boton" href="#actividades">Explorar actividades</a></div>
</section>
<section className="wrap actividades" id="actividades"><h2>Para probar en familia</h2><p>Elige una actividad y descubre cómo hacerla en casa.</p><div className="tarjetas">
<details><summary><span className="icono" aria-hidden="true">☀</span><strong>El color de mi día</strong><span className="tema">Emociones y dibujo</span></summary><p>Elijan un color que represente cómo se sintieron hoy. Dibujen un momento del día con ese color. Cada persona puede contar la historia de su dibujo o simplemente mostrarlo.</p></details>
<details><summary><span className="icono" aria-hidden="true">✎</span><strong>Un cuento entre dos</strong><span className="tema">Lenguaje e imaginación</span></summary><p>Inventen un personaje y elijan algo que haya perdido. Tú dices la primera frase y el niño añade la siguiente. Si prefiere dibujar lo que pasa, deja que el dibujo guíe tu turno.</p></details>
<details><summary><span className="icono" aria-hidden="true">✿</span><strong>Primero, después y al final</strong><span className="tema">Rutinas y autonomía</span></summary><p>Dibujen tres pasos de una rutina, como preparar la maleta. Mezclen las tarjetas y dejen que el niño las ordene. Pregúntale qué paso le gustaría intentar por su cuenta.</p></details></div></section>
<section id="perfil" className="perfil"><div className="wrap perfilgrid"><div><div className="kicker">Sobre Stephanía</div><h2>Stephanía<br />Camacho Guzmán</h2>
<div className="fotos-perfil">
<a href="stephania-uniforme.webp" aria-label="Ampliar foto: Stephanía con el uniforme azul de Psicología de la Javeriana Cali."><img src="stephania-uniforme.webp" width="1600" height="1554" alt="Stephanía con el uniforme azul de Psicología de la Javeriana Cali." loading="lazy" /></a>
<a href="stephania-retrato.webp" aria-label="Ampliar foto: Stephanía con gafas y blusa blanca."><img src="stephania-retrato.webp" width="1080" height="1440" alt="Stephanía con gafas y blusa blanca." loading="lazy" /></a>
<a href="stephania-columpio.webp" aria-label="Ampliar foto: Stephanía sonriendo en un columpio al aire libre."><img src="stephania-columpio.webp" width="960" height="1280" alt="Stephanía sonriendo en un columpio al aire libre." loading="lazy" /></a>
</div>
<p className="grado">Estudiante de Psicología<br />Pontificia Universidad Javeriana Cali</p><a className="linea" href="https://www.linkedin.com/in/stephania-camacho-668059409/">Ver perfil en LinkedIn</a></div><div><p className="bio">A Stephanía le interesa cómo se siente un niño al aprender, qué le ayuda a participar y cómo respetar sus tiempos. Su formación combina las perspectivas humanista y conductual con un interés por la educación inclusiva.</p><h3>Experiencia con la infancia</h3><p>En septiembre de 2026 inició su práctica de psicología en el Instituto de Niños Ciegos y Sordos, sede Cali. También ha acompañado a niños en su cuidado cotidiano, en el desarrollo de hábitos y en la construcción de rutinas.</p><h3>Habilidades e intereses</h3><p>Destaca la escucha activa, la empatía y la comunicación asertiva. A esto suma la creatividad y la resolución de conflictos. Sus intereses incluyen el desarrollo socioemocional, la orientación psicoeducativa y la psicología organizacional.</p><details className="trayectoria"><summary>Más de su trayectoria</summary><p>Participa en el comité de redes sociales de un grupo estudiantil de la Javeriana Cali. En Comicfest apoyó la organización de eventos y la orientación al público. Como socorrista en CJI SAS adquirió experiencia en prevención y primeros auxilios.</p></details></div></div></section>
<section className="wrap reel" aria-labelledby="reel-titulo">
<h2 id="reel-titulo">Bienvenidos</h2>
<blockquote className="instagram-media" data-instgrm-captioned="" data-instgrm-permalink="https://www.instagram.com/reel/DZKzJtnv1PH/" data-instgrm-version="14">
<a href="https://www.instagram.com/reel/DZKzJtnv1PH/">Ver el reel de @tupsicosteph_ en Instagram</a>
</blockquote>
</section>

<section id="actividades-de-campo" className="campo wrap" aria-labelledby="campo-titulo">
<h2 id="campo-titulo">Actividades de campo</h2>
<div className="campo-grupos"><div><h3>Con niños</h3><figure><a href="juego-con-bloques.webp" aria-label="Ampliar foto: Un niño ensambla bloques de colores en el suelo del aula."><img src="juego-con-bloques.webp" width="1200" height="1600" loading="lazy" alt="Un niño ensambla bloques de colores en el suelo del aula." /></a><figcaption>Juego de construcción con bloques en el aula.</figcaption></figure></div>
<div><h3>Actividades universitarias</h3><div className="campo-campus"><figure><a href="encuentro-javeriana.webp" aria-label="Ampliar foto: Stephanía y un compañero posan con un marco decorado con huellas de manos."><img src="encuentro-javeriana.webp" width="960" height="1280" loading="lazy" alt="Stephanía y un compañero posan con un marco decorado con huellas de manos." /></a><figcaption>Stephanía y un compañero durante una jornada en la Javeriana Cali.</figcaption></figure><figure><a href="jornada-campus.webp" aria-label="Ampliar foto: Estudiantes con camisetas verdes de Psicología durante los Juegos Magis en el campus."><img src="jornada-campus.webp" width="960" height="1280" loading="lazy" alt="Estudiantes con camisetas verdes de Psicología durante los Juegos Magis en el campus." /></a><figcaption>Estudiantes de Psicología en los Juegos Magis, un encuentro entre las distintas carreras de la Javeriana Cali.</figcaption></figure></div></div></div>
</section>
<section className="wrap relato" id="relato"><a className="portada-libro" href="https://editorial.uao.edu.co/gpd-que-hubiera-sido-de.html"><img loading="lazy" width="375" height="536" src="portada-libro.jpg" alt="Portada oficial del libro ¿Qué hubiera sido de…? de la Universidad Autónoma de Occidente" /></a><div><div className="kicker">Escritura y reconocimientos</div><h2>Proceder en la vida mía</h2><p>Antes de iniciar su camino en la psicología, Stephanía ya exploraba cómo poner en palabras las experiencias que nos forman. En este relato reflexiona sobre crecer, afrontar las expectativas de otros y aprender a aceptarse.</p><p>El texto recibió la <strong>primera mención</strong> en la categoría de estudiantes del Programa de Articulación con Educación Media (PAEM). En 2023 apareció en <cite>¿Qué hubiera sido de…?</cite>, del Programa Editorial de la Universidad Autónoma de Occidente.</p><a className="boton" href="https://simehbucket.s3.amazonaws.com/miscfiles/que-hubiera-sido-de_tznpxfdw.pdf#page=95">Leer el relato</a><a className="linea" href="https://editorial.uao.edu.co/gpd-que-hubiera-sido-de.html">Ficha del libro</a></div>
<div className="paginas-relato">
<figure><a href="https://simehbucket.s3.amazonaws.com/miscfiles/que-hubiera-sido-de_tznpxfdw.pdf#page=95" aria-label="Ver la página 95 del libro en PDF"><img src="stephania-pagina-95.webp" width="912" height="1380" loading="lazy" alt="Página 95 del libro con el retrato de Stephanía Camacho Guzmán, su presentación y la distinción «Primera mención»." /></a><figcaption>Primera mención de Stephanía Camacho Guzmán en <cite>¿Qué hubiera sido de…?</cite> <a href="https://simehbucket.s3.amazonaws.com/miscfiles/que-hubiera-sido-de_tznpxfdw.pdf#page=95">Ver página 95 en el PDF</a></figcaption></figure>
<figure><a href="https://simehbucket.s3.amazonaws.com/miscfiles/que-hubiera-sido-de_tznpxfdw.pdf#page=96" aria-label="Ver la página 96 del libro en PDF"><img src="stephania-pagina-96.webp" width="912" height="1380" loading="lazy" alt="Página 96 del PDF con el título y los primeros párrafos de «Proceder en la vida mía»." /></a><figcaption>Inicio del relato <cite>Proceder en la vida mía</cite>. <a href="https://simehbucket.s3.amazonaws.com/miscfiles/que-hubiera-sido-de_tznpxfdw.pdf#page=96">Ver página 96 en el PDF</a></figcaption></figure>
</div></section></main>
<Pie />
  </>;
}

montar(<Inicio />);
