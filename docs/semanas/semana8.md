# Semana 8 · Revisión DFM y prototipo de validación

## Objetivo de la semana

La semana 7 nos dejó dos problemas: los **componentes exceden en $104** el requisito C-01 de la PDS a 100 unidades, y el **módem celular pesa casi la mitad del BOM**. Esta semana hicimos una **revisión DFM** (diseño para manufactura) de la Cuña Guardián y, en paralelo, un **prototipo de baja resolución** para probar la propuesta de valor con transportistas antes de invertir en herramental.

Comparamos tres escenarios en una hoja de cálculo con fórmulas visibles:

| Escenario | Qué cambia |
|---|---|
| **ACTUAL** | El BOM cotizado en la semana 7 |
| **DFM-A** | Mejoras de manufactura y ensamble **sin tocar** requisitos de la PDS |
| **DFM-B** | DFM-A + cambio de módem que **renuncia al respaldo 2G** del requisito I-04 |

---

## Parte A · Plan de prototipado

!!! question "Supuesto a validar"
    El microcontrolador puede detectar dentro del camión la caída de señal que provoca un jammer y **sellar la bitácora firmada en tiempo real**, sin depender de la nube y **sin falsos positivos** con la telemetría normal del tractocamión.

**Pregunta precisa:** ¿puede un encargado de flota o un chofer **conectar el dispositivo y confirmar que la protección está activa en menos de 90 segundos**, sin herramientas ni capacitación?

| Aspecto | Decisión |
|---|---|
| Tipo de prototipo | **Función** y **experiencia** |
| Resolución | **Baja–media:** primero validar firmware, bitácora y usabilidad en banco; la carcasa final viene después |
| Tiempo de construcción | 2 a 3 semanas |

**Qué construimos:**

| Parte | Componentes |
|---|---|
| Hardware en protoboard | Raspberry Pi Pico 2 W, módem Waveshare Pico-SIM7080G (LTE-M/NB-IoT), GNSS L76K, IMU LSM6DSOX y controlador CAN MCP2515 en **solo escucha**; 3 LED y buzzer |
| Carcasa de prueba | Cuña impresa en 3D (PETG) |
| Simulación | Simulador J1939 en laptop para la telemetría del camión y simulación de la caída de satélites del jammer |
| Software | App web del centro de control, API con monitor en vivo y verificación de expedientes en el navegador |

**Cómo capturamos evidencia:**

| Prueba | Método | Métrica |
|---|---|---|
| Funcional (banco) | Medir desde que inicia la interferencia hasta que la bitácora queda sellada | Tiempo de respuesta e integridad de la cadena de firmas |
| Usabilidad (instalación) | Observar a 3–5 personas que simulan ser choferes mientras conectan el equipo | Tiempo de instalación e interpretación de los LED |

!!! success "Umbral de éxito"
    - **4 de 5** usuarios instalan el equipo y confirman la protección (LED verde fijo) en **menos de 90 s**.
    - El sistema detecta la interferencia y sella la bitácora en **menos de 2 s**.
    - **Cero falsos positivos** en 30 minutos de prueba continua.

---

## Parte B · Revisión DFM

## 1. Supuestos

| Supuesto | Valor | Fuente |
|---|---|---|
| Tipo de cambio | 18.65 MXN/USD | Banxico FIX, 27-oct-2026 |
| Envío e importación | 20 % del costo de componentes | Semana 7 |
| Mano de obra | 120 MXN/h | Semana 7 |
| Overhead | 15 % del costo directo | Método del curso |
| Contingencias | 25 % del BOM | Semana 7 |
| Ensamble y prueba ACTUAL | 25 min/u a 10 u · 15 min/u a 100 u | Semana 7 |
| Ensamble y prueba DFM | 15 min/u a 10 u · 10 min/u a 100 u | Inserción desde arriba, sin cautín |
| Límite de componentes (C-01) | ≤ $650 MXN a 100 u | PDS v1.0 |

## 2. BOM por componente (USD por unidad, a 100 u)

| # | Componente | ACTUAL | DFM-A | DFM-B | Cambio |
|:-:|---|---:|---:|---:|---|
| 1 | Microcontrolador RP2040 | 0.76 | 0.76 | 0.76 | — |
| 2 | Flash W25Q64JV | 0.38 | 0.38 | 0.38 | — |
| 3 | Cristal y pasivos del MCU | 0.30 | 0.30 | 0.30 | — |
| 4 | Controlador CAN MCP2515 | 1.05 | 1.05 | 1.05 | Se conserva: su modo listen-only refuerza I-02 |
| 5 | Transceptor CAN aislado ISO1042 | 1.60 | 1.60 | 1.60 | Se conserva por el aislamiento de 70 V |
| 6 | IMU LSM6DSOX | 1.66 | 1.66 | 1.66 | — |
| 7 | **Módem celular** | **19.91** | **19.11** | **10.50** | A: BG95-M3 comprado a distribuidor autorizado · B: **SIMCom SIM7080G** (Cat-M/NB-IoT, sin 2G), en existencia en LCSC y montable por JLCPCB |
| 8 | Receptor GNSS LC76G | 5.48 | 5.48 | 5.48 | GNSS y LTE funcionan multiplexados en el tiempo |
| 9 | Antenas LTE y GNSS | 3.00 | 3.00 | 3.00 | La antena GNSS pasa a montaje fijo junto al receptor |
| 10 | Etapa de potencia 60 V | 1.60 | 1.60 | 1.60 | — |
| 11 | Batería LiFePO₄ 18650 | 2.50 | 2.50 | 2.50 | Celda con lengüetas y conector JST en vez de portapilas soldado |
| 12 | Cargador LiFePO₄ | 0.30 | 0.30 | 0.30 | — |
| 13 | Interfaz local (3 LED + 2 botones) | 0.40 | 0.40 | 0.40 | LED alineados bajo un peine de guías de luz |
| 14 | Pasivos, conectores y ESD | 1.50 | 1.50 | 1.50 | — |

| Total (100 u · 10 u) | ACTUAL | DFM-A | DFM-B |
|---|---:|---:|---:|
| Subtotal componentes (USD) | 40.43 · 51.61 | 39.63 · 46.52 | 31.02 · 37.54 |
| Cable J1939 Y Deutsch 9 pines (USD) | 7.68 · 8.00 | 7.68 · 8.00 | 7.68 · 8.00 |
| SIM IoT 1NCE, 10 años (USD) | 16.00 | 16.00 | 16.00 |
| Envío e importación (MXN) | 179 · 222 | 176 · 203 | 144 · 170 |
| **BOM puesto en México (MXN)** | **1,375 · 1,633** | **1,357 · 1,519** | **1,165 · 1,318** |

| Requisito C-01 (≤ $650 a 100 u) | ACTUAL | DFM-A | DFM-B |
|---|:-:|:-:|:-:|
| ¿Cumple? | ❌ excede $104 | ❌ excede $89 | ✅ sobran $71 |
| Peso del módem en componentes | 49.2 % | 48.2 % | 33.8 % |

## 3. Costo unitario de manufactura (MXN, 100 u · 10 u)

| Concepto | ACTUAL | DFM-A | DFM-B |
|---|---:|---:|---:|
| BOM puesto en México | 1,375 · 1,633 | 1,357 · 1,519 | 1,165 · 1,318 |
| PCB 4 capas + ensamble SMT (JLCPCB) | 65 · 170 | 65 · 170 | 65 · 170 |
| Envío de PCBA | 8 · 47 | 8 · 47 | 8 · 47 |
| Carcasa PETG, guías de luz y soporte | 45 · 60 | 45 · 60 | 45 · 60 |
| Ensamble y prueba | 30 · 50 | 20 · 30 | 20 · 30 |
| Costo directo | 1,523 · 1,960 | 1,495 · 1,826 | 1,303 · 1,625 |
| Overhead (15 %) | 228 · 294 | 224 · 274 | 195 · 244 |
| Contingencias (25 % del BOM) | 344 · 408 | 339 · 380 | 291 · 329 |
| **Costo unitario del hardware** | **2,095 · 2,662** | **2,059 · 2,479** | **1,789 · 2,198** |
| Reducción contra ACTUAL | — | 37 · 182 (1.7 % · 6.9 %) | 306 · 464 (14.6 % · 17.4 %) |
| **Margen contra $1,800** | **−295 · −862** | **−259 · −679** | **+11 · −398** |

**DFM-B a 100 unidades es el único escenario con margen positivo, y por apenas $11.**

---

## 4. DFA: simplificar el ensamble

Pasamos de **17 a 13 piezas** de ensamble y de **5 a 1** pieza que exige cautín u orientación manual (la antena LTE).

| Pieza | ACTUAL | DFM | Principio aplicado |
|---|:-:|:-:|---|
| Base de la cuña (PETG) | 1 | 1 | Pieza de referencia; se apoya sin voltear |
| Tapa (PETG) | 1 | 1 | Entra desde arriba; 2 ganchos impresos en el plano XY |
| Tornillos autorroscantes | 2 | 2 | Se conservan para abrir y cambiar la batería |
| Guías de luz | 3 | 1 | Peine de 3 guías en una sola pieza: se orienta solo |
| Junta de silicón IP54 | 1 | 1 | Cordón en ranura; no requiere orientación |
| PCBA | 1 | 1 | Sobre rieles, con muesca asimétrica |
| Batería 18650 | 1 | 1 | Con lengüetas y conector JST: sin cautín |
| Portapilas soldado | 1 | 0 | Eliminado |
| Antena GNSS con cable | 1 | 0 | Antena cerámica fija, montada por JLCPCB |
| Antena LTE flexible | 1 | 1 | Adhesiva en pared interior, conector U.FL |
| Prensaestopa del cable | 1 | 1 | Por hermeticidad IP54 |
| Cable J1939 (lado del equipo) | 1 | 1 | Conector con seguro y polarizado |
| Cinchos de nailon | 2 | 2 | Los coloca el instalador, no el ensamble |

---

## 5. Decisión

!!! success "Adoptamos DFM-A"
    No cambia ningún requisito de la PDS, reduce el ensamble de 17 a 13 piezas y baja el costo unitario entre 1.7 % y 6.9 %. Es ganancia pura.

!!! warning "DFM-B queda condicionado"
    Es el único que cumple C-01 y el único con margen positivo a 100 unidades, pero **renuncia al respaldo 2G** (I-04), importante en tramos rurales con LTE débil. Además, su margen de $11 no resuelve el problema de fondo: **el negocio se paga con la suscripción, no con el hardware**. Pasaremos a DFM-B solo si el piloto muestra que las flotas no operan en tramos que solo tienen 2G.

---

## 6. Prototipo de aterrizaje para validar con usuarios

Hicimos una **página de aterrizaje de baja resolución** con la propuesta de valor, el modelo de precio y un formulario para apartar una unidad del **lote piloto de 10**. El objetivo no es vender todavía, sino medir **si una flota mediana deja sus datos de contacto** frente a la propuesta.

[:material-web: Ver el prototipo de la página de aterrizaje](https://andrik-09.github.io/ProyectoIngIV/recursos/presentaciones/semana8-landing-prototipo.html){ .md-button }

## 7. Así se ve un expediente (ejemplo ilustrativo, datos ficticios)

Un documento de una página con la cronología del evento, sello de tiempo y una firma que **invalida el documento si se modifica**.

| Campo | Valor |
|---|---|
| Expediente | N-2026-0014 |
| Unidad | ECO-14, tractocamión Clase 8 |
| Corredor | Puebla–Oaxaca (federal 135D) · perecederos refrigerados |
| Dispositivo | NVK-0003, firmware 0.4 |
| Evento | Inicio 02:14:07 · duración 17 min 48 s |
| Clasificación | Inhibidor GNSS + celular (confianza 0.94) |

| Hora | Evento |
|---|---|
| 02:13:50 | Última posición válida: km 92, 82 km/h |
| 02:14:07 | Caída simultánea de la señal en 14 satélites |
| 02:14:20 | Pérdida de red celular; alerta encendida en cabina |
| 02:16:41 | Parada no programada: 0 km/h, motor encendido, freno aplicado |
| 02:22:03 | Sacudida lateral: pico de IMU de 1.8 g |
| 02:31:55 | Fin de la interferencia; expediente sellado y enviado (02:32:10) |

**Verificación:** firma válida · cadena completa (412 registros) · sello de tiempo del servidor 02:32:11. El expediente aclara lo que **no** hizo el dispositivo: no apagó el motor, no envió órdenes al camión y no graba audio ni video.

[:material-file-pdf-box: Expediente de ejemplo (PDF)](https://andrik-09.github.io/ProyectoIngIV/recursos/archivos/semana8-expediente-ejemplo.pdf){ .md-button }
[:material-microsoft-excel: Hoja de cálculo de la revisión DFM (XLSX)](https://andrik-09.github.io/ProyectoIngIV/recursos/archivos/semana8-bom-dfm.xlsx){ .md-button }

---

## Defensa del plan (4 minutos)

1. **Supuesto más riesgoso:** que el dispositivo distinga un jammer de un túnel o una zona sin cobertura. Si falla, la central recibe falsas alarmas y deja de confiar en Nervik (requisito F-02).
2. **Prototipo:** de función y experiencia, resolución baja–media, en protoboard con simulador J1939. Pregunta: ¿se instala y se confirma la protección en menos de 90 s?
3. **Evidencia de éxito:** 4 de 5 usuarios instalan en menos de 90 s; bitácora sellada en menos de 2 s; cero falsos positivos en 30 minutos.
4. **Cambio DFM principal:** adoptar DFM-A (de 17 a 13 piezas y sin cautín). El costo unitario a 100 unidades baja de **$2,095 a $2,059**; con DFM-B llegaría a **$1,789**.

---

## Reporte de prototipo · Semana 8

| Campo | Contenido |
|---|---|
| Equipo y concepto | Equipo 2 · Nervik, Cuña Guardián |
| Tipo y resolución | Función + experiencia · baja–media |
| Materiales y tiempo | Pico 2 W, SIM7080G, L76K, LSM6DSOX, MCP2515 en protoboard; cuña en PETG; app, API y simulador J1939 · 2–3 semanas |
| Pregunta que responde | ¿Se puede instalar y confirmar la protección en menos de 90 s, y el sistema sella la evidencia en menos de 2 s? |
| Resultado en simulación | La app, la API y el firmware funcionan juntos: **11 pruebas automáticas pasan**; latencia de punta a punta con mediana de **1.6 ms** y p95 de **5.1 ms** (20 repeticiones) |
| ¿Se validó el supuesto? | **Parcialmente:** la parte técnica funciona en simulación |
| Aprendizaje clave | El hardware no deja margen; el negocio está en la suscripción |
| Cambio al diseño | DFM-A: peine de guías de luz, batería con conector y antena GNSS fija |
| Siguiente hipótesis | Una flota mediana aparta una unidad del lote piloto en la página de aterrizaje |

**BOM actualizado:** se adopta **DFM-A**: $1,357 de BOM puesto en México y **$2,059 de costo unitario** a 100 unidades.

---

## Preguntas para responder al salir

1. **¿Supuesto más riesgoso y prototipo?** Distinguir un jammer de una zona sin cobertura sin falsas alarmas. Se prueba en banco con el simulador J1939 y la caída provocada de satélites.
2. **¿Qué evidencia de comportamiento capturamos?** Tiempo de instalación cronometrado, si el usuario interpreta bien los LED sin ayuda y el tiempo de sellado de la bitácora.
3. **¿Componente más caro y alternativa DFM?** El **módem celular** (49 % de los componentes). Alternativa: SIM7080G, que lo baja de US$19.91 a US$10.50, a cambio de perder el respaldo 2G.
4. **¿Cuántas partes tiene la carcasa y cómo reducirlas?** El ensamble pasa de **17 a 13 piezas**: peine de 3 guías de luz en una sola pieza, tapa con 2 ganchos impresos (snap-fit), batería con conector en lugar de portapilas soldado y antena GNSS montada por JLCPCB.

---

## Conclusión

La revisión DFM confirmó lo que vimos en la semana 7: **el hardware no deja margen fácil**. DFM-A es ganancia pura y ya la adoptamos; DFM-B solo cumple C-01 sacrificando el respaldo 2G, y su margen es mínimo. La suscripción sigue siendo donde vive el negocio. La siguiente evidencia que necesitamos no es otro escenario de costos, sino saber **si alguien aparta una unidad del lote piloto**.
