# ¿Qué cambia si movés un paréntesis?

**Ayuda permitida.** Papel, lápiz y esta consigna. Primer intento de memoria, sin apuntes, calculadora ni asistencia. Después de guardar cada intento, consultá las secciones indicadas para revisar el método. No abras las soluciones del libro. Podés repartir los bloques en días distintos.

Antes de comprobar cada resultado, anotá qué esperás encontrar y en qué fila. Conservá la primera versión. En cada revisión registrá qué verificaste, qué cambiaste y qué queda sin demostrar.

## Volvé a tomar el pedido (35 min)

Menú ficticio. Usá S para «trae sopa» y E para «trae ensalada». Escribí una fórmula para cada pedido.

1. Al menos una de las dos, quizá ambas.
2. Exactamente una de las dos.
3. Ninguna de las dos.
4. Que no vengan las dos juntas.

Armá una sola tabla con filas VV, VF, FV, FF. En cada casilla poné V si el plato cumple el pedido. Leé cada fila como si fueras a servirla y explicá en palabras qué pedidos satisface. Buscá el menor conjunto de platos que permita distinguir los cuatro pedidos por sus respuestas. Justificá por qué no alcanza con menos.

Contrastá las palabras clave con [§§5.2–5.3, parte II](https://forallx.openlogicproject.org/html/Ch5.html). En el libro, T significa verdadero y F, falso.

**Para retomar**, guardá las cuatro fórmulas y los platos elegidos. Al volver, reconstruí la columna de «ninguna» sin mirar.

## Dos formas de rechazar un pedido (40 min)

En la [parte III, capítulo 11](https://forallx.openlogicproject.org/html/Ch11.html), trabajá con los ejercicios A.6 y C.2. En A.6 comparamos por separado los dos lados del signo central. En C.2 los corchetes agrupan igual que los paréntesis.

- A.6. Compará $\neg(A \lor B)$ con $\neg A \land \neg B$.
- C.2. Calculá $\neg[(X \land Y) \lor (X \lor Y)]$.

Usá VV, VF, FV, FF. Dejá una columna por operación y rodeá cada salida final. Traducí cada expresión al menú usando la primera letra de cada par para sopa y la segunda para ensalada. Indicá qué pedido reproduce cada una. Probá quitar el término $(X \land Y)$ junto con el «o» que lo conecta. ¿Cambia algún resultado? Justificá sin contar signos.

**Para retomar**, guardá las columnas originales bajo los nombres A.6 y C.2. Al volver, reconstruí el caso FV de las dos antes de mirar tus cuentas.

## Un cambio de agrupación (50 min)

Resolvé el ejercicio B.3 del mismo capítulo. Compará las reglas

$$
(A \lor B) \land C
$$

$$
A \lor (B \land C)
$$

Usá el orden VVV, VVF, VFV, VFF, FVV, FVF, FFV, FFF. Dibujá los dos circuitos en papel y calculá la salida de cada unión de cables. Marcá las filas en que cambiar un circuito por el otro tendría consecuencias. Describí en una frase qué tienen en común esas filas.

Ahora tapá las salidas y tratá de detectar el cambio ensayando solo casos con C verdadera. Registrá qué concluirías con esa restricción y qué prueba agregarías. Contrastá el cálculo con tu dibujo siguiendo las señales en cada fila que separa los circuitos.

**Para retomar**, guardá B.3 con sus ocho filas y los dos dibujos. Al volver, explicá sin mirar en qué se diferencian las últimas operaciones.

## Una revisión independiente (45 min)

En el ejercicio B.1 se propone reemplazar $(A \land B) \land C$ por $A \land (B \land C)$. Redactá una recomendación sobre el reemplazo y adjuntá evidencia completa que otra persona pueda reproducir.

Después resolvé A.9, $\neg[(C \lor A) \lor B]$. Escribí una segunda fórmula que produzca la misma salida usando únicamente negaciones de letras y conjunciones. Verificá la equivalencia y proponé un caso que detecte si alguien olvidó negar B en tu segunda fórmula.

**Para retomar**, guardá las tablas y el caso de prueba. En el campo de práctica dejá la clave del menú, las columnas iniciales de A.6, C.2 y B.3 con su orden, y tu recomendación con evidencia. Antes de abrir la resolución, pasá al contraste automático con esas columnas. Después volvé a la resolución y localizá la primera operación que explique cada diferencia. Si todo coincidió, cambiá una entrada y comprobá tu nueva predicción.

> Adaptación de P. D. Magnus, Tim Button, Robert Trueman y Richard Zach, [forall x: Calgary, cap. 11](https://forallx.openlogicproject.org/html/Ch11.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se seleccionaron y reorganizaron A.6, C.2, B.3, B.1 y A.9 y se agregó la verificación con el menú del [cap. 5](https://forallx.openlogicproject.org/html/Ch5.html).
