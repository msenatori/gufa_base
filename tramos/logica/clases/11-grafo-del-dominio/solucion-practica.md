# Volvé a tu primera predicción

## Grafos dirigidos en Mathematics for Computer Science

1. El libro llama *tail* (cola) al origen y *head* (cabeza) al destino, y escribe ⟨u→z⟩ la arista que va de u a z; también la representa con el par ordenado (u, z).
2. Las aristas de la figura 9.1 son (a, b), (a, d), (b, c), (b, d), (c, b) y (d, c). Con la fila como origen y el orden a, b, c, d, la matriz es

   $$
   \begin{array}{c|cccc}
    & a & b & c & d \\ \hline
   a & 0 & 1 & 0 & 1 \\
   b & 0 & 0 & 1 & 1 \\
   c & 0 & 1 & 0 & 0 \\
   d & 0 & 0 & 1 & 0
   \end{array}
   $$

   Coincide con A_H de §9.3, que usa la misma convención. Si te dio la traspuesta, con las filas cambiadas por las columnas, usaste la columna como origen.
3. Grados de entrada: a 0, b 2, c 2, d 2. Grados de salida: a 2, b 2, c 1, d 1. Las dos sumas dan 6, las aristas de la figura, como dice el lema 9.1.2.
4. deg⁺(1) = 12, porque 1 divide a los doce números, también a sí mismo. deg⁻(12) = 6: los divisores de 12 entre 1 y 12 son 1, 2, 3, 4, 6 y 12. deg⁻(7) = 2: solo 1 y 7 dividen a 7. Hay 12 bucles, porque todo número se divide a sí mismo; el libro lo dice al presentar los bucles en §9.2.
5. **Problema 9.1.** Se demuestra por inducción en m el enunciado P(m): «todo grafo dirigido finito con m aristas tiene suma de grados de entrada igual a m». Caso base: con m = 0, todos los grados de entrada son 0 y la suma es 0. Paso: sea G un grafo con k + 1 aristas, y sea (u, z) una de ellas. Al sacarla queda un grafo G′ con los mismos nodos y k aristas; por la hipótesis P(k), aplicada a G′, la suma de sus grados de entrada es k. Volver a poner (u, z) suma 1 al grado de entrada de z y no cambia ningún otro, así que en G la suma es k + 1. La hipótesis se usa en G′, y por eso tiene que valer para todo grafo con k aristas, no para uno en particular. El libro no publica soluciones: no hubo con qué cotejar, y el paso se comprobó con la figura 9.1, sacando y volviendo a poner (c, b).

## Relaciones con flechas en Levin

1. Una relación en A es un subconjunto de A × A: los dos lugares del par toman valores del mismo conjunto. Una relación entre A y B es un subconjunto de A × B. Un grafo dirigido es una relación en el conjunto de nodos.
2. Los pares son (1, 1), (2, 1), (2, 2), (3, 1), (3, 3), (4, 1), (4, 2), (4, 4), (5, 1), (5, 5), (6, 1), (6, 2), (6, 3) y (6, 6): 14 en total. El libro trae la misma lista.
3. deg⁺(6) = 4, porque 6 es múltiplo de 1, 2, 3 y 6; deg⁻(1) = 6, porque todos son múltiplos de 1. En la figura 9.5, restringida a 1 a 6, las flechas van al revés: hay una de 2 a 6 porque 2 divide a 6, y en «es múltiplo de» la flecha va de 6 a 2. Al invertir todas las flechas, el grado de entrada de cada nodo pasa a ser su grado de salida y al revés, y la matriz cambia filas por columnas.
4. Levin dice que no es un grafo porque hay elementos relacionados consigo mismos y porque el orden importa: en su libro, un grafo tiene aristas que son conjuntos de dos vértices, sin orden y sin bucles. Habla después de un multigrafo dirigido. Mathematics for Computer Science define el grafo dirigido con pares ordenados y admite bucles. No se contradicen: usan palabras distintas para cosas distintas. Antes de usar un resultado de un libro, fijate qué definición usa.

## El grafo del dominio de prueba

1. Hay 5 usuarios, 3 grupos y 5 equipos: 13 nodos. Hay 14 renglones de aristas. Los 14 pasan los controles del sentido y de los tipos.
2. El dibujo tiene las vueltas soporte → srv-archivos → carla → soporte y bruno → ventas → pc-01 → bruno, y pc-viejo suelto, sin ninguna flecha.
3. La tabla de grados:

   | nodo | deg⁻ | deg⁺ | | nodo | deg⁻ | deg⁺ |
   |---|---|---|---|---|---|---|
   | ana | 0 | 1 | | soporte | 2 | 2 |
   | bruno | 1 | 2 | | admins-dominio | 1 | 1 |
   | carla | 1 | 2 | | pc-01 | 2 | 2 |
   | diego | 1 | 1 | | pc-02 | 1 | 1 |
   | eli | 1 | 0 | | srv-archivos | 1 | 1 |
   | ventas | 2 | 1 | | dc-01 | 1 | 0 |
   | | | | | pc-viejo | 0 | 0 |

   Las dos columnas suman 14.
4. Fuentes: ana y pc-viejo. Sumideros: eli, dc-01 y pc-viejo. Aislado: pc-viejo. Que ana sea fuente dice que ningún dato del inventario da acceso a su cuenta desde otro nodo, no que su cuenta no se pueda robar. Que eli y dc-01 sean sumideros dice que el inventario no registra nada que se consiga desde ellos, no que no tengan privilegios. pc-viejo no tiene ninguna arista registrada: el grafo no dice por qué.
5. La lista de adyacencia: ana: [ventas]; bruno: [ventas, soporte]; carla: [soporte, pc-01]; diego: [admins-dominio]; eli: []; ventas: [pc-01]; soporte: [pc-02, srv-archivos]; admins-dominio: [dc-01]; pc-01: [bruno, eli]; pc-02: [diego]; srv-archivos: [carla]; dc-01: []; pc-viejo: [].
6. Con el orden bruno, carla, eli, ventas, soporte, pc-01:

   $$
   \begin{array}{c|cccccc}
    & \text{bruno} & \text{carla} & \text{eli} & \text{ventas} & \text{soporte} & \text{pc-01} \\ \hline
   \text{bruno} & 0 & 0 & 0 & 1 & 1 & 0 \\
   \text{carla} & 0 & 0 & 0 & 0 & 1 & 1 \\
   \text{eli} & 0 & 0 & 0 & 0 & 0 & 0 \\
   \text{ventas} & 0 & 0 & 0 & 0 & 0 & 1 \\
   \text{soporte} & 0 & 0 & 0 & 0 & 0 & 0 \\
   \text{pc-01} & 1 & 0 & 1 & 0 & 0 & 0
   \end{array}
   $$

   Tiene 7 unos. En este grafo de seis nodos, carla tiene grado de entrada 0 y soporte grado de salida 0, aunque en el dominio completo no son ni fuente ni sumidero: las aristas que les faltan van a nodos que quedaron afuera.
7. El programa escribe, entre otras, «pc-01 entran 2 salen 2», «eli entran 1 salen 0» y «pc-viejo entran 0 salen 0», y al final «suma de entradas: 14 suma de salidas: 14». Si tu tabla no coincide, buscá primero un renglón leído al revés: cambia dos filas a la vez.

## Un dictamen sobre el informe del equipo

- **(i) Falsa.** En `aristas.csv` aparecen 12 nombres distintos y el dominio tiene 13 nodos: pc-viejo no tiene aristas y solo está en `nodos.csv`. La lista de aristas no puede mostrar un nodo aislado.
- **(ii) La conclusión es verdadera para estos archivos, pero la razón no la sostiene.** Revisados renglón por renglón, no hay repetidos y todos pasan el control de tipos. Pero la cuenta no podía detectarlo: cada renglón suma 1 a una entrada y 1 a una salida, esté repetido, invertido o bien. Con un renglón más, `bruno,pc-01,sesion_de`, las dos sumas darían 15, igual que los renglones.
- **(iii) La primera parte es verdadera y la conclusión no se sigue.** Ningún renglón tiene a ana como destino. Pero el grado de entrada 0 solo dice que el inventario no registra cómo llegar a la cuenta de ana desde otro nodo; no mide si es fácil robarla, por ejemplo con un correo engañoso. Y desde ana salen aristas: quien la robe consigue los privilegios de ventas y, con ellos, pc-01.
- **(iv) La primera parte es verdadera y la conclusión es falsa.** En este grafo no sale ninguna arista de eli. Pero sacarla de los archivos borra el renglón `pc-01,eli,sesion_de`: quedan 13 aristas y pc-01 pasa de grado de salida 2 a 1. El grafo pierde un dato del dominio: las credenciales de eli pueden quedar en pc-01, algo que importa si alguien pregunta cómo se llega a eli.

**Un control para renglones invertidos.** Para cada renglón, buscar en `nodos.csv` el tipo del origen y del destino y comprobar que la relación los admite. `pc-01,bruno,sesion_de` pasa: va de un equipo a un usuario. `bruno,pc-01,sesion_de` no pasa: el origen es un usuario.

**Lo que los controles no demuestran.** El control de tipos no detecta un renglón invertido cuando los dos sentidos respetan los tipos, como una membresía entre dos grupos, ni un renglón repetido, que se detecta buscando renglones iguales. Ningún control de los archivos demuestra que el inventario esté completo, ni que una sesión deje de verdad credenciales en el equipo.

**Si todo coincidía.** Un renglón repetido deja las dos sumas iguales a los renglones y pasa el control de tipos. Lo detecta comparar la cantidad de renglones con la de renglones distintos.

> **Fuentes.** Las respuestas del primer bloque remiten a Mathematics for Computer Science, capítulo 9, y las del segundo a Levin, §2.6, que solo se enlazan; sus soluciones no se copian. La lista de pares del ejemplo 2.6.5 se calculó a mano y se comparó con la del libro. El resto son casos propios y ficticios; la tabla de grados se comprobó con el programa grados.py.
