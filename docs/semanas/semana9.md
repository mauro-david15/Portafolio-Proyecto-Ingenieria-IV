# Semana 9 · Integración, go-to-market y pitch

## Objetivo de la semana

Preparar la evaluación final: comprobar que **los números del negocio cierran por cliente**, contar Nervik en un **pitch de 3 minutos**, planear una **demo de 7 minutos** que aguante fallas y repartir el trabajo de las **dos últimas semanas**.

| Entregable | Estado |
|---|---|
| Economía unitaria con números propios | ✅ |
| Esqueleto del pitch de 3 min | ✅ |
| 5 preguntas difíciles del jurado | ✅ |
| Guion de la demo de 7 min con plan B | ✅ |
| Ruta de las dos semanas con responsables | ✅ |
| Checklist regulatorio | ✅ |

---

## 1. Economía unitaria

| Concepto | Valor | Origen |
|---|---:|---|
| Precio de la suscripción | $300 / mes | Modelo de la [semana 7](semana7.md#bloque-5-modelo-economico-claude) |
| Costo operativo por unidad (SIM, nube, soporte) | $29.96 / mes | SUPUESTO |
| **Contribución mensual** | **$270.04** | $300 − $29.96 |
| CAC (costo de conseguir un cliente) | $720 | SUPUESTO |
| Subsidio de hardware | $295 | Costo de $2,095 − precio de $1,800 |
| **Inversión por cliente** | **$1,015** | CAC + subsidio |
| Cancelación mensual (churn) | 3 % | SUPUESTO |
| **LTV** (valor de vida del cliente) | **$9,001** | $270.04 ÷ 3 % |
| **LTV ÷ inversión** | **8.9** | Regla sana: mayor a 3 |
| **Recuperación por cliente** | **3.8 meses** | $1,015 ÷ $270.04 |

### Sensibilidad

| Escenario | LTV ÷ inversión | Recuperación |
|---|:-:|:-:|
| Base ($300/mes) | 8.9 | 3.8 meses |
| Precio −25 % ($225) | 6.4 | 5.2 meses |
| Churn +25 % (3.75 %) | 7.1 | — |
| CAC +25 % ($900) | 7.5 | 4.4 meses |
| **Precio de entrada sugerido por las entrevistas ($250)** | **7.2** | **4.6 meses** |
| **Mediana de las entrevistas ($210)** | **5.9** | **5.6 meses** |

!!! success "Qué palanca mueve más el resultado: el precio"
    Aun con la mediana de pago de las [40 entrevistas](semana3.md#resultados-40-entrevistas) ($210), cada cliente devuelve casi **6 veces** lo que cuesta conseguirlo. La regla solo se rompe si más del **8.9 % de los clientes cancela cada mes**. El modelo aguanta bajar el precio; lo que no aguanta es perder clientes.

---

## 2. Pitch de 3 minutos

Seis partes con tiempo y palabras máximas (346 palabras en total).

| Parte | Tiempo | Máx. palabras | Texto |
|---|:-:|:-:|---|
| **1 · Problema** | 35 s | 76 | Cada año se roban más de cuatro mil tractocamiones asegurados en México, y ocho de cada diez robos son con violencia. Los ladrones usan inhibidores que apagan el GPS y la red. En ese momento la central queda ciega, el paro de motor no llega y, después, la aseguradora duda del chofer. Un dueño de flota nos lo dijo así: "el paro de motor, sin señal, es un adorno". |
| **2 · Solución** | 35 s | 76 | Nervik es una cuña de nueve centímetros que se conecta al puerto de diagnóstico del tractocamión y solo escucha. Cuando todos los satélites caen de golpe con el camión en marcha, reconoce el inhibidor en menos de cinco segundos, enciende la alerta en cabina y guarda, sin depender de la nube, un expediente firmado que nadie puede alterar. Al volver la señal, avisa a la central y entrega la evidencia. |
| **3 · Evidencia** | 35 s | 76 | Entrevistamos a cuarenta personas del sector a través de nuestras familias: choferes, dueños, coordinadores y ajustadores. Treinta y cinco de cuarenta prefieren alerta y evidencia antes que el paro de motor. Los dos dueños que sufrieron un robo esperaron hasta setenta y cinco días el pago del seguro por un hueco de señal. Los ajustadores confirman que ese hueco despierta sospecha de autorrobo. |
| **4 · Negocio** | 35 s | 76 | Vendemos el equipo instalado en mil ochocientos pesos y una suscripción de trescientos pesos al mes por camión: menos que una sola ruta con custodia. Hoy ya pagan entre doscientos veinte y dos mil doscientos pesos al mes por rastreo. Nuestro mercado alcanzable son cuarenta y seis mil tractocamiones de flotas medianas. Cada suscripción deja doscientos setenta pesos al mes y recuperamos lo invertido en un cliente en menos de cuatro meses. |
| **5 · Equipo y estado** | 15 s | 32 | Somos tres ingenieros mecatrónicos de la Ibero Puebla. El firmware, la app y la API ya funcionan juntos en simulación; el prototipo físico está en protoboard. |
| **6 · Lo que pedimos** | 25 s | 54 | Buscamos dos flotas de Puebla y un broker de seguros para un piloto de diez unidades durante noventa días, y financiamiento para producirlas. El éxito será simple: que una aseguradora acepte un expediente de Nervik. Cuando el jammer apaga todo, Nervik sigue contando lo que pasó. |

### 5 preguntas difíciles del jurado

| Pregunta | Respuesta | Dónde está la evidencia |
|---|---|---|
| ¿Por qué venden el equipo con pérdida? | El hardware cuesta $2,095 y se vende en $1,800: es un subsidio de $295 que se recupera en el segundo mes de suscripción. Con DFM-B el costo baja a $1,789 | [Semana 8](semana8.md#3-costo-unitario-de-manufactura-mxn-100-u-10-u) |
| Sus entrevistados pagarían $210, ¿por qué cobran $300? | Los que ya sufrieron un robo pagarían $330 y las flotas de 10+ camiones $250. Con $210 el negocio sigue sano (LTV ÷ inversión de 5.9) | [Semana 3](semana3.md#sintesis) y la sensibilidad de arriba |
| Motive ya detecta bloqueos, ¿qué los hace distintos? | Motive avisa al reconectar. Nervik decide dentro del camión y entrega un expediente firmado que un tercero puede comprobar | [Semana 4](semana4.md#4-mapa-competitivo) |
| ¿Funciona en un camión de verdad? | Funciona en simulación con 11 pruebas automáticas; el piloto de 90 días es la prueba en ruta | [Semana 8](semana8.md#reporte-de-prototipo-semana-8) |
| ¿Qué pasa si la aseguradora no acepta el expediente? | El registro sigue sirviendo para la operación: defender al chofer, auditorías de clientes y cobro de estadías. Pero el precio de $300 se apoya en la aseguradora | [Semana 3](semana3.md#sintesis) |

---

## 3. Guion de la demo de 7 minutos

| Tramo | Tiempo | Quién opera | Qué se hace y se dice | Plan B |
|---|:-:|---|---|---|
| **1 · Contexto** | 0:00–1:00 | Mauro | Un tractocamión sale de Puebla de madrugada. Mostramos la Cuña Guardián y dónde va en la cabina | Foto de la cuña instalada si no se puede mostrar físicamente |
| **2 · Camino principal** | 1:00–3:00 | Andrik | Se conecta el dispositivo al simulador J1939, pasa la prueba de 30 s y la app muestra la unidad **protegida** en el mapa | Video grabado de la instalación y del monitor en vivo |
| **3 · Evento provocado** | 3:00–4:30 | Andrik | En el simulador se tiran todos los satélites con el camión en marcha: se enciende la alerta en cabina y la app pasa a **nivel 3** | Reproducir el evento con el simulador desde la laptop, sin el hardware |
| **4 · Fallo manejado** | 4:30–5:30 | Andrik | Se corta la red del dispositivo: los eventos quedan en cola y **se envían solos al reconectar** | Mostrar la cola de eventos en la consola de la API |
| **5 · Compra** | 5:30–6:30 | Juan Pablo | En la landing se aparta una unidad del lote piloto, como lo haría un dueño de flota | Captura de pantalla del formulario enviado |
| **6 · Cierre** | 6:30–7:00 | Mauro | Se abre el expediente y se **verifica la firma en el navegador**. Cierre: "cuando el jammer apaga todo, Nervik sigue contando lo que pasó" | PDF del expediente de ejemplo |

**Congelamiento:** después del último ensayo solo se corrigen errores críticos.

---

## 4. Ruta de las dos últimas semanas

| Semana | Tarea | Responsable |
|---|---|---|
| **A · Construir y conectar** | Conectar el prototipo físico con la app; pruebas T1 a T3 | Andrik |
| | Publicar la landing y medir apartados | Andrik y Juan Pablo |
| | Checklist regulatorio y búsqueda en el IMPI | Mauro |
| | Secciones 1 a 16 de la memoria del proyecto final | Todo el equipo |
| | **Punto de control:** el dato llega del sensor a la pantalla sin intervención | Andrik |
| **B · Probar, corregir y contar** | 5 pruebas de usuario (2 cruzadas con otro equipo) | Juan Pablo y Mauro |
| | Pruebas T4 a T6 y correcciones críticas | Andrik |
| | Pitch grabado, revisado y reescrito | Mauro |
| | Demo ensayada 3 veces con cronómetro y video de respaldo | Todo el equipo |
| | README, diagrama de arquitectura y manual de usuario | Andrik y Juan Pablo |
| | Secciones 17 a 22, resumen ejecutivo y anexos | Todo el equipo |

---

## 5. Checklist regulatorio

| Tema | Por qué importa | Estado |
|---|---|---|
| Uso de inhibidores (art. 190 Bis LFTR y 168 Ter CPF) | Fabricar, vender o usar jammers es ilegal; Nervik **solo los detecta** | ✅ VERIFICADO |
| Homologación del módem (SIM7080G) ante el IFT | Sin certificado no se puede vender un equipo con radio celular | Requisito antes de vender |
| Protección de datos personales (LFPDPPP) | El equipo registra ubicación ligada a un chofer: requiere aviso de privacidad | Requisito antes de vender |
| Valor probatorio (NOM-151) | Para que el expediente sirva como evidencia ante terceros | Requisito antes de vender |
| No interferir con el vehículo | Solo escucha el bus J1939: no manda órdenes ni apaga el motor | ✅ Por diseño (requisito I-02) |
| Facturación electrónica y términos de servicio | Necesarios para cobrar la suscripción | Requisito antes de vender |

---

## Preguntas para responder al salir

1. **¿En qué frontera del sistema es más probable que falle?** Entre el **dispositivo y la red celular**: es justo la que el jammer ataca y la que más varía en carretera. Registro: cada evento lleva un contador consecutivo y la API marca los huecos en la cadena de firmas. Le sigue la frontera **camión → dispositivo**, porque el acceso a J1939 cambia entre marcas.
2. **¿CAC, LTV y relación?** CAC $720, LTV $9,001 y relación **8.9**. La palanca que más mueve el resultado es el **precio**, seguida de la cancelación mensual.
3. **¿Qué tema regulatorio puede impedir vender?** La **homologación del módem ante el IFT**. Hay que confirmarla en el registro de equipos homologados del IFT antes de comprar el lote piloto.
4. **¿Qué evidencia hay para cada parte del pitch?** Problema: AMIS/AMESIS y entrevistas. Solución: prototipo en simulación. Evidencia: 40 entrevistas. Negocio: modelo de las semanas 7 y 8. El piloto de 90 días aporta la prueba en ruta y la revisión de la aseguradora.
5. **¿Camino principal, evento provocado y plan B?** Instalación → unidad protegida → caída de satélites provocada en el simulador → alerta de nivel 3 → expediente verificado. El plan B de cada tramo es el simulador en la laptop y un video de respaldo.

## Conclusión

Los números por cliente son más sólidos que los del negocio completo: cada cliente se paga en menos de seis meses aun con el precio más bajo que mencionaron los entrevistados. El siguiente paso es **evidencia de campo**: el piloto en ruta y la revisión de un expediente por una aseguradora, contado en 3 minutos.
