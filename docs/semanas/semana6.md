# Semana 6 · Generación y selección de concepto de diseño

## Objetivo de la semana

Generar al menos **tres conceptos completos** (artefacto, app y página de venta), elegir uno con una **matriz de Pugh** y comprometerlo en un **boceto técnico** con cotas, materiales y wireframes. La PDS fija lo que no se discute: dimensiones, IP54, montaje sin perforar, tres LED y dos botones.

**Restricción:** debe poder fabricarse con medios universitarios (impresora 3D, CNC básica y componentes disponibles en México).

---

## 1. Tabla morfológica

Prompt a Claude en rol de diseñador industrial; el equipo agregó dos variantes propias antes de cerrarla.

| Parámetro | Variante A | Variante B | Variante C |
|---|---|---|---|
| **Forma de carcasa** | Caja rectangular compacta (FDM) ■ | Perfil en cuña biselado (FDM/SLA) ● | Cápsula redondeada anti-agarre (FDM/SLA o silicón) ▲ |
| **Montaje** | Cinta adhesiva automotriz ■ | Soporte desmontable con cinchos ● | Base atornillada a puntos existentes ▲ |
| **Indicador de estado** | LED RGB único ■ | Tres LED: energía, enlace, alerta ● | Pantalla OLED pequeña ▲ |
| **Material y acabado** | PLA/PETG mate ■ | PETG liso, carcasa cerrada ● | ABS/ASA mate (cámara cerrada) ▲ |
| **Interfaz física** | Un botón multifunción ■ | Dos botones: reinicio y prueba ● | Sin controles; botón de servicio protegido ▲ |
| **Energía** | Solo alimentación vehicular ■ | 12/24 V con DC-DC | Vehicular + batería LiFePO₄ ●▲ |
| **Protección y ubicación** | Oculto bajo el tablero ■ | Compartimento protegido con soporte ● | Sellos IP54 cerca de la interfaz ▲ |

Leyenda: ● **C1 Cuña Guardián** (elegido) · ■ **C2 Caja Discreta** (datum) · ▲ **C3 Cápsula Lisa**.

## 2. Analogías tecnológicas

| Parámetro | Analogía (sector) | Lógica que trasplantamos |
|---|---|---|
| Indicador | Panel de advertencias de avión (aeronáutica) | Una luz, un significado: tres LED separados en vez de un RGB |
| Indicador | Detector de humo (hogar) | Destello tenue de "vivo" + botón de autoprueba |
| Protección | Cámara domo antivandalismo (seguridad urbana) | Superficie lisa sin aristas de agarre |
| Protección | Caja negra de vuelo (aeronáutica) | Lo importante es que el registro sobreviva, no esconder el aparato |

**Variante nueva para la tabla:** cuña con aristas redondeadas en la cara expuesta (FDM con chaflanes a 45°).

---

## 3. Los tres conceptos

| | C1 · Cuña Guardián | C2 · Caja Discreta (datum) | C3 · Cápsula Lisa |
|---|---|---|---|
| Forma | Cuña biselada a 30° | Caja rectangular | Cápsula redondeada |
| Montaje | Soporte con 2 cinchos | Cinta adhesiva | Base atornillada |
| Indicador | 3 LED | LED RGB | OLED |
| Material | PETG liso | PLA/PETG mate | ABS/ASA |
| Energía | Vehicular + LiFePO₄ | Solo vehicular | Vehicular + LiFePO₄ |
| Analogía | Caja negra + panel de avión | Etiqueta rastreadora adhesiva | Domo antivandalismo |
| Manufactura | Se imprime sin soportes apoyada en el plano de 30° | La más simple | El ABS se deforma; necesita soportes |
| Headline de landing | "Cuando el jammer apaga todo, Nervik sigue contando lo que pasó" | "Rastreo anti-jammer que se instala en 5 minutos" | "Imposible de arrancar, imposible de ignorar" |

**Instalación del C1 en lenguaje de usuario:**

1. Escanear el QR de la caja.
2. Conectar el cable al conector verde de 9 pines.
3. Colocar la cuña inclinada hacia abajo y apretar los cinchos.
4. Esperar la prueba de 30 s.
5. Confirmar los tres LED fijos.

---

## 4. Matriz de Pugh

9 criterios, **45 % del peso en deseabilidad**. Datum: **C2 · Caja Discreta**.

| Criterio (peso) | Tipo | C1 Cuña Guardián | C2 Caja Discreta | C3 Cápsula Lisa |
|---|---|:-:|:-:|:-:|
| Instalación sin herramientas (15 %) | Deseabilidad | S | datum | − |
| Estado legible sin app (12 %) | Deseabilidad | + | datum | + |
| Resistencia a manipulación (13 %) | Deseabilidad | + | datum | + |
| Confianza del acabado (5 %) | Deseabilidad | S | datum | + |
| Costo por unidad a 10 u (15 %) | Factibilidad | − | datum | − |
| Complejidad de ensamble (10 %) | Factibilidad | − | datum | − |
| Compatible con FDM y JLCPCB (10 %) | Factibilidad | S | datum | − |
| IP54 y 60 °C en cabina (10 %) | Factibilidad | + | datum | + |
| Tiempo de prototipo (10 %) | Factibilidad | S | datum | − |
| **Puntuación ponderada** | | **+10** | **0** | **−20** |

!!! success "Ganador: C1 · Cuña Guardián (+10)"
    Gana en legibilidad, resistencia a manipulación y desempeño a 60 °C, sin perder la instalación sin herramientas ni la compatibilidad con FDM, donde la cápsula cae.

    - **Riesgo principal:** el costo por unidad (15 % del peso). Se ataca en la [revisión DFM de la semana 8](semana8.md).
    - **Iteración:** tomar de la cápsula las aristas redondeadas y la junta de silicón IP54.

---

## 5. Boceto técnico de la Cuña Guardián

![Boceto técnico de la Cuña Guardián con vista frontal, lateral, superior sin tapa y sección transversal](https://andrik-09.github.io/ProyectoIngIV/recursos/imgs/semana6/boceto-tecnico.png)

| Aspecto | Especificación |
|---|---|
| Dimensiones | 90 × 60 × 25 mm; plano inclinado a 30° de 25 a 15 mm de alto |
| Materiales | PETG negro con pared de 2 mm; guías de luz de PETG translúcido; junta de silicón IP54; cinchos de nailon |
| Componentes | PCB de 4 capas de 80 × 32 mm sobre rieles; celda 18650 en cuna inferior; antenas lejos de la celda; prensaestopa lateral para el cable J1939 |
| Ensamble | Tapa con 2 ganchos + 2 tornillos autorroscantes; se abre para cambiar la batería |

---

## 6. Wireframes de la app

La pantalla responde **una sola pregunta: ¿están atacando alguna unidad ahora?**

```text
┌──────── Estado normal ─────────┐   ┌──────── Estado de alerta ───────────┐
│ Flota · 24 unidades            │   │ Flota · 1 alerta                    │
│ Todo en orden: 24 de 24        │   │ ⚠ TR-0417 · Nivel 3                 │
│ protegidas                     │   │ Sin señal desde 22:45               │
│ [ mapa con unidades en ruta ]  │   │ Última posición 22:44, km 162       │
│ TR-0417 México–Puebla  ● prot. │   │ México–Puebla                       │
│ TR-0388 Puebla–Veracruz● prot. │   │ GNSS: 0 satélites · LTE: perdido    │
│ TR-0402 En patio   ○ sin viaje │   │ En movimiento sin posición          │
│            [ Ver unidad ]      │   │ Bitácora firmada: íntegra           │
└────────────────────────────────┘   │       [ Activar protocolo ]         │
                                     └─────────────────────────────────────┘
┌─ Instalación 1/3 ─┐  ┌─ Instalación 2/3 ──┐  ┌─ Instalación 3/3 ─────┐
│ Escanea el QR     │  │ Conecta el cable al│  │ Prueba de 30 s:       │
│ Elige la unidad:  │  │ puerto de 9 pines  │  │ ✓ energía  ✓ J1939    │
│ TR-0417           │  │ y fija con 2       │  │ ✓ GNSS  … red celular │
│   [ Siguiente ]   │  │ cinchos            │  │     [ Terminar ]      │
└───────────────────┘  │ [ Ya está conectado]│  └───────────────────────┘
                       └────────────────────┘
```

**Omisión deliberada:** no hay gráficas de RPM o combustible, datos crudos del bus ni botón de paro de motor.

---

## 7. Defensa del concepto (3 minutos)

1. **Qué es:** una cuña de 9 × 6 cm que se conecta al puerto de 9 pines y se fija con dos cinchos; tres luces fijas indican que está protegida.
2. **Por qué esta y no las otras:** le gana a la caja adhesiva en legibilidad, resistencia a tirones y temperatura; le gana a la cápsula, que necesita desarmador y ABS.
3. **Riesgo y mitigación:** el costo por unidad; se reduce quitando insertos y probando con un fixture de pogo pins.

## Conclusión

Generar tres conceptos evitó decidir por gusto: la cápsula era la más atractiva, pero la matriz mostró que no se puede fabricar bien con nuestros medios. La cuña ganó porque **su forma tiene una función**: desvía golpes y protege la conexión. Y omitir en la app todo lo que no responde "¿están atacando una unidad?" es tan importante como el hardware.
