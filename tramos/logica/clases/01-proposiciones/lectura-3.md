# Dos maneras de leer una regla

Dos fórmulas son **equivalentes** si dan el mismo resultado para cada combinación de sus letras. Para separarlas alcanza una fila distinta. Para justificar la equivalencia con una tabla, tenés que cubrirlas todas.

Armá la tabla con una columna por letra distinta. Cada letra nueva duplica los casos porque puede valer V o F en cada caso anterior. Con $n$ letras hay $2^n$ filas. Una letra repetida conserva su valor dentro de la fila.

Para tres letras, escribí cuatro V y cuatro F en la primera columna. En la segunda alterná de a dos y en la tercera de a una. Así cada par de las primeras columnas aparece una vez con la tercera en V y otra con la tercera en F.

En cada fila resolvé primero lo que está entre paréntesis. Reservá una columna para cada resultado parcial. Marcá el **conector principal**, la operación que hacés al final para obtener el valor de la fórmula completa.

## Probá sin modelo

¿Dan siempre lo mismo $P \lor (P \land Q)$ y $P$? Decidilo en papel. Guardá tu evidencia para el chequeo.

## Para llevarte

Antes de comparar columnas, revisá qué afirma cada letra, qué parte combina cada signo y si las filas de ambas tablas están en el mismo orden.

> Adaptación de P. D. Magnus, Tim Button, Robert Trueman y Richard Zach, [forall x: Calgary, cap. 11](https://forallx.openlogicproject.org/html/Ch11.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se resumió el armado de filas y se agregó una comparación según el criterio del [cap. 12](https://forallx.openlogicproject.org/html/Ch12.html).
