---
title: Inicio
hide:
  - navigation
  - toc
---

<div class="nv-hero">
  <div>
    <span class="nv-eyebrow">Proyecto de Ingeniería IV · IBERO Puebla</span>
    <h1>Mauro David<br><span class="nv-hl">Sánchez Arenas</span></h1>
    <p class="nv-lead">Ingeniería Mecatrónica. Aquí documento, semana a semana, cómo construimos <strong>Nervik</strong>: el equipo que sigue registrando lo que le pasa a un tractocamión cuando un inhibidor apaga el GPS y la red.</p>
    <div class="nv-actions">
      <a class="md-button md-button--primary" href="proyecto-final/">Ver el proyecto final →</a>
      <a class="md-button" href="#ruta-del-proyecto">Recorrer las semanas</a>
    </div>
  </div>
  <div class="nv-radar" aria-hidden="true">
    <svg viewBox="0 0 200 200">
      <defs>
        <linearGradient id="nv-sweep" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f59e0b" stop-opacity="0.45"/>
          <stop offset="1" stop-color="#f59e0b" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <circle class="ring" cx="100" cy="100" r="30"/>
      <circle class="ring" cx="100" cy="100" r="60"/>
      <circle class="ring" cx="100" cy="100" r="90"/>
      <line class="ring" x1="10" y1="100" x2="190" y2="100"/>
      <line class="ring" x1="100" y1="10" x2="100" y2="190"/>
      <circle class="pulse" cx="100" cy="100" r="90"/>
      <circle class="pulse" cx="100" cy="100" r="90"/>
      <g class="sweep"><path d="M100 100 L100 10 A90 90 0 0 1 163.6 36.4 Z" fill="url(#nv-sweep)"/></g>
      <g>
        <circle class="sat" cx="58" cy="40" r="3.5"/>
        <circle class="sat" cx="150" cy="52" r="3.5"/>
        <circle class="sat" cx="172" cy="118" r="3.5"/>
        <circle class="sat" cx="132" cy="168" r="3.5"/>
        <circle class="sat" cx="62" cy="160" r="3.5"/>
        <circle class="sat" cx="30" cy="96" r="3.5"/>
        <circle class="sat" cx="118" cy="66" r="3.5"/>
        <circle class="sat" cx="76" cy="122" r="3.5"/>
      </g>
      <circle class="core-ring" cx="100" cy="100" r="16"/>
      <circle class="core" cx="100" cy="100" r="7"/>
    </svg>
    <div class="nv-log">
      <div class="nv-log__head"><span>Expediente N-2026-0014</span><span>ECO-14</span></div>
      <div class="nv-log__lines" data-lines='["02:13:50  última posición válida · km 92","02:14:07  caída simultánea en 14 satélites","02:14:20  red celular perdida · alerta en cabina","02:16:41  parada no programada · freno aplicado","02:31:55  expediente sellado y firmado ✓"]'></div>
    </div>
  </div>
</div>

<div class="nv-marquee" aria-hidden="true">
  <div class="nv-marquee__track">
    <span>SCAMPER</span><span>Modo Estresor</span><span>Pain-Gain Map</span><span>Vigilancia tecnológica</span><span>40 entrevistas</span><span>TAM · SAM · SOM</span><span>Blue Ocean</span><span>PDS</span><span>Edge AI</span><span>Matriz de Pugh</span><span>BOM</span><span>VPN · TIR</span><span>DFM</span><span>Pitch</span>
    <span>SCAMPER</span><span>Modo Estresor</span><span>Pain-Gain Map</span><span>Vigilancia tecnológica</span><span>40 entrevistas</span><span>TAM · SAM · SOM</span><span>Blue Ocean</span><span>PDS</span><span>Edge AI</span><span>Matriz de Pugh</span><span>BOM</span><span>VPN · TIR</span><span>DFM</span><span>Pitch</span>
  </div>
</div>

<div class="nv-stats">
  <div class="nv-stat nv-reveal"><strong data-count="9">9</strong><span class="nv-stat__label">semanas documentadas</span></div>
  <div class="nv-stat nv-reveal"><strong data-count="40">40</strong><span class="nv-stat__label">entrevistas de campo</span></div>
  <div class="nv-stat nv-reveal"><strong data-count="56">56</strong><span class="nv-stat__label">requisitos en la PDS</span></div>
  <div class="nv-stat nv-reveal"><strong data-count="46023">46,023</strong><span class="nv-stat__label">tractocamiones en el mercado alcanzable</span></div>
</div>

## Sobre mí

<div class="nv-about nv-reveal" markdown>
<div markdown>:material-account:{ .lg } <span><small>Nombre</small>Mauro David Sánchez Arenas</span></div>
<div markdown>:material-cog:{ .lg } <span><small>Carrera</small>Ingeniería Mecatrónica</span></div>
<div markdown>:material-school:{ .lg } <span><small>Universidad</small>Universidad Iberoamericana Puebla</span></div>
<div markdown>:material-email:{ .lg } <span><small>Correo</small>[202209@iberopuebla.mx](mailto:202209@iberopuebla.mx)</span></div>
<div markdown>:material-account-group:{ .lg } <span><small>Equipo 2</small>Andrik, Juan Pablo y Mauro</span></div>
</div>

## El proyecto: Nervik

!!! abstract "Nervik en una línea"
    Una cuña que se conecta al puerto **J1939** del tractocamión y solo escucha: **reconoce el ataque con inhibidor** aunque no haya GPS ni red, enciende la alerta en cabina y guarda un **expediente firmado** que la aseguradora puede comprobar.

## Ruta del proyecto

<div class="nv-route" markdown>

<div class="nv-stop nv-reveal" data-week="01" markdown><a class="nv-stop__card nv-glow" href="semanas/semana1/"><span class="nv-stop__top" markdown="span">:material-lightbulb-on-outline:{ .lg } <span class="nv-stop__kicker">Semana 1</span></span><span class="nv-stop__title">Introducción y SCAMPER</span><span class="nv-stop__text">Syllabus firmado, ejercicio de prompting y SCAMPER aplicado a un rastreador GPS.</span><span class="nv-stop__go">Ver semana →</span></a></div>

<div class="nv-stop nv-reveal" data-week="02" markdown><a class="nv-stop__card nv-glow" href="semanas/semana2/"><span class="nv-stop__top" markdown="span">:material-compass-outline:{ .lg } <span class="nv-stop__kicker">Semana 2</span></span><span class="nv-stop__title">Búsqueda de oportunidades</span><span class="nv-stop__text">Modo Estresor, Pain-Gain Map, remix de ideas y el paso de Kallpa a Nervik.</span><span class="nv-stop__go">Ver semana →</span></a></div>

<div class="nv-stop nv-reveal" data-week="03" markdown><a class="nv-stop__card nv-glow" href="semanas/semana3/"><span class="nv-stop__top" markdown="span">:material-shield-lock-outline:{ .lg } <span class="nv-stop__kicker">Semana 3</span></span><span class="nv-stop__title">Propiedad intelectual y marca</span><span class="nv-stop__text">Marca Nervik, 5 patentes analizadas y 40 entrevistas por red familiar.</span><span class="nv-stop__go">Ver semana →</span></a></div>

<div class="nv-stop nv-reveal" data-week="04" markdown><a class="nv-stop__card nv-glow" href="semanas/semana4/"><span class="nv-stop__top" markdown="span">:material-chart-line:{ .lg } <span class="nv-stop__kicker">Semana 4</span></span><span class="nv-stop__title">Mercado y propuesta de valor</span><span class="nv-stop__text">Segmento en 4 capas, TAM/SAM/SOM, Blue Ocean y propuesta de valor.</span><span class="nv-stop__go">Ver semana →</span></a></div>

<div class="nv-stop nv-reveal" data-week="05" markdown><a class="nv-stop__card nv-glow" href="semanas/semana5/"><span class="nv-stop__top" markdown="span">:material-clipboard-list-outline:{ .lg } <span class="nv-stop__kicker">Semana 5</span></span><span class="nv-stop__title">PDS y arquitectura</span><span class="nv-stop__text">56 requisitos verificables, IA en el borde y arquitectura de 7 módulos.</span><span class="nv-stop__go">Ver semana →</span></a></div>

<div class="nv-stop nv-reveal" data-week="06" markdown><a class="nv-stop__card nv-glow" href="semanas/semana6/"><span class="nv-stop__top" markdown="span">:material-pencil-ruler:{ .lg } <span class="nv-stop__kicker">Semana 6</span></span><span class="nv-stop__title">Concepto de diseño</span><span class="nv-stop__text">Tabla morfológica, matriz de Pugh y la Cuña Guardián.</span><span class="nv-stop__go">Ver semana →</span></a></div>

<div class="nv-stop nv-reveal" data-week="07" markdown><a class="nv-stop__card nv-glow" href="semanas/semana7/"><span class="nv-stop__top" markdown="span">:material-cash-multiple:{ .lg } <span class="nv-stop__kicker">Semana 7</span></span><span class="nv-stop__title">Viabilidad técnica y económica</span><span class="nv-stop__text">BOM cotizado, costo de la IA, VPN y flujo de caja a 36 meses.</span><span class="nv-stop__go">Ver semana →</span></a></div>

<div class="nv-stop nv-reveal" data-week="08" markdown><a class="nv-stop__card nv-glow" href="semanas/semana8/"><span class="nv-stop__top" markdown="span">:material-factory:{ .lg } <span class="nv-stop__kicker">Semana 8</span></span><span class="nv-stop__title">Revisión DFM y prototipo</span><span class="nv-stop__text">Plan de prototipado, tres escenarios de BOM y página de aterrizaje.</span><span class="nv-stop__go">Ver semana →</span></a></div>

<div class="nv-stop nv-reveal" data-week="09" markdown><a class="nv-stop__card nv-glow" href="semanas/semana9/"><span class="nv-stop__top" markdown="span">:material-presentation:{ .lg } <span class="nv-stop__kicker">Semana 9</span></span><span class="nv-stop__title">Integración, go-to-market y pitch</span><span class="nv-stop__text">Economía unitaria, pitch de 3 minutos y demo de 7 minutos.</span><span class="nv-stop__go">Ver semana →</span></a></div>

</div>

## Syllabus

Plan de estudios y lineamientos de la materia, firmado:

[:material-file-pdf-box: Descargar Syllabus de la materia](archivos/2026_Syllabus_Proyecto_Ingeniería_IV_MDSA.pdf){ .md-button }
