# La tabla leída por columnas

Para decidir si una relación es función se recorren las filas. Las columnas cuentan otra historia: cuántas entradas llegan a cada salida.

## La preimagen: una columna de la tabla

La **preimagen** (*preimage*) de un elemento y del codominio es el conjunto de los elementos del dominio que van a y:

$$
f^{-1}(y) = \{x \in A : f(x) = y\}
$$

Es la columna de y en la tabla. Siempre es un conjunto, que puede estar vacío o tener varios elementos. Existe para cualquier función, aunque f no tenga inversa: es una notación para «los que llegan a y».

En el hash de juguete de la lectura 1, h⁻¹(6) = {123, 132}, h⁻¹(9) = {405} y h⁻¹(0) = ∅.

## Inyectiva, sobreyectiva, biyectiva

Sea f: A → B una función.

- f es **inyectiva** (*injective*) si cada elemento de B es imagen de **a lo sumo uno** de A. Cada preimagen tiene cero o un elemento; en la tabla, cada columna tiene a lo sumo un ✓.
- f es **sobreyectiva** (*surjective*) si cada elemento de B es imagen de **al menos uno** de A, es decir, si ran(f) = B. Ninguna preimagen está vacía; cada columna tiene al menos un ✓.
- f es **biyectiva** (*bijective*) si es inyectiva y sobreyectiva: cada columna tiene exactamente un ✓.

Escritas como universales:

$$
\begin{aligned}
\text{inyectiva:}\quad & \forall x\, \forall x'\ \big(f(x) = f(x') \to x = x'\big) \\
\text{sobreyectiva:}\quad & \forall y \in B\ \ \exists x \in A\ \ f(x) = y
\end{aligned}
$$

A la inyectividad la refuta un **choque**: dos elementos distintos con la misma imagen, como los archivos del video. A la sobreyectividad, un elemento de B con la preimagen vacía.

Con h: P → C pasa esto.

- No es inyectiva: 123 ≠ 132 y h(123) = h(132) = 6.
- No es sobreyectiva: h⁻¹(0) = ∅.

Si cambiás el codominio por ran(h) = {6, 7, 9}, la misma regla da una función sobreyectiva, que sigue sin ser inyectiva. La inyectividad depende solo de los pares. La sobreyectividad depende también del codominio que elegiste.

## La inversa de una función

La relación inversa f⁻¹ da vuelta cada par, como en la clase 05: es la tabla con las filas y las columnas intercambiadas. Para que f⁻¹ sea una función de B en A, cada fila de la tabla nueva necesita exactamente un ✓. Esas filas son las columnas de la tabla de f.

- La existencia para f⁻¹ pide que cada columna de f tenga al menos un ✓: que f sea sobreyectiva.
- La unicidad para f⁻¹ pide que cada columna de f tenga a lo sumo un ✓: que f sea inyectiva.

Entonces la inversa de f es una función justo cuando f es biyectiva. En ese caso, f⁻¹(f(x)) = x para todo x de A.

## Más entradas que salidas

Si A tiene más elementos que B, ninguna función de A en B es inyectiva. Cada fila necesita su ✓. Si cada columna tuviera a lo sumo uno, habría a lo sumo tantos ✓ como columnas, que son menos que las filas. Es el argumento de las palomas del video: los archivos son las palomas y los códigos, los palomares.

## Completá el caso

Volvé a la oficina de la lectura 1. La función que le asigna a cada servidor quien lo administra es g = M⁻¹ = {(web, Ale), (vpn, Bruno), (db, Bruno)}, de S = {web, vpn, db} en A = {Ale, Bruno, Ceci}.

En tu hoja, armá la tabla de g con una fila por servidor y una columna por persona. Ya tenés una preimagen: g⁻¹(Ale) = {web}. Escribí las otras dos y decidí si g es inyectiva y si es sobreyectiva. ¿Tiene inversa? Después buscá el cambio más chico en quién administra cada servidor que haga que g tenga inversa.

> **Fuente.** Adaptación de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §3.2 (definiciones 3.8, 3.9 y 3.11) y §3.4 (definición 3.15 y el párrafo que la sigue, donde explica que para invertir f hace falta que sea inyectiva y sobreyectiva), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Cambios: traducción, lectura por filas y columnas, casos y argumento del conteo propios. La notación f⁻¹(y) para la preimagen, y la advertencia de que no es una función inversa, también están en Oscar Levin, [Discrete Mathematics: An Open Introduction, §5.2](https://discrete.openmathbooks.org/dmoi4/sec_structures-functions.html), subsección *Image and Inverse Image*, que solo se enlaza. El argumento de las palomas es el del video de Computerphile, que solo se enlaza.
