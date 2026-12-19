# Una sola imagen

En el video, un algoritmo de hash toma un archivo y devuelve un código. Lo que lo hace útil es que el mismo archivo da siempre **un solo** código. Esa condición, «de cada entrada sale una sola salida», es la que separa una función de cualquier otra relación.

## De la relación a la función

En la clase 05, una relación unía elementos de un mismo conjunto. Ahora los pares salen de un conjunto A y llegan a otro, B: una **relación de A en B** es un subconjunto de A × B.

Una **función** (*function*) de A en B, que se escribe f: A → B, es una relación de A en B que cumple dos condiciones.

$$
\begin{aligned}
\text{existencia:}\quad & \forall x \in A\ \ \exists y \in B\ \ (x, y) \in f \\
\text{unicidad:}\quad & \forall x\, \forall y\, \forall z\ \big((x, y) \in f \land (x, z) \in f \to y = z\big)
\end{aligned}
$$

Si (x, y) ∈ f, se escribe f(x) = y y se dice que y es la **imagen** (*image*) de x. A es el **dominio** (*domain*) y B, el **codominio** (*codomain*). El **recorrido** (*range*) es el conjunto de las imágenes: ran(f) = {f(x) : x ∈ A}, que está incluido en B.

Las dos condiciones son universales, así que cada una se refuta con un solo elemento de A:

- la existencia, con un elemento de A que no está en ningún par;
- la unicidad, con un elemento de A que está en dos pares con segundos elementos distintos.

Ninguna de las dos le pide nada a B. Un elemento de B puede ser imagen de varios elementos de A, o de ninguno.

## Un caso resuelto: un hash de juguete

Caso propio. El algoritmo más simple que propone Tom Scott es sumar los dígitos. Acá va una versión chica. El dominio es P = {123, 132, 405, 999}, el codominio es C = {0, 1, …, 9} y h(x) es el último dígito de la suma de los dígitos de x.

| x | suma de los dígitos | h(x) |
|---|---|---|
| 123 | 6 | 6 |
| 132 | 6 | 6 |
| 405 | 9 | 9 |
| 999 | 27 | 7 |

Como conjunto de pares, h = {(123, 6), (132, 6), (405, 9), (999, 7)}.

- **Existencia.** Los cuatro elementos de P están en algún par.
- **Unicidad.** La cuenta da un solo resultado: cada elemento de P aparece una sola vez como primer elemento.

Entonces h: P → C es una función. Que 123 y 132 tengan la misma imagen, 6, no la refuta. Que 0, 1, 2, 3, 4, 5 y 8 no sean imagen de nadie, tampoco: ran(h) = {6, 7, 9}.

## Un caso que no es función

Caso ficticio. En una oficina, A = {Ale, Bruno, Ceci} son personas y S = {web, vpn, db} son servidores. La relación «administra» es M = {(Ale, web), (Bruno, vpn), (Bruno, db)}. En la tabla, cada fila es una persona y cada columna, un servidor.

| M | web | vpn | db |
|---|---|---|---|
| **Ale** | ✓ | | |
| **Bruno** | | ✓ | ✓ |
| **Ceci** | | | |

```mermaid
flowchart LR
  accTitle: La relación administra, de personas en servidores
  accDescr: Hay una flecha de Ale a web y dos flechas que salen de Bruno, una a vpn y otra a db. De Ceci no sale ninguna flecha.
  Ale --> web
  Bruno --> vpn
  Bruno --> db
  Ceci
```

- **Existencia.** Falla en Ceci: su fila está vacía.
- **Unicidad.** Falla en Bruno: su fila tiene dos ✓.

Cualquiera de las dos fallas alcanza: M no es una función de A en S. En una tabla, una relación es función si **cada fila tiene exactamente un ✓**. Las columnas no cuentan.

Ahora leé los mismos pares al revés: M⁻¹ = {(web, Ale), (vpn, Bruno), (db, Bruno)}, de S en A. Cada servidor tiene una sola persona que lo administra, así que M⁻¹ es una función de S en A. Una relación y su inversa se revisan por separado: que una no sea función no dice nada de la otra.

> **Fuente.** Adaptación de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §3.1 (definición 3.1: función, dominio, codominio y recorrido) y §3.3 (proposición 3.13: cuándo una relación es una función), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Cambios: traducción, pares con paréntesis en lugar de ⟨x, y⟩, condiciones escritas como universales, casos, tablas y diagrama propios. La misma definición, «una regla que le asigna a cada entrada exactamente una salida», está en Oscar Levin, [Discrete Mathematics: An Open Introduction, §5.2](https://discrete.openmathbooks.org/dmoi4/sec_structures-functions.html), que solo se enlaza. La idea de sumar los dígitos sale del video de Computerphile, que solo se enlaza.
