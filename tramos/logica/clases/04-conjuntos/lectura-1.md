# ¿Qué hay en cada lista?

Red de prueba ficticia. Una oficina tiene ocho equipos: web, vpn, wiki, dev, db, backup, print y nas. Un **conjunto** (*set*) es una colección de objetos que se toma como un solo objeto. Esos objetos son sus **elementos** (*elements*). Se escriben entre llaves y separados por comas. x ∈ A dice que x es elemento de A, y x ∉ A, que no lo es.

Un conjunto queda definido por sus elementos y nada más. El orden y las repeticiones no cuentan: {web, vpn} y {vpn, web, vpn} son el mismo conjunto. El conjunto sin elementos es el **conjunto vacío** (*empty set*), ∅. Al conjunto de todos los objetos que se revisan lo llamamos **universo** (*universe*), U. Cumple el papel del dominio de la clase 03.

$$
U = \{\text{web}, \text{vpn}, \text{wiki}, \text{dev}, \text{db}, \text{backup}, \text{print}, \text{nas}\}
$$

Hay dos listas.

- E: los equipos que responden desde internet, según el escáner. E = {web, vpn, wiki, dev}.
- S: los equipos que guardan datos sensibles, según el inventario. S = {vpn, wiki, db, backup}.

## Un caso resuelto

Cada operación arma un conjunto nuevo con una condición sobre cada elemento. La condición usa los conectores de la clase 01.

$$
\begin{aligned}
E \cap S &= \{x : x \in E \land x \in S\} \\
E \cup S &= \{x : x \in E \lor x \in S\} \\
E \setminus S &= \{x : x \in E \land x \notin S\}
\end{aligned}
$$

La **intersección** (*intersection*) E ∩ S junta los elementos que están en las dos. La **unión** (*union*) E ∪ S, los que están en al menos una. La **diferencia** (*difference*) E \ S, los de E que no están en S. Para calcularlas, recorré el universo de a un equipo, como las filas de una tabla.

| Equipo | x ∈ E | x ∈ S | E ∩ S | E ∪ S | E \ S |
|---|---|---|---|---|---|
| web | V | F | F | V | V |
| vpn | V | V | V | V | F |
| wiki | V | V | V | V | F |
| dev | V | F | F | V | V |
| db | F | V | F | V | F |
| backup | F | V | F | V | F |
| print | F | F | F | F | F |
| nas | F | F | F | F | F |

Cada columna nueva se lee hacia abajo y da un conjunto: los equipos con V.

- E ∩ S = {vpn, wiki}. Es la lista de prioridad: expuestos y con datos sensibles.
- E ∪ S = {web, vpn, wiki, dev, db, backup}. Tiene seis elementos y no ocho, porque vpn y wiki están en las dos listas y cuentan una sola vez.
- E \ S = {web, dev}. En cambio, S \ E = {db, backup}: la diferencia depende del orden.

Para contar una unión sin listarla, |A| es la cantidad de elementos de A y |A ∪ B| = |A| + |B| − |A ∩ B|: se resta lo que se contó dos veces. Acá, |E ∪ S| = 4 + 4 − 2 = 6.

Los dos extremos: si A y B no comparten elementos, |A ∪ B| = |A| + |B|. Si todos los elementos de B están en A, |A ∪ B| = |A|.

Los equipos que no están en ninguna lista forman U \ (E ∪ S) = {print, nas}. La diferencia con el universo se llama **complemento** (*complement*).

El diagrama de Venn muestra lo mismo con regiones. Cada equipo queda en un solo lugar del rectángulo.

![Diagrama de Venn: un rectángulo U con dos círculos que se superponen, E a la izquierda y S a la derecha. Solo en E están web y dev. En la parte común, vpn y wiki. Solo en S, db y backup. Fuera de los dos círculos, print y nas.](img/red-e-s.svg)

Volvé al video. ¿Qué hizo Sal Khan con el 3 al armar la unión? Contestalo de memoria en el chequeo.

> **Fuente.** Adaptación de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), cap. 1, §1.1 y §1.4, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Las definiciones de universo y de complemento, con redacción propia, siguen a los colaboradores de Wikipedia, [Álgebra de conjuntos](https://es.wikipedia.org/w/index.php?title=%C3%81lgebra_de_conjuntos&oldid=174054917), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Traducción, red ficticia, cuadro de pertenencia por elemento y diagrama propio.
