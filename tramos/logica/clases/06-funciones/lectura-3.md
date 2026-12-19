# Decidí con los turnos de guardia

Para decidir qué es una relación finita entre dos conjuntos, seguí estos pasos.

1. **Fijá el dominio y el codominio.** La misma lista de pares puede ser sobreyectiva con un codominio y no con otro.
2. **¿Es función?** Recorré las filas. Si una está vacía o tiene dos ✓, nombrala y pará: inyectiva y sobreyectiva son palabras para funciones.
3. **¿Inyectiva?** Recorré las columnas. Si una tiene dos ✓, nombrá los dos elementos que chocan.
4. **¿Sobreyectiva?** Buscá una columna vacía. Si no hay ninguna, decí que recorriste todas.
5. **¿Tiene inversa?** Solo si es biyectiva. Si no lo es, decí qué condición le falla a f⁻¹ y en qué elemento.

Escribí siempre la fila, la columna o la preimagen que decide cada respuesta. Así otra persona puede comprobarla con la tabla.

## Probalo sin modelo

Caso ficticio. Un laboratorio arma los turnos de guardia de una semana. Las personas son G = {Inés, Joel, Lía, Mora} y los días, D = {lun, mar, mié, jue, vie}. La planilla, que llamamos turno, le asigna a cada persona su día.

| persona | día |
|---|---|
| Inés | mar |
| Joel | lun |
| Lía | jue |
| Mora | mar |

Decidí en papel y anotá qué fila, qué columna o qué preimagen decide cada respuesta.

1. ¿Es turno una función de G en D?
2. ¿Es inyectiva? ¿Es sobreyectiva?
3. ¿Tiene inversa?

Después imaginá dos cambios a la vez: Mora pasa al miércoles y el viernes deja de ser día de guardia, así que la semana queda en {lun, mar, mié, jue}. Volvé a decidir 2 y 3. Si hay inversa, escribila como conjunto de pares. Guardá tus respuestas antes del chequeo.

## Para llevarte

- Una relación de A en B es una función si cada elemento de A tiene exactamente una imagen: un elemento sin imagen o con dos alcanza para refutarlo.
- Que dos elementos compartan imagen no rompe una función: la vuelve no inyectiva.
- Inyectiva es «cada columna con a lo sumo un ✓» y sobreyectiva, «cada columna con al menos uno». La inversa es función solo si valen las dos.
- Si el dominio tiene más elementos que el codominio, siempre hay un choque.

> **Fuente.** Adaptación de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §3.2 (definiciones 3.8, 3.9 y 3.11), §3.3 (proposición 3.13) y §3.4, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se convirtieron las definiciones en un procedimiento a mano con un caso ficticio propio.
