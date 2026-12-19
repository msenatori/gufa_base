# Un número, n restos

En el repaso, cada caso base de las fichas de 4 arrancaba una cadena de números con el mismo resto al dividir por 4. Esta lectura mira esos restos: cuántos hay, cómo se calculan también con números negativos y cómo agrupan a todos los enteros.

## La división entera

Dividir 23 por 4 da 5 y sobran 3: 23 = 4 · 5 + 3. Lo que sobra tiene que ser menor que 4, porque si sobraran 4 o más, entraría otra vez el 4. En general, para dividir un entero a por un entero n ≥ 1:

$$
a = q \cdot n + r \qquad \text{con} \qquad 0 \le r < n
$$

Para cada a y cada n hay un solo cociente q y un solo resto r que cumplen las dos condiciones. Es la **división entera**, o [división euclídea](https://es.wikipedia.org/w/index.php?title=Divisi%C3%B3n_eucl%C3%ADdea&oldid=166428543) (*Euclidean division*). En Levin se llama *division algorithm*. El cociente es el entero más grande q con q · n ≤ a, y el resto es lo que falta para llegar a a.

## Con números negativos

La condición 0 ≤ r < n vale también si a es negativo. Con −7 y n = 4:

- −7 = 4 · (−1) − 3 deja un «resto» de −3, que no cumple 0 ≤ r.
- Con un cociente menos, −7 = 4 · (−2) + 1. Ahora r = 1, que está entre 0 y 3.

El resto de dividir −7 por 4 es 1, no 3 ni −3. Fijate que 4 · (−2) = −8 es el múltiplo de 4 más grande que no pasa de −7. Si una cuenta te da un resto negativo, sumale n al resto y restale 1 al cociente.

## Las clases de restos

Con n fijo, cada entero tiene uno de n restos posibles: 0, 1, …, n − 1. Si se agrupan los enteros por su resto, quedan n conjuntos, las **clases de restos** módulo n (*remainder classes* o *residue classes*). Módulo 4 son estas:

| Resto | Clase de restos módulo 4 |
|---|---|
| 0 | {…, −8, −4, 0, 4, 8, 12, 16, …} |
| 1 | {…, −7, −3, 1, 5, 9, 13, 17, …} |
| 2 | {…, −6, −2, 2, 6, 10, 14, 18, …} |
| 3 | {…, −5, −1, 3, 7, 11, 15, 19, …} |

Dos cosas se ven en la tabla:

- **Cada clase avanza de a 4.** Sumar o restar 4 a un número no cambia su resto: −7, −3, 1, 5 y 9 dejan resto 1.
- **Cada entero está en una sola fila**, porque su resto es único. Las clases no se superponen y entre todas cubren los enteros: forman una **partición** (*partition*) de los enteros.

Las cadenas de las fichas de 4 son pedazos de estas filas. El paso que agrega una ficha de 4 nunca cambia de fila, y por eso hace falta un caso base en cada una:

```mermaid
flowchart LR
  accTitle: Cuatro cadenas, una por resto
  accDescr: Desde cada caso base, sumar 4 lleva al siguiente número de la misma clase. 12 lleva a 16 y a 20, con resto 0. 13 lleva a 17 y a 21, con resto 1. 14 lleva a 18 y a 22, con resto 2. 15 lleva a 19 y a 23, con resto 3. Ninguna flecha cambia de resto.
  A["12 · resto 0"] --> B["16"] --> C["20"]
  D["13 · resto 1"] --> E["17"] --> F["21"]
  G["14 · resto 2"] --> H["18"] --> I["22"]
  J["15 · resto 3"] --> K["19"] --> L["23"]
```

> **Fuentes.** Adaptación de colaboradores de Wikipedia, [División euclídea](https://es.wikipedia.org/w/index.php?title=Divisi%C3%B3n_eucl%C3%ADdea&oldid=166428543), sección «División euclídea con números enteros» (la condición 0 ≤ r < |b| y que con ella el cociente y el resto son únicos), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es), y de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §2.3, ejemplo 2.13 (las n clases módulo n), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Cambios: traducción; los ejemplos, la tabla, el diagrama y la regla para los restos negativos son propios. Las clases módulo 5 con números negativos están en Oscar Levin, [Discrete Mathematics: An Open Introduction, §6.2](https://discrete.openmathbooks.org/dmoi4/sec_addtops-numbth.html), *Remainder Classes*, ejemplo 6.2.2, que solo se enlaza.
