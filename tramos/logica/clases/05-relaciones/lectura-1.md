# ¿Quién le gana a quién?

En el video, Kevin juega con cuatro dados de Efron, que tienen caras con estos números.

- A: 4, 4, 4, 4, 0, 0
- B: 3, 3, 3, 3, 3, 3
- C: 6, 6, 2, 2, 2, 2
- D: 5, 5, 5, 1, 1, 1

Al tirar dos dados hay 6 × 6 = 36 resultados igual de probables. Decimos que x **le gana a** y si el dado x saca un número más alto en más de la mitad de esos resultados, es decir, en más de 18. Contando cara por cara se arma esta tabla. Cada celda dice en cuántos de los 36 resultados gana el dado de la fila.

| Fila contra columna | A | B | C | D |
|---|---|---|---|---|
| A | — | 24 | 16 | 12 |
| B | 12 | — | 24 | 18 |
| C | 20 | 12 | — | 24 |
| D | 24 | 18 | 12 | — |

## Una relación es un conjunto de pares

En «A le gana a B» importa el orden: no es lo mismo que «B le gana a A». Por eso se usan **pares ordenados** (*ordered pairs*). (x, y) y (y, x) son pares distintos si x ≠ y. En cambio, {x, y} = {y, x}, porque en un conjunto el orden no cuenta.

El **producto cartesiano** (*Cartesian product*) A × B es el conjunto de todos los pares (x, y) con x ∈ A e y ∈ B. Si A tiene n elementos y B tiene m, A × B tiene n · m.

Una **relación** (*relation*) en un conjunto es un subconjunto del producto de ese conjunto consigo mismo. Es la lista de los pares que cumplen una condición. Para los dados, los pares posibles son 4 · 4 = 16. La relación «le gana a» se queda con los que superan 18 en la tabla.

$$
G = \{(A, B),\ (B, C),\ (C, D),\ (D, A),\ (C, A)\}
$$

En lugar de (x, y) ∈ G también se escribe x G y. B y D empatan en 18, así que ni (B, D) ni (D, B) están en G.

Una relación en un conjunto finito se dibuja como un grafo dirigido: un punto por elemento y una flecha de x a y por cada par (x, y).

```mermaid
flowchart LR
  accTitle: La relación le gana a entre los dados de Efron
  accDescr: Cuatro dados, A, B, C y D. Hay flechas de A a B, de B a C, de C a D, de D a A y de C a A. Entre B y D no hay flecha.
  A --> B
  B --> C
  C --> D
  D --> A
  C --> A
```

## Tres propiedades, tres universales

Sea Q una relación en un conjunto. Cada propiedad es un universal con flecha, como los de la clase 03.

$$
\begin{aligned}
\text{reflexiva:}\quad & \forall x\ (x\,Q\,x) \\
\text{simétrica:}\quad & \forall x\,\forall y\ (x\,Q\,y \to y\,Q\,x) \\
\text{transitiva:}\quad & \forall x\,\forall y\,\forall z\ (x\,Q\,y \land y\,Q\,z \to x\,Q\,z)
\end{aligned}
$$

En el grafo, una relación **reflexiva** (*reflexive*) tiene un lazo en cada punto. Una **simétrica** (*symmetric*) tiene la flecha de vuelta para cada flecha. Una **transitiva** (*transitive*) tiene un atajo directo para cada camino de dos flechas.

## Un caso resuelto

Revisá G con cada propiedad y buscá un contraejemplo. Uno alcanza para refutar un universal.

- **¿Reflexiva?** Haría falta (A, A): A contra un dado igual a A. Dos dados iguales tienen las mismas chances, así que ninguno gana en más de la mitad de los resultados. Ningún dado se gana a sí mismo: G no es reflexiva.
- **¿Simétrica?** (A, B) ∈ G y (B, A) ∉ G. Un par alcanza: G no es simétrica.
- **¿Transitiva?** Recorré cada camino de dos flechas y fijate si está el atajo.

| Camino x → y → z | ¿(x, z) ∈ G? |
|---|---|
| A → B → C | no |
| B → C → D | no |
| B → C → A | no |
| C → D → A | sí |
| C → A → B | no |
| D → A → B | no |

El primer camino ya es un contraejemplo: A le gana a B, B le gana a C, y A no le gana a C. G no es transitiva. Es lo que Kevin aprovecha. Aunque A encabeza la cadena A, B, C, D, contra A elige D, que le gana en 24 de los 36 resultados.

Que un camino tenga atajo no prueba nada: C → D → A lo tiene. Para afirmar que una relación es transitiva hay que revisar todos los caminos de dos flechas.

> **Fuente.** Las caras de los dados siguen a los colaboradores de Wikipedia, [Dados no transitivos](https://es.wikipedia.org/w/index.php?title=Dados_no_transitivos&oldid=172585134), sección «Dados de Efron», [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Las definiciones son una adaptación de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §1.5 (definiciones 1.23 y 1.24, proposición 1.27), §2.1 (definición 2.1), §2.2 (definiciones 2.3 a 2.5) y §2.5 (definición 2.28), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Cambios: traducción, pares con paréntesis en lugar de ⟨x, y⟩, tabla de resultados calculada a partir de las caras, recorrido de caminos y diagrama propios.
