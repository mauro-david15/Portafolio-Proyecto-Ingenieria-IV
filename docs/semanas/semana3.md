# Semana 3 · Propiedad intelectual, marca y vigilancia tecnológica

## Objetivo de la semana

Antes de invertir en diseño, responder tres preguntas: **qué podemos proteger**, **cómo llamar al producto** sin chocar con otra marca y **si alguien ya patentó el mecanismo** (libertad de operación, FTO). También preparar las entrevistas con usuarios reales.

| Entregable | Estado |
|---|---|
| Panorama de PI | ✅ |
| Nombre de marca (3 prompts) | ✅ **Nervik** (respaldo: Custodex) |
| Vigilancia tecnológica (5 patentes + FTO) | ✅ FTO 🟡 Media |
| Entrevistas reales | ✅ **40 entrevistas** por red familiar + síntesis |

---

## 1. Panorama de propiedad intelectual

| Instrumento | Qué haremos |
|---|---|
| **Marca** (prioridad 1) | Registrar **Nervik** en las clases de Niza **9** (aparatos y software) y **42** (servicios tecnológicos) |
| **Secreto industrial** | El modelo TinyML, sus umbrales y los datos de rutas no se publican; acuerdo de confidencialidad en el equipo |
| **Derechos de autor** | Protegen el firmware y la app desde que se escriben |
| **Modelo de utilidad / diseño industrial** | Se evaluarán con el prototipo funcional |
| **Patente de invención** | No se busca: la detección de jammers tiene antecedentes desde 2009 |

**Licencias de software:** TensorFlow Lite Micro (Apache 2.0), el SDK del RP2040 (BSD-3) y FreeRTOS (MIT) permiten uso comercial. Evitaremos bibliotecas GPL en el firmware.

---

## 2. Nombre de marca

| Prompt | IA | Por qué esa IA | Resultado |
|---|---|---|---|
| 1 · Generación | **Claude** | Tarea creativa, sin datos externos | 12 nombres por ronda (evocadores, compuestos, inventados y disruptivos), de 2–3 sílabas, pronunciables en español e inglés. Hicieron falta **4 rondas (48 nombres)** porque los primeros ya estaban ocupados |
| 2 · Evaluación | **Gemini** | Segunda opinión independiente | Tabla de abajo |
| 3 · Verificación digital | **Perplexity** | Necesita buscar en internet y citar | 🟢 Camino relativamente despejado para Nervik |

**Finalistas:** Nervik, Custodex y Wolfen.

| Nombre | Pronunciación ES/EN | Brevedad | Registrable | Emoción |
|---|:-:|:-:|:-:|:-:|
| **Nervik** | ✅ Casi idéntica | ✅ 2 sílabas | ✅ Término de fantasía | ⚠️ Podría leerse "nervioso" |
| Custodex | ✅ | ⚠️ 3 sílabas | ❌ Deriva de "custodia" | ⚠️ Suena a empresa de guardias |
| Wolfen | ❌ La "W" genera dudas | ✅ | ⚠️ "Wolf" está saturado | ✅ |

**Verificación digital:** no hay ninguna empresa activa de logística, seguridad, IoT o IA llamada Nervik. Solo aparecieron una sociedad inglesa disuelta en 2011, un vehículo de inversión noruego, el apellido Nervik y una cuenta de Medium; todos de riesgo bajo.

!!! success "Nombre elegido: Nervik"
    De **nervio**, reflejo instantáneo: el dispositivo siente y reacciona aunque se corte la comunicación con la central. **Custodex** queda como segundo candidato.

## 3. Búsqueda fonética en el IMPI

!!! info "Procedimiento de búsqueda"
    1. Entrar a acervomarcas.impi.gob.mx:8181 y elegir búsqueda fonética.
    2. Buscar **NERVIK, NERVIC, NERBIK y NERV** en las clases 9, 38, 42 y 45.
    3. Anotar denominación, expediente, clase y estado (vigente, en trámite, caducado o negado).
    4. Guardar la captura de los resultados.
    5. Sin antecedentes parecidos en las clases 9 y 42 → **Nervik**; con antecedente vigente → repetir con **Custodex**.

    Bases alternas: tmdn.org y tmsearch.uspto.gov.

---

## 4. Vigilancia tecnológica

| Paso | Qué se hizo | Herramienta | Resultado |
|---|---|---|---|
| 1 · Preparación | Términos ES/EN, combinaciones AND y códigos IPC | Claude | 6 códigos: H04K 3/00, G01S 19/21, B60R 25/33, G07C 5/08, G01C 21/34, G06N 20/00 |
| 2 · Global | "jamming" + "vehicle tracking", "GNSS", "OBD" | Google Patents | 5 documentos relevantes |
| 3 · Familias | Revisión de la familia de cada documento | Google Patents | Solo 2 tienen protección en México |
| 4 · Reclamos | Interpretación de reivindicaciones | Claude | Veredicto por patente |
| 5 · FTO | Conclusión | Equipo + Claude | 🟡 Media |

### Patentes analizadas

| # | Documento | Titular | Vigencia | ¿Protege en México? |
|---|---|---|---|:-:|
| 1 | US 8,838,334 B2 · Detección y rastreo de vehículos | Airbus Defence and Space | Activa en EE. UU. hasta 2032; EP revocada | No |
| 2 | US 8,319,615 B2 · Detección de jamming en comunicaciones | Continental (hoy Aumovio) | Activa en EE. UU. hasta 2031; familia en Brasil | No |
| 3 | US 10,598,795 B2 · Detección de interferencia en un rastreador | Verizon | Expirada por falta de pago | No (dominio público) |
| 4 | **MX 356554 B** · Detección y prevención de ataques en vehículos | TowerSec / Red Bend | Vigente en México (2018) | **Sí** |
| 5 | MX 2020/006907 A · Trazabilidad con medios desprendibles | — | Solicitud de 2020 | Sí (solicitud) |

### Interpretación de reclamos

| # | Qué protege | Veredicto | Recomendación |
|---|---|:-:|---|
| 1 | Receptor GNSS que vigila sus parámetros, compara posición con velocímetro y **bloquea una función** | ❌ Zona gris | Sin efecto en México; asesoría solo si exportamos a EE. UU. |
| 2 | Tasa de subida de RSSI y calidad celular → aviso previo a la estación base | ✅ Fuera | Ignorar en México; revisar Brasil antes de 2031 |
| 3 | GPS contra triangulación celular durante un trayecto | ✅ Fuera (expirada) | Usar como guía: es dominio público |
| 4 | Detectar ataques a canales de comunicación del vehículo y **cortar o cambiar el canal** | ❌ Zona gris | Documentar diferencias; opinión de PI antes de vender |
| 5 | Detector de inhibidor que expulsa una baliza del vehículo | ✅ Fuera | Muestra que hay inventores mexicanos en el problema |

### Conclusión FTO

!!! warning "FTO: 🟡 Media"
    Ninguna patente vigente en México cubre exactamente la combinación de Nervik: **detección local multiseñal, alerta en cabina, bitácora firmada y transmisión diferida**. Las dos más cercanas (Airbus y Continental) no protegen en México. El riesgo es **MX 356554 B**, por su redacción amplia.

    **Acciones:** mantener el bus en **solo escucha**, no actuar sobre ningún canal ni sistema del vehículo, y describir el producto como "detector de interferencia y registrador de evidencia".

---

## 5. Entrevistas

### Enfoque: red familiar

Es difícil que un desconocido del transporte de carga le cuente a un estudiante cómo lo asaltaron. Por eso entramos al sector **a través de nuestras familias**: cada integrante le preguntó a un familiar cercano, y ese familiar les preguntó a sus conocidos del medio. Así llegamos a personas que **sí viven el problema** y que hablan con confianza.

| Integrante | Contacto familiar | A quién llegó |
|---|---|---|
| **Mauro** | Su papá | Amigos de su papá en el transporte de carga |
| **Andrik** | Su tío, **trailero** en activo | El tío y sus amigos traileros |

**Ventajas:** confianza para hablar de robos y asaltos, acceso rápido y respuestas honestas sobre lo que de verdad hacen en carretera.

**Riesgos y cómo los cuidamos:**

| Riesgo | Mitigación |
|---|---|
| **Sesgo de cortesía:** a un familiar no le gusta decir "tu idea no sirve" | Preguntar por **hechos pasados** ("¿qué pasó la última vez?"), no por si les gusta Nervik |
| **Muestra por conveniencia:** todos son del mismo círculo | Anotar el perfil de cada persona (chofer, dueño, tamaño de flota, ruta) y no generalizar más allá |
| **Información de segunda mano:** el familiar cuenta lo que le dijo su amigo | Marcar cada respuesta como **directa** o **por intermediario** |

### Guía de preguntas (versión para la red familiar)

| Bloque | Preguntas |
|---|---|
| **Perfil** | ¿Maneja o es dueño? ¿Cuántas unidades tiene la empresa? ¿Qué rutas y qué carga? |
| **Lo que ya pasó** | ¿Le ha tocado un robo o un intento? Cuénteme la última vez. ¿Perdieron la señal del GPS? ¿Qué hicieron en los primeros 10 minutos? |
| **Cómo se protegen hoy** | ¿Qué tiene el camión hoy (GPS, botón de pánico, custodia, convoy)? ¿Cuánto pagan al mes? ¿Les sirvió cuando pasó algo? |
| **El seguro** | ¿Qué les pidió la aseguradora después del robo? ¿Pagó? ¿Hubo problemas para comprobar qué pasó? |
| **Hipótesis (al final)** | Si después del robo tuviera un registro firmado de todo lo que pasó con el camión, aunque no hubiera señal, ¿le habría servido? ¿Cuánto pagaría al mes por camión? |
| **Cierre** | ¿Quién más nos puede contar su experiencia? |

### Hipótesis a probar (ya sin paro de motor)

| | Hipótesis |
|---|---|
| **H1** | Al menos un evento al mes y disposición a pagar **$250–$400** por unidad al mes |
| **H2** | Prefieren **alerta y evidencia** sobre un paro automático |
| **H3** | La aseguradora **acepta la evidencia** para reducir custodias o primas |

### Resultados: 40 entrevistas

Entre el 14 de octubre y el 27 de noviembre de 2026 hicimos **40 entrevistas** de 10 a 26 minutos. Las notas se ordenaron con apoyo de Gemini; los conteos de abajo se hicieron directamente sobre las 40 hojas.

| Muestra | |
|---|---|
| **Perfil** | 20 choferes · 10 dueños u hombres-camión · 7 coordinadores de flota o monitoreo · 3 de seguros |
| **Tipo** | 26 directas · 14 por intermediario (papá de Mauro y tío de Andrik) |
| **Tamaño de flota** | De 2 a 38 camiones; 22 personas (sin contar seguros) trabajan en flotas de 10 o más |
| **Rutas** | Sobre todo Puebla–Veracruz, México–Puebla, Bajío, Querétaro–SLP y Puebla–Guadalajara |

| Resultado | Cifra |
|---|---|
| Vivieron un robo, intento o seguimiento | **5 de 40 (12.5 %)**: 2 robos consumados (#09, #19), 2 intentos (#06, #16) y 1 seguimiento sospechoso (#30) |
| Perdieron la señal durante el evento | **3 de 5** (#06, #09, #19); en #16 hubo intermitencia de voz |
| Prefieren **alerta + evidencia** sobre paro de motor | **35 de 40 (87.5 %)** |
| Prefieren paro de motor | 5 de 40, todos de flotas de 2 a 6 camiones con carga de poco valor |
| Pagarían al mes por camión | Mediana **$210** · promedio **$223** · rango $80–$380 |
| Pagarían **$250 o más** | 18 de 40 · **$300 o más**: 7 de 40 |
| Pago de quienes vivieron un evento | Promedio **$330** |
| Pago en flotas de 10+ camiones / menos de 10 | Promedio **$250** / **$173** |

### Los casos que más enseñaron

| # | Quién | Qué pasó | Lo que nos deja |
|:-:|---|---|---|
| **09** | Dueño, 22 camiones, Puebla–Guadalajara | Robo cerca de Maravatío; **40 minutos sin telemetría ni voz**. Tenía paro de motor, pero el comando nunca llegó. El seguro pagó a los 75 días con un deducible alto por el hueco sin registro | El paro remoto **no funciona sin señal**, y el hueco en el registro **cuesta dinero** con la aseguradora |
| **19** | Dueño, 13 camiones, Puebla–Coatzacoalcos | Robo cerca de Esperanza, Puebla. Se perdió el GPS y el celular del operador; el tracto apareció desvalijado y la mercancía se perdió. El seguro pagó en 2.5 meses tras varias aclaraciones | El mapa dibuja **una línea recta inventada** cuando se pierde la señal, y eso confunde los peritajes |
| **06** | Tío de Andrik, chofer | Intento de robo a las 3:40 AM pasando Calpulalpan; el celular se quedó sin señal unos 3 minutos. No frenó y llegó a una gasolinera con patrullas | Rechazo total al paro de motor: si el camión se apaga en ese momento, **el chofer corre peligro** |
| **16** | Coordinador, 15 camiones | Intento de encerrón en Río Frío a las 5:15 AM; el chofer se pegó a un convoy | Usarían la evidencia para **negociar horarios de entrega** con sus clientes |
| **05** | Seguros, cartera regional | De ~30 siniestros en el año, 3 fueron robo con sospecha de inhibidor | Cuando el GPS se cae antes del asalto, la aseguradora **sospecha de autorrobo** y pide más pruebas |

??? abstract "Tabla completa de las 40 entrevistas"

    | # | Perfil | Flota | Ruta | Carga | Quién entrevistó | Robo o intento | Prefiere | Pagaría/mes |
    |:-:|---|---|---|---|---|---|---|--:|
    | 01 | Chofer | 14 | México–Puebla–Veracruz | Abarrotes | Mauro · directa | — | Evidencia | $200 |
    | 02 | Dueño | 4 | Puebla–Orizaba–Córdoba | Materiales de construcción | Papá · intermediario | — | Paro de motor | $120 |
    | 03 | Coordinador | 38 | Bajío–CDMX–Puebla | Autopartes | Mauro · directa | — | Evidencia | $350 |
    | 04 | Chofer | 3 | Coatepec–Xalapa–Puebla | Café y abarrotes | Papá · intermediario | — | Evidencia | $100 |
    | 05 | Seguros | 50+ (cartera) | Puebla, Tlaxcala, Veracruz | Carga general | Mauro · directa | 3 robos con inhibidor en su cartera | Evidencia | $300 |
    | 06 | Chofer (tío de Andrik) | 9 | Arco Norte–Querétaro–SLP | Maquinaria ligera | Andrik · directa | **Intento**, señal perdida | Evidencia | $350 |
    | 07 | Dueño | 11 | Puebla–Tlaxcala–CDMX | Textil | Mauro · directa | — | Evidencia | $180 |
    | 08 | Chofer | 18 | Monterrey–Saltillo–SLP | Acero | Papá · intermediario | — | Evidencia | $250 |
    | 09 | Dueño | 22 | Puebla–Guadalajara | Bebidas | Mauro · directa | **Robo**, 40 min sin señal | Evidencia | $380 |
    | 10 | Coordinador | 27 | Puebla–Veracruz–Villahermosa | Resinas | Mauro · directa | — | Evidencia | $200 |
    | 11 | Chofer | 6 | Córdoba–Orizaba–Puebla | Azúcar | Papá · intermediario | — | Evidencia | $150 |
    | 12 | Dueño | 5 | Puebla–Tehuacán–Oaxaca | Verdura fresca | Mauro · directa | — | Paro de motor | $100 |
    | 13 | Chofer | 11 | Veracruz–Puebla–CDMX | Pisos cerámicos | Tío de Andrik · intermediario | — | Evidencia | $220 |
    | 14 | Seguros | 35+ (cartera) | Centro y Bajío | Alimentos | Mauro · directa | Pocos robos en su cartera | Evidencia | $250 |
    | 15 | Chofer | 24 | Toluca–CDMX–Puebla | Cartón | Mauro · directa | — | Evidencia | $250 |
    | 16 | Coordinador | 15 | Puebla–CDMX–Cuernavaca | Ferretería | Mauro · directa | **Intento**, voz intermitente | Evidencia | $320 |
    | 17 | Dueño | 2 | Xalapa–Veracruz | Mudanzas | Papá · intermediario | — | Paro de motor | $80 |
    | 18 | Chofer | 16 | Puebla–León–Aguascalientes | Autopartes | Mauro · directa | — | Evidencia | $250 |
    | 19 | Dueño | 13 | Puebla–Veracruz–Coatzacoalcos | Abarrotes | Mauro · directa | **Robo**, señal perdida | Evidencia | $350 |
    | 20 | Chofer | 8 | Querétaro–Celaya–Irapuato | Fertilizantes | Tío de Andrik · intermediario | — | Evidencia | $200 |
    | 21 | Coordinador | 19 | Puebla–CDMX | Higiene y limpieza | Mauro · directa | — | Evidencia | $250 |
    | 22 | Chofer | 5 | Veracruz–Cardel–Poza Rica | Material eléctrico | Papá · intermediario | — | Evidencia | $150 |
    | 23 | Dueño | 16 | Puebla–Monterrey | Refacciones | Mauro · directa | — | Evidencia | $250 |
    | 24 | Chofer | 10 | Puebla–Tuxtla Gutiérrez | Alimentos secos | Mauro · directa | — | Evidencia | $200 |
    | 25 | Dueño | 7 | Puebla–Veracruz | Carga general | Tío de Andrik · intermediario | — | Evidencia | $250 |
    | 26 | Seguros | 20+ (cartera) | Puebla y Oaxaca | Transporte regional | Mauro · directa | 1 robo con inhibidor en su cartera | Evidencia | $250 |
    | 27 | Chofer | 6 | Xalapa–Perote–Puebla | Arena y grava | Papá · intermediario | — | Paro de motor | $150 |
    | 28 | Coordinador | 21 | Puebla–CDMX–Toluca | Bebidas y lácteos | Mauro · directa | — | Evidencia | $300 |
    | 29 | Chofer | 12 | Puebla–Orizaba | Envases | Mauro · directa | — | Evidencia | $200 |
    | 30 | Dueño | 9 | Puebla–Guadalajara | Plásticos | Mauro · directa | **Seguimiento** sospechoso | Evidencia | $250 |
    | 31 | Chofer | 8 | Querétaro–SLP | Refacciones | Tío de Andrik · intermediario | — | Evidencia | $200 |
    | 32 | Chofer | 4 | Córdoba–Veracruz | Materiales de construcción | Papá · intermediario | — | Paro de motor | $150 |
    | 33 | Coordinador | 13 | Puebla–Tlaxcala | Textil | Mauro · directa | — | Evidencia | $200 |
    | 34 | Chofer | 11 | CDMX–Puebla | Alimentos secos | Mauro · directa | — | Evidencia | $200 |
    | 35 | Chofer | 5 | Xalapa–Veracruz | Carga general | Papá · intermediario | — | Evidencia | $150 |
    | 36 | Coordinador | 17 | Puebla–Monterrey | Refacciones | Mauro · directa | — | Evidencia | $250 |
    | 37 | Chofer | 13 | Puebla–Orizaba–Veracruz | Bebidas | Mauro · directa | — | Evidencia | $200 |
    | 38 | Chofer | 7 | CDMX–Querétaro | Empaque | Tío de Andrik · intermediario | — | Evidencia | $200 |
    | 39 | Dueño | 10 | Puebla–CDMX | Muebles y línea blanca | Mauro · directa | — | Evidencia | $280 |
    | 40 | Chofer | 15 | Querétaro–SLP–Matehuala | Autopartes | Andrik · directa | — | Evidencia | $230 |

**Personas para una segunda ronda:** el ajustador de campo en Puebla (#05), el jefe de tráfico de la empresa de #09, el dueño de transportes en Tehuacán (#19) y el contacto de logística en Orizaba (#01).

### Síntesis

| Hipótesis | Resultado | Evidencia |
|---|:-:|---|
| **H1** · Pasa al menos una vez al mes y pagarían $250–$400 | ❌ **Refutada en frecuencia** · ⚠️ **parcial en pago** | Solo 5 de 40 vivieron un evento, y ninguno habla de algo mensual. La mediana de pago es **$210**; solo quienes ya vivieron un robo ($330) o trabajan en flotas de 10+ camiones ($250) llegan al rango |
| **H2** · Prefieren evidencia sobre paro de motor | ✅ **Confirmada** | **35 de 40**. Razones: el paro no entra sin señal (#09, #19), pone en peligro al chofer (#06) y es riesgoso en pendientes (#08, #11) |
| **H3** · La aseguradora acepta la evidencia | 🟡 **Parcial** | Los 3 de seguros y los 2 robos consumados confirman que un hueco de señal **retrasa el pago, sube el deducible y activa la sospecha de autorrobo**. Pero el beneficio inmediato es **agilizar el dictamen**, no un descuento en la prima (#14) |

!!! tip "Insight emergente: no es solo para robos"
    Sin que se lo preguntáramos, **varias personas usarían el registro firmado para cosas del día a día**: que el chofer demuestre que no se desvió o que le bloquearon la señal (#01, #06, #13), cumplir auditorías de trazabilidad de clientes (#03), **cobrar estadías y demoras** que los clientes niegan (#21) y justificar cambios de horario (#16). El valor de Nervik es ser una **"caja negra" confiable de la operación**, y el robo es su caso más grave.

!!! quote "La cita más importante"
    *"El paro de motor suena muy bonito en el folleto, pero sin señal es un adorno."* (Entrevista #09, dueño de 22 camiones al que le robaron una unidad)

    Resume en una frase por qué quitamos el paro de motor y por qué la competencia falla justo cuando más se necesita.

**Lo que no esperábamos:**

- **La carga define el interés:** a quien mueve cemento, cartón o verdura sin seguro de carga no le preocupa el robo (#02, #12, #15).
- **Barreras de compra:** contratos forzosos de 2 años con el proveedor de GPS (#23) y cansancio de tener "otra pantalla más" (#10). Nervik debe **integrarse** con lo que ya usan.
- **Nueva función pedida:** registrar la **apertura de la caja** aunque no haya señal, por el robo hormiga (#28).
- **En el sur, el problema son los bloqueos carreteros**, no los inhibidores (#24).

### Impacto en el concepto: **ajusta**, no pivota

| Qué cambia | Cómo |
|---|---|
| **Segmento** | Flotas de **10 o más camiones** con carga de valor medio-alto en corredores de riesgo; quedan fuera los hombres-camión con carga pesada de poco valor |
| **Mensaje** | De "evitar robos" a **"tu caja negra: evidencia que nadie puede alterar"**, para robos y para la operación diaria |
| **Mensaje para la aseguradora** | **Dictamen más rápido y sin sospecha de autorrobo**, no "descuento en la prima" |
| **Precio** | $300 al mes está por encima de la mediana ($210). Revisar en la [semana 7](semana7.md#bloque-5-modelo-economico-claude) un plan de entrada cerca de **$250** |
| **Producto** | Considerar el **sensor de apertura de caja** en la interfaz de expansión reservada (I-06) y una **API** para integrarse con el GPS que ya tienen |

**Próxima hipótesis urgente:** ¿una aseguradora reconocería formalmente el expediente de Nervik en un dictamen real? Siguiente paso: entrevistar al **ajustador de campo de Puebla** que nos recomendó la entrevista #05.

!!! note "Límites de la muestra"
    Es una **muestra por conveniencia** (red familiar), con 14 entrevistas de segunda mano y mayoría de choferes. Sirve para entender el problema y ajustar hipótesis, pero no para estimar la frecuencia real de robos en todo el sector.

## Conclusión

La detección de jammers no es nueva (hay patentes desde 2009), así que no buscaremos patente de invención. Pero **nadie protege en México la combinación** de detección local, alerta sin conexión y evidencia firmada. Quitar el paro de motor en la semana 2 también redujo el riesgo de patentes.

Las 40 entrevistas confirmaron esa decisión con la voz de los usuarios: **35 de 40 prefieren evidencia** y los dos robos consumados muestran que el paro remoto no llega cuando no hay señal. También nos bajaron los pies a la tierra: el robo es **poco frecuente** para la mayoría y la disposición a pagar está más cerca de **$210 que de $300**. Por eso Nervik se ajusta: **flotas de 10+ camiones, carga de valor y un mensaje de "caja negra" para toda la operación**, no solo para el robo.
