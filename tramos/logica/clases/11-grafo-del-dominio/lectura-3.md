# Un grafo guardado en archivos

Para que un programa busque caminos en el grafo, el grafo tiene que estar en un archivo. En la práctica vas a leer el del dominio de prueba, guardado en dos archivos de texto: `nodos.csv`, con un renglón por nodo y su tipo, y `aristas.csv`, con un renglón por arista. Cada renglón de `aristas.csv` tiene tres columnas: `origen,destino,relacion`. Por ejemplo, el dato de la sesión de bruno es el renglón `pc-01,bruno,sesion_de`.

Hay otras formas de guardar el mismo grafo. Una **lista de adyacencia** (*adjacency list*) tiene, para cada nodo, la lista de los destinos de sus aristas: en el fragmento del bloque 1, ventas tiene la lista [pc-01] y pc-01 tiene la lista [bruno]. La matriz de adyacencia del bloque 2 es otra.

Antes de usar un archivo de aristas, pasalo por estos cuatro controles.

1. **El sentido.** Leé el encabezado y decí en voz alta un renglón con la regla de la flecha: «si controlo el origen, consigo el destino». Si la frase es falsa, las columnas están al revés.
2. **Los tipos.** En este dominio, cada relación va de ciertos tipos de nodo a otro: `miembro_de`, de un usuario o un grupo a un grupo; `admin_de`, de un usuario o un grupo a un equipo; `sesion_de`, de un equipo a un usuario. Un renglón que no respeta los tipos está invertido o mal escrito.
3. **Los nodos.** Cada nombre que aparece en `aristas.csv` tiene que estar en `nodos.csv`, con su tipo.
4. **La cuenta.** En tu tabla de grados, cada columna tiene que sumar la cantidad de renglones de aristas.

## Probalo sin modelo

Casos propios y ficticios, sobre los archivos del dominio de prueba.

**Caso A.** Un compañero arma la lista de nodos juntando los nombres distintos que aparecen en `aristas.csv`, cuenta 12 y escribe: «`nodos.csv` tiene 13 renglones, así que tiene uno repetido o un nodo que no existe». ¿Alcanza lo que hizo para concluir eso? ¿Qué harías para decidirlo?

**Caso B.** Otra herramienta del mismo equipo exporta las sesiones en un archivo `sesiones.csv` con las columnas `usuario,equipo`, en el orden en que se dice «bruno tiene una sesión abierta en pc-01». Una compañera pega esos renglones al final de `aristas.csv`, debajo del encabezado `origen,destino,relacion`, y les agrega `sesion_de`. ¿Qué aristas quedan en el grafo? ¿Cambia la suma de los grados? ¿Cuál de los cuatro controles lo detecta?

En papel, pasá cada caso por los controles. Guardá tus respuestas antes del chequeo.

## Para llevarte

- Un grafo dirigido es G = (N, E), con E ⊆ N × N: una relación en los nodos. La arista (u, z) y la (z, u) son distintas.
- En un grafo de ataque, el sentido de cada arista sale de qué se consigue al controlar el origen, no del orden de las palabras del dato: una sesión va del equipo al usuario.
- deg⁻(u) cuenta las aristas que llegan a u y deg⁺(u) las que salen. Cada suma da |E|, porque cada arista tiene un origen y un destino.
- Una lista de aristas, una lista de adyacencia y una matriz guardan el mismo grafo. Antes de leer una, fijate qué columna o qué lugar es el origen.

> **Fuentes.** La lista de adyacencia es una adaptación de colaboradores de Wikipedia, [Adjacency list](https://en.wikipedia.org/w/index.php?title=Adjacency_list&oldid=1366823976), introducción, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). Cambios: traducción, solo el caso dirigido y el ejemplo es propio. Los tipos de nodo de cada relación simplifican la sección *Edge Schema* de SpecterOps, que admite también un equipo como origen de una membresía o de una administración: [MemberOf](https://bloodhound.specterops.io/resources/edges/member-of), [AdminTo](https://bloodhound.specterops.io/resources/edges/admin-to) y [HasSession](https://bloodhound.specterops.io/resources/edges/has-session), documentación con licencia [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0), que se enlaza. El formato de los archivos, los controles y los dos casos son propios; los archivos y sus datos, ficticios.
