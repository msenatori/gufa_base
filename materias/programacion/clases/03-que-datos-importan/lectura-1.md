# Del mapa al dibujo (6 min)

Caso ficticio. Queremos que cada puente se pueda señalar por separado. ¿Qué tiene que aparecer en el dibujo?

Un **grafo** (*graph*) es un dibujo de puntos y conexiones. Acá cada punto o **vértice** (*vertex*) representa una zona donde se puede caminar sin cruzar un puente. Cada línea o **arista** (*edge*) representa un puente. Dos líneas pueden tener los mismos extremos.

**Ejemplo resuelto.** Coloco N arriba, I en el medio y S abajo, en una columna. Pongo J a la derecha de I. Una isla ocupa un punto, no todo el contorno que tenía en el mapa: para elegir el puente siguiente solo necesito saber dónde estoy.

| Extremos | Una letra por puente |
| --- | --- |
| N e I | a, b |
| I y S | c, d |
| N y J | e |
| S y J | f |
| I y J | g |

Trazo dos curvas separadas de N a I, una con a y otra con b. Repito con c y d entre I y S. Desde J trazo una línea hacia cada uno de los otros tres puntos. No uso flechas: puedo volver por el mismo puente. Si dos trazos se cruzan en el papel, eso no crea una zona nueva.

**Control.** Cuento cuatro puntos y siete líneas. Eso solo no alcanza: si dibujo e entre N y S en vez de N y J, sigo contando siete. Por eso leo cada letra y sus dos extremos y los cotejo con la tabla.

Un **recorrido** (*walk*) empieza en un punto y sigue líneas conectadas, en orden. Desde N, b y después g llevan a I y luego a J. Desde N no puedo empezar por g: no toca N. Comprobá estos dos intentos con la punta del lápiz y después tapá la tabla.

Fuente: [Levin ©2013–2019, Graph Theory](https://discrete.openmathbooks.org/dmoi3/ch_graphtheory.html) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)). Traducción y adaptación del dibujo con letras y control propio.
