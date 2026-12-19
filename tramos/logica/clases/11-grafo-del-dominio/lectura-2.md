# Lo que entra y lo que sale

En el bloque anterior, cuatro datos del inventario quedaron como cuatro aristas. Este bloque cuenta, para cada nodo, cuántas aristas llegan y cuántas salen, y lo escribe en una tabla de ceros y unos. El porqué de la cuenta te toca completarlo.

## Grado de entrada y grado de salida

El **grado de entrada** de un nodo u, que se escribe deg⁻(u), es la cantidad de aristas que tienen a u como destino. El **grado de salida**, deg⁺(u), es la cantidad de aristas que tienen a u como origen. En el grafo de ataque, deg⁺(u) cuenta cuántas cosas se consiguen directamente al controlar u, y deg⁻(u), desde cuántos lugares se llega directamente a u.

Con las cuatro aristas del bloque anterior, (ana, ventas), (bruno, ventas), (ventas, pc-01) y (pc-01, bruno):

| nodo | deg⁻ (entran) | deg⁺ (salen) |
|---|---|---|
| ana | 0 | 1 |
| bruno | 1 | 1 |
| ventas | 2 | 1 |
| pc-01 | 1 | 1 |
| **suma** | **4** | **4** |

Un nodo con grado de entrada 0 se llama **fuente** (*source*): en este fragmento, ana, porque ningún dato da acceso a la cuenta de ana. Uno con grado de salida 0 se llama **sumidero** (*sink*); en este fragmento no hay.

## Las dos sumas

Las dos columnas suman 4, y E tiene 4 aristas. No es casualidad. En todo grafo dirigido finito:

$$
\sum_{u \in N} \deg^-(u) \;=\; \sum_{u \in N} \deg^+(u) \;=\; |E|
$$

**Para completar.** Te toca explicar por qué. Tomá una arista cualquiera (u, z). ¿A qué número de la columna de entrada le suma 1? ¿A cuál de la columna de salida? ¿Puede una arista sumar en dos filas de la misma columna, o en ninguna? Escribilo en tu hoja y probalo con una arista de un nodo a sí mismo.

## La matriz de adyacencia

Otra manera de guardar un grafo es una tabla con una fila y una columna por nodo. En la casilla de la fila u y la columna z va un 1 si (u, z) ∈ E, y un 0 si no. Es la **matriz de adyacencia** (*adjacency matrix*). Con el orden ana, bruno, ventas, pc-01:

$$
\begin{array}{c|cccc}
 & \text{ana} & \text{bruno} & \text{ventas} & \text{pc-01} \\ \hline
\text{ana} & 0 & 0 & 1 & 0 \\
\text{bruno} & 0 & 0 & 1 & 0 \\
\text{ventas} & 0 & 0 & 0 & 1 \\
\text{pc-01} & 0 & 1 & 0 & 0
\end{array}
$$

La fila de ventas tiene un solo 1, en la columna de pc-01: es la arista (ventas, pc-01). Sumá cada fila y cada columna y buscá esos números en la tabla de grados. Ojo: algunos textos usan la convención contraria, con el origen en la columna. Antes de leer una matriz, fijate cuál usa.

Guardá tus respuestas. En el tramo de video que sigue, mirá qué convención usa el video.

> **Fuentes.** Adaptación de colaboradores de Wikipedia, [Directed graph](https://en.wikipedia.org/w/index.php?title=Directed_graph&oldid=1351816889), sección *Indegree and outdegree* (los grados, las fuentes, los sumideros y la fórmula de la suma), y [Adjacency matrix](https://en.wikipedia.org/w/index.php?title=Adjacency_matrix&oldid=1384538875), sección *Directed graphs* (las dos convenciones), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). Cambios: traducción, otro orden, los grafos y las tablas son propios y el porqué de la suma queda para completar. Los mismos grados y la misma fórmula están en Mathematics for Computer Science, definición 9.1.1 y lema 9.1.2, y la matriz en §9.3, que solo se enlazan.
