# Proyecto final: Nervik

!!! abstract "Concepto"
    **Nervik** es una cuña de 9 × 6 cm que se conecta al puerto de diagnóstico **J1939** (conector Deutsch de 9 pines) del tractocamión y **solo escucha**. Cuando un inhibidor apaga el GPS y la red, reconoce el ataque dentro del camión, enciende la alerta en cabina y guarda un **expediente firmado** que la aseguradora puede comprobar. Al volver la señal, avisa a la central.

    *"Cuando el jammer apaga todo, Nervik sigue contando lo que pasó."*

[:material-book-open-variant: Memoria completa del proyecto (sitio del equipo)](https://andrik-09.github.io/Nervik/web/proyecto-final.html){ .md-button .md-button--primary }

La memoria de 22 secciones y sus anexos (BOM completo, modelo financiero, datos crudos y bibliografía) se publica en el sitio del equipo. Aquí dejo el resumen y cómo llegamos a él semana a semana.

---

## Resumen

| | |
|---|---|
| **Equipo** | Equipo 2: Andrik Pérez Luna, Juan Pablo y Mauro David Sánchez Arenas |
| **Problema** | Robo de carga con inhibidores: durante el ataque el GPS, la central y el paro de motor quedan inútiles, y después la aseguradora sospecha del chofer |
| **Cliente** | Flotas de 10 a 100 camiones con carga de valor en corredores de riesgo (México–Puebla–Veracruz, Puebla–Oaxaca, Bajío) |
| **Precio** | $1,800 por unidad instalada + $300 al mes |
| **Costo del hardware** | $2,059 por unidad a 100 unidades (DFM-A) |
| **Mercado alcanzable** | 46,023 tractocamiones · ≈ $166 M al año |
| **Economía por cliente** | LTV ÷ inversión de 8.9 · se recupera en 3.8 meses |
| **Negocio completo** | VPN a 12 meses −$458,058 · a 36 meses +$962,058 · hacen falta ≈ $480,000 antes del mes 14 |
| **Evidencia de campo** | 40 entrevistas: 35 de 40 prefieren evidencia sobre paro de motor; mediana de pago $210 al mes |
| **Estado** | App, API y firmware funcionan juntos en simulación; prototipo físico en protoboard |

## Cómo llegamos aquí

| Semana | Decisión |
|---|---|
| [1](semanas/semana1.md) | Área elegida: robo al autotransporte de carga |
| [2](semanas/semana2.md) | De Kallpa Route AI a una idea **sin paro de motor**: el valor está en la evidencia |
| [3](semanas/semana3.md) | Marca **Nervik**, FTO media y 40 entrevistas por red familiar |
| [4](semanas/semana4.md) | Segmento, TAM/SAM/SOM, Blue Ocean y propuesta de valor |
| [5](semanas/semana5.md) | PDS de 56 requisitos, IA en el borde y J1939 en lugar de OBD-II |
| [6](semanas/semana6.md) | Concepto ganador: **Cuña Guardián** |
| [7](semanas/semana7.md) | Hardware + suscripción; el negocio se paga en tres años |
| [8](semanas/semana8.md) | Revisión DFM, plan de prototipado y página de aterrizaje |
| [9](semanas/semana9.md) | Economía unitaria, pitch de 3 minutos y demo de 7 minutos |
