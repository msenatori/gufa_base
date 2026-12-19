# Del inventario a las aristas

En el video, un grafo dirigido es un conjunto de vértices y un conjunto de aristas, y cada arista es un par ordenado: la que va de un vértice a otro no es la misma que la que vuelve. Este bloque usa esa idea para pasar a un grafo los datos de un dominio de prueba.

## El dominio de prueba

Caso ficticio. Una organización de prueba tiene un dominio con cinco usuarios, tres grupos y cinco equipos. Su inventario junta datos de tres clases:

- **Membresía.** «ana es miembro del grupo ventas». Un grupo da a sus miembros los privilegios que tiene él.
- **Administración.** «el grupo ventas es administrador de pc-01». Quien administra un equipo puede ejecutar programas en él.
- **Sesión.** «bruno tiene una sesión abierta en pc-01». Cuando alguien inicia sesión en un equipo, sus credenciales pueden quedar en la memoria de ese equipo, y quien lo administra puede llegar a sacarlas. Que haya una sesión no asegura que estén; dice que es posible.

## Qué dice una flecha

Para buscar por dónde podría avanzar alguien que robó una cuenta, cada arista u → z se lee así: **quien controla u consigue, con eso, el control o los privilegios de z**. Es la convención de las herramientas que arman grafos de ataque: el sentido de la flecha es el sentido del ataque o del privilegio.

## Un caso resuelto

Cuatro datos del inventario, uno por uno. La pregunta es siempre la misma: si controlo el primero, ¿qué consigo?

1. «ana es miembro del grupo ventas». Quien controla la cuenta de ana tiene los privilegios de ventas: la arista es (ana, ventas).
2. «bruno es miembro del grupo ventas». Igual: (bruno, ventas).
3. «el grupo ventas es administrador de pc-01». Con los privilegios de ventas se ejecutan programas en pc-01: (ventas, pc-01).
4. «bruno tiene una sesión abierta en pc-01». La frase empieza por bruno, pero controlar la cuenta de bruno no da nada sobre pc-01 por esta sesión. Al revés sí: quien controla pc-01 puede sacar las credenciales de bruno. La arista es (pc-01, bruno).

El orden de las palabras de la frase no decide el sentido; lo decide qué se consigue. Con los cuatro datos:

$$
N = \{\text{ana}, \text{bruno}, \text{ventas}, \text{pc-01}\}
$$

$$
E = \{(\text{ana}, \text{ventas}),\ (\text{bruno}, \text{ventas}),\ (\text{ventas}, \text{pc-01}),\ (\text{pc-01}, \text{bruno})\}
$$

```mermaid
flowchart LR
  accTitle: Cuatro datos del inventario como grafo dirigido
  accDescr: ana y bruno tienen flechas hacia el grupo ventas. De ventas sale una flecha hacia pc-01. De pc-01 sale una flecha hacia bruno.
  A[ana] -->|miembro de| Ve[ventas]
  B[bruno] -->|miembro de| Ve
  Ve -->|administra| P[pc-01]
  P -->|guarda la sesión de| B
```

Fijate que (bruno, ventas) está en E y (ventas, bruno) no: son pares distintos.

## Un grafo dirigido es una relación

Un grafo dirigido es un par G = (N, E): N es un conjunto no vacío de nodos (también se dicen vértices) y E ⊆ N × N es un conjunto de pares ordenados, las aristas (*edges*). La arista (u, z) va de u, su **origen**, a z, su **destino**. Como E es un subconjunto de N × N, es una relación en N, como las de la clase 05: acá, la relación «controlar u da directamente el control de z».

Algunos libros permiten aristas de un nodo a sí mismo, los bucles (*self-loops*), y otros no. En este dominio no hay ninguno.

> **Fuentes.** La definición con pares ordenados es una adaptación de colaboradores de Wikipedia, [Grafo dirigido](https://es.wikipedia.org/w/index.php?title=Grafo_dirigido&oldid=161341339), sección «Definición formal», [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). Cambios: los nodos se llaman N y no V, se admiten bucles, como en Mathematics for Computer Science, y los ejemplos son propios. Qué significa cada clase de dato y el sentido de las flechas son un resumen propio de SpecterOps, [About BloodHound Edges](https://bloodhound.specterops.io/resources/edges/overview), [MemberOf](https://bloodhound.specterops.io/resources/edges/member-of), [AdminTo](https://bloodhound.specterops.io/resources/edges/admin-to) y [HasSession](https://bloodhound.specterops.io/resources/edges/has-session), documentación con licencia [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0), que se enlaza. El dominio, sus nombres y sus datos son ficticios. La misma definición, con *tail* y *head*, está en Mathematics for Computer Science, definición 9.0.1, y en el video de MIT OpenCourseWare, que solo se enlazan.
