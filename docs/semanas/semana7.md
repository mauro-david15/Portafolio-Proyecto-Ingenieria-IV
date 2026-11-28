# Semana 7 · Viabilidad técnica y económica

## Objetivo de la semana

Responder si **el negocio cierra**. La pertinencia la vimos en las semanas 2 a 4 y la factibilidad en la 5 y la 6; ahora toca la **viabilidad**: cuánto cuesta fabricar Nervik, cuánto cuesta la IA, a qué precio venderlo, cuántas unidades necesitamos para el punto de equilibrio y si el VPN es positivo. Todo se construyó en una hoja de cálculo con fórmulas visibles.

| Pregunta de cierre | Respuesta |
|---|---|
| ¿Costo unitario real a 10 unidades? | **$2,662 MXN** ($2,095 a 100 unidades) |
| ¿Modelo de ingresos y desafío de diseño? | **Hardware + suscripción**; el expediente firmado solo existe dentro de la suscripción, para que su valor sea visible |
| ¿Costo mensual de la IA por usuario? | **$0.29 MXN** por unidad al mes |
| ¿VPN a 12 meses positivo? | ❌ **No: −$458,058** (15 %). A 36 meses: **+$962,058** |

---

## Bloque 1 · Pertinencia, factibilidad y viabilidad

| Dimensión | Análisis |
|---|---|
| **Económica** | Bloques 2 a 5 |
| **Operativa** | Con PCBA de JLCPCB y un fixture de prueba, el ensamble toma ~15 min por unidad: manejable para 100 unidades al año |
| **Legal** | No emite interferencia ni actúa sobre el vehículo. Necesita módem homologado por el IFT, cumplir la ley de datos personales y, si el registro se usa como evidencia, criterios compatibles con la NOM-151 |

---

## Bloque 2 · Modelo de ingresos

### Benchmarking (Perplexity)

| Empresa | Modelo de ingresos | Precio | Fricción / otros pagadores |
|---|---|---|---|
| **Motive** | Suscripción por vehículo al mes, hardware incluido, contrato anual | ≈ US$35/mes | Precio oculto, contrato de 12 meses / aseguradoras, brokers |
| **Geotab** | Hardware vendido o prestado + SaaS; contratos de 3 años | US$80–120 + US$30–40/mes | Configuración compleja / integradores |
| **Detecta Security** (custodia) | Por servicio o ruta | $8,000–$45,000 por ruta | Costo por viaje / la aseguradora puede exigirla |

??? note "Momentos de fricción y otros stakeholders (detalle)"

    **Motive:** precio no transparente; contrato anual mínimo; migrar de otro GPS implica recablear y capacitar; vende eficiencia general y no queda claro si protege *durante* el bloqueo.

    **Geotab:** precio opaco; contrato de 3 años; configuración compleja (hardware, sensores IOX, reglas) para flotas sin personal técnico.

    **Detecta Security:** el costo por viaje se acumula; el precio se negocia caso por caso; coordinar custodios y horarios agrega fricción.

    **Otros stakeholders en los tres casos:** aseguradoras, brokers de seguros y dueños de la carga (shippers).

![Benchmarking complementario: Samsara, Geotab y rastreo GPS convencional](../recursos/imgs/semana7/benchmarking-ingresos.png)

**Modelo predominante:** hardware + suscripción por vehículo al mes. Cobrar por camión es fácil de presupuestar, genera ingreso recurrente y crea barrera de salida. La custodia cobra por ruta porque su costo es humano.

!!! tip "Stakeholder no cobrado: la aseguradora de carga"
    Exige GPS, monitoreo y custodia, y absorbe pérdidas de más de **$7,000 millones al año**, pero nadie le cobra por evidencia. Podría pagar una cuota por póliza o por unidad equipada a cambio de menos siniestros y expedientes verificables.

### Modelo elegido para Nervik

**$1,800 por unidad instalada + $300 al mes** (app, conectividad, expedientes y reporte para la aseguradora).

---

## Bloque 3 · Costos

### BOM cotizado

Cotizamos la arquitectura de la **PDS** (no el BOM preliminar de la semana 5) en fuentes reales el 30 de octubre de 2026, con tipo de cambio de **$18.65** (FIX de Banxico, 27 de octubre).

| Componente | Especificación | USD a 100 u | Fuente | Estado |
|---|---|---:|---|:-:|
| Microcontrolador | RP2040, Cortex-M0+ a 133 MHz, 264 kB | 0.76 | LCSC C2040 | ✅ |
| Controlador CAN | MCP2515 | 1.05 | LCSC C12368 | ✅ |
| Transceptor CAN aislado | ISO1042 | 1.60 | LCSC C2672259 | ✅ |
| IMU | LSM6DSOX ±16 g | 1.66 | LCSC C481766 | ✅ |
| Módem | Quectel BG95-M3 (LTE-M/NB + 2G) | 19.91 | Mouser vía Findchips | ✅ |
| GNSS | Quectel LC76G | 5.48 | Avnet | ✅ |
| Cable J1939 | Y Deutsch de 9 pines | 7.68 | Alibaba (MOQ 100) | ✅ |
| SIM IoT | 1NCE, 10 años, 500 MB | 16.00 | Lista de precios 1NCE | ✅ |
| Resto | Flash, energía, batería, LED, pasivos, antenas | ≈ 9.98 | LCSC / proveedores | 🟡 Estimado |

### Costo unitario del hardware (100 unidades)

| Concepto | MXN |
|---|---:|
| BOM puesto en México | $1,375 |
| PCB + PCBA + envío | $73 |
| Carcasa | $45 |
| Ensamble y prueba | $30 |
| Overhead (15 %) | $228 |
| Contingencias (25 % del BOM) | $344 |
| **Total por unidad** | **$2,095** |

!!! warning "Alertas del BOM"
    - Los **componentes ($754 a 100 piezas) exceden en $104** el requisito C-01 de la PDS ($650).
    - El **módem es el 49 %** del costo de componentes.
    - El BG95-M3 tarda **hasta 16 semanas** de fábrica, contra el límite de 8 semanas del requisito C-05.

### Costos D/F/S

| Tipo | Qué incluye |
|---|---|
| **D** · Diferenciadores | Modelo TinyML, sensado multiseñal y bitácora firmada: pocos y conectados con la propuesta |
| **F** · Fundamentales | El módem, el costo más grande; la palanca de ahorro está ahí sin tocar el diferencial |
| **S** · Soporte | PCB, nube, IA, cable y SIM |

### Costo de la IA

Escribimos el **prompt real del producto** (rol del sistema, telemetría en JSON, eventos del modelo, historial del tramo y verificación de firma): 2,168 caracteres, ≈ 900 tokens de entrada y 600 de salida.

| Dato | Valor |
|---|---|
| Modelo | Claude Haiku 5.5 (US$0.10 / US$0.50 por millón de tokens de entrada / salida) |
| Llamadas | 1.34 por unidad al día |
| Cálculo | 1.34 × (900 × 0.10 + 600 × 0.50) / 10⁶ × 30 = **US$0.0157 al mes** |
| **Costo por unidad** | **$0.29 MXN al mes** (con 100 unidades: $29 al mes) |

La IA es el **0.1 % de la suscripción**: la decisión de hacer la detección en el borde (semana 5) también fue la correcta económicamente.

### Ciclos de aprendizaje (costo de desarrollo)

Un ciclo cuesta **$25,958** directos ($29,851 con 15 % de indirectos). Con 30 % de contingencia:

| Escenario | Ciclos | Costo total |
|---|:-:|---:|
| Mínimo | 3 | $116,420 |
| **Promedio (presupuestado)** | **6** | **$232,840** |
| Máximo | 8 | $310,454 |

---

## Bloque 4 · Ejercicios 4 a 9

| Ej. | Planteamiento | Resultado | Decisión |
|:-:|---|---|---|
| 4 | $250,000; $60,000 × 6 años; 11 % | Factor 4.2305 → VPN **+$3,832** | Aceptar (por poco) |
| 5 | $50,000; flujos de 7.5k, 12k, 20k y 25k; 4 % | VPN **+$7,456** | Viable |
| 6 | $1,000,000; flujos de 300k, 350k, 375k y 300k + 150k de salvamento; 10 % | VPN **+$151,083** | Viable |
| 7 | Proyectos X y Y, $50,000, 8 % | X **+$14,427** · Y **+$12,128** | Se prefiere X |
| 8 | Sensibilidad de X a la tasa | El VPN cruza cero entre 20 % y 25 % | **TIR ≈ 23.4 %** |
| 9 | Global Solutions, r₁ = 14 %, r₂ = 22 % | VPN₁ +$40,686 · VPN₂ −$36,714 | **TIR ≈ 18.2 %** → viable (> 14 %) |

---

## Bloque 5 · Modelo económico (Claude)

Le dimos a Claude el producto, la propuesta de valor, el modelo de ingresos, el BOM cotizado, el costo de la IA, la nube y el volumen objetivo, y pedimos 5 pasos.

| Concepto | Resultado |
|---|---|
| Costo unitario | $2,662 (10 u) · $2,095 (100 u) |
| Cost-plus (40 %) | $2,934 de hardware · piso de suscripción de **$83 al mes** |
| Value-based | Techo de **$454 al mes** si la aseguradora evita 1 custodia al año por unidad; **$37 al mes** sin ese supuesto |
| **Precio recomendado** | **$1,800 + $300 al mes** |
| Punto de equilibrio | **154 unidades-año**; 123 suscripciones activas para cubrir la operación |
| Flujo a 12 meses | Ningún mes positivo; acumulado mínimo de **−$475,271** |
| **VPN a 12 meses (15 %)** | **−$458,058 → inviable a 12 meses** |
| VPN a 36 meses | **+$962,058**; flujo positivo desde el **mes 14**; recuperación en el **mes 25** |

![Flujo de caja mensual y acumulado de Nervik a 36 meses](https://andrik-09.github.io/ProyectoIngIV/recursos/imgs/semana7/flujo-caja.png)

!!! warning "Alertas"
    - El BOM incumple C-01.
    - El precio de $300 depende de que la **aseguradora reconozca la evidencia** (hipótesis H3).
    - Hacen falta unos **$480,000 de financiamiento** antes del mes 14.

**Palancas:**

1. Cobrar a la aseguradora o al broker por unidad equipada.
2. Usar el GNSS integrado del BG95 (−$102 por unidad).
3. Conseguir dos flotas ancla con suscripción prepagada.

## Conclusión

Nervik no cierra en un año porque es un **negocio de suscripción que se paga en tres**. Su precio depende menos del costo que de una hipótesis de mercado: que la aseguradora acepte la evidencia y evite custodias. La IA, que parecía el riesgo de costo, resultó irrelevante gracias a la arquitectura en el borde; **el costo real está en el módem celular**. La tarea más importante ahora es entrevistar a un broker o suscriptor de seguros.
