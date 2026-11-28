# Semana 2 · Búsqueda de oportunidades (Modo Estresor)

## Objetivo de la semana

Partimos de nuestra propia idea, **Kallpa Route AI**: un dispositivo conectado al puerto de diagnóstico del tractocamión que **bloquearía el motor sin internet** cuando un jammer deja ciego al rastreo. Usamos el **Modo Estresor** para atacar la idea antes de enamorarnos de ella: **Perplexity** para datos verificables y **Claude** para romper el consenso.

!!! danger "Problema"
    Cuando un **jammer** interrumpe la comunicación, los sistemas tradicionales de rastreo pierden visibilidad y capacidad de respuesta justo en el momento del robo.

---

## Paso 1 · Auditoría del ecosistema y estrés de la idea

| Prompt | IA | Resultado |
|---|---|---|
| Auditar el ecosistema | Perplexity | Rastreo GPS, monitoreo 24/7 y custodia armada **dependen de la conexión**; el momento del jammer es justo donde todos fallan |
| Estrés profundo | Claude | El supuesto más peligroso es que **bloquear el motor** sea la mejor forma de detener un robo. Arista alternativa: aseguradoras, brokers y transportistas medianos que necesitan **medir y demostrar** qué pasó durante la ceguera |

## Paso 2 · Síntesis de insights

| | Insight |
|---|---|
| **A** (idea original) | El transportista queda indefenso cuando el jammer corta la señal y necesita autonomía dentro de la unidad |
| **B** (arista) | La aseguradora no puede medir el riesgo real porque no hay registro confiable durante la ceguera |

## Paso 3 · Pain-Gain Map

**Segmento:** empresas transportistas, operadores logísticos 3PL/4PL y aseguradoras de carga en corredores de alto riesgo.

| Dolores | | Ganancias |
|---|---|---|
| **D1** Pérdida total de comunicación y control durante el asalto ✅ | | **G1** Autonomía en la unidad para actuar sin internet |
| **D2** Pólizas que suben 30–70 % o cobertura negada para carga de alto valor ⚠️ | | **G2** Menos siniestros para negociar primas más bajas |
| **D3** Los GPS son reactivos: avisan cuando el robo ya ocurrió ✅ | | **G3** Anticipar el riesgo por ruta |

!!! tip "Cruce más fuerte"
    **Dolor:** indefensión total cuando el jammer corta la señal. **Ganancia:** certeza de que el sistema a bordo responde sin depender del centro de monitoreo.

---

## Paso 4 · SCAMPER + Remix + Filtro DVN

### SCAMPER disruptivo (Claude, 14 ideas)

| Letra | Ideas |
|---|---|
| **S** · Sustituir | S1 aerosol marcador forense en vez de bloquear el motor · S2 tag en la carga, no en el camión |
| **C** · Combinar | C1 "notario digital de siniestros" para la aseguradora · C2 botón de pánico biométrico |
| **A** · Adaptar | A1 caja negra controlada por un tercero neutral · A2 telemática de seguros con equipo regalado por la aseguradora |
| **M** · Modificar | M1 chip pasivo casi gratuito con la última posición antes del jammer · M2 defensa colectiva de toda la flota |
| **P** · Poner en otro uso | P1 maquinaria minera y agrícola sin cobertura · P2 tablero de riesgo por tramo para gobiernos |
| **E** · Eliminar | **E1 eliminar el bloqueo de motor: el valor real es la evidencia** · E2 eliminar la app y entregar datos por API |
| **R** · Reordenar | R1 que la aseguradora pague como condición de la póliza · R2 intervenir antes de entrar a la zona de riesgo |

Elegimos **S2, M1, P2 y R1** para el remix. **E1** la guardamos, y terminó siendo la decisión final.

### Remix de ideas

| Remix | Ideas | Concepto |
|---|---|---|
| **Pasaporte de Carga** | S2 + R1 | Tag por pallet que la aseguradora compra para activar la póliza por embarque |
| **Mapa de Riesgo Vivo** | M1 + P2 | Chips baratos que alimentan un tablero de riesgo vial para gobiernos |
| **Prima que se Paga Sola** | R1 + S2 + P2 | Tag pagado por la aseguradora cuyos datos también se venden al gobierno |

### Filtro DVN

| Concepto | Deseable | Novedoso | Viable | Veredicto |
|---|:-:|:-:|:-:|---|
| Pasaporte de Carga | ⚠️ | ⚠️ | ⚠️ | Refinar antes (pasa al Paso 5) |
| Mapa de Riesgo Vivo | ❌ | ⚠️ | ❌ | Descartar |
| Prima que se Paga Sola | ⚠️ | ✅ | ❌ | Descartar |

---

## Paso 5 · Validación preliminar de deseabilidad

Comparamos la idea original (**A · Kallpa**) contra el mejor remix (**B · Pasaporte de Carga**) con las 5 señales.

| Señal | A · Kallpa | B · Pasaporte de Carga |
|---|---|---|
| Ya pagan por soluciones imperfectas | ✅ GPS de $220 a $2,200/mes; custodias de $25,000–$45,000 | ⚠️ Gastan en GPS y RFID, no en tags por pallet |
| Comunidades activas | ⚠️ Publicaciones dispersas | ❌ No se encontró |
| Frecuencia | ✅ Más de 15,000 robos en 2024 (≈ 60 al día) | ⚠️ No medida |
| Costo observable | ✅ Más de $7,000 millones al año (AMESIS) | ⚠️ No se separa |
| Workarounds | ✅ GPS en caja, señuelos, custodia | ✅ Rastreo por capas y RFID |
| **Total** | **4 ✅ · 1 ⚠️** | **1 ✅ · 3 ⚠️ · 1 ❌** |

**Diagnóstico (Claude):** deseabilidad alta para A y baja para B. El riesgo de A es que "ya existe" (hay rastreadores con paro de motor desde 2017); el de B es más grave: **no hay dolor real**.

**Hipótesis para las entrevistas:**

- **A-H1:** las flotas medianas viven al menos un evento de jammer al mes y pagarían $500–$1,500 al mes por unidad.
- **A-H2:** prefieren intervención local autónoma sobre GPS en caja + monitoreo + custodia.
- **B-H1/B-H2:** las aseguradoras tienen disputas por falta de evidencia y preferirían un registro que el asegurado no pueda manipular.

## Paso 6 · Criterios de selección

| Criterio | A · Kallpa | B · Pasaporte de Carga |
|---|---|---|
| Pasión | ✅ Un familiar de un integrante sufrió un robo de carga | ✅ Reto de una PCB compacta |
| Habilidad | ❌ Intervenir el bus J1939 con el camión en movimiento es demasiado riesgo para 6 meses | ⚠️ Optimización energética extrema |
| Mercado | ✅ 4 de 5 señales | ❌ 1 de 5 |
| **Resultado** | **2 de 3 → ajustar** | **2 de 3 → ajustar** |

## Paso 7 · Decisión

!!! success "Oportunidad elegida"
    **Kallpa Route AI ajustada:** el hardware solo **lee el bus y procesa localmente**; se **elimina el actuador de paro de motor** (idea E1). El dolor está confirmado (4 de 5 señales) y es más seguro alertar y registrar que educar a un mercado asegurador que hoy no busca tags por pallet. La arista de las aseguradoras queda como modelo de ingresos a explorar. En la semana 3 el concepto tomó el nombre **Nervik**.

## Conclusión

El Modo Estresor hizo su trabajo: la idea sobrevivió, pero sin su parte más riesgosa. Lo que el mercado compra es **evidencia y respuesta durante la ceguera**, no el bloqueo del motor. La pregunta que queda abierta: **¿pagaría la aseguradora por esa evidencia?**
