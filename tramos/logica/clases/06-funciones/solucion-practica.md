# Volvé a tu primera predicción

## Las funciones en el libro

El libro corrige los ejercicios 1 a 3 en el momento. Acá va solo lo que agrega esta clase.

1. De persona a número falla la unicidad: el libro dice que hay personas con dos números. También podría fallar la existencia, con una persona sin teléfono, y el libro no lo menciona. De número a persona vuelve a fallar la unicidad: un teléfono fijo puede ser de varias personas.
2. Que 1 no tenga imagen es una falla de la existencia. Que 2 tenga dos imágenes, a y c, es una falla de la unicidad. Cualquiera de las dos alcanza.
3. Con dominio y codominio finitos del mismo tamaño, ninguna de las dos es obligatoria: en {1, 2, 3} → {1, 2, 3}, la función que manda todo a 1 no es inyectiva ni sobreyectiva. Pero no puede ser solo una de las dos. Si es inyectiva, las n filas ponen sus n ✓ en columnas distintas, y como hay n columnas, ninguna queda vacía. Si es sobreyectiva, las n columnas necesitan al menos un ✓ cada una, y como hay solo n ✓, ninguna puede tener dos. Con conjuntos infinitos esto cambia: en Sets, Logic, Computation, §3.2, ejemplo 3.10, el sucesor x + 1 de ℕ en ℕ es inyectivo y no es sobreyectivo, porque 0 no es imagen de nadie.

## Números de usuario

1. u = {(lucas, 1000), (mía, 1001), (nahuel, 1002), (olivia, 1001)}. No es una función de U en N: la existencia falla en pablo, que no está en ningún par.
2. Con (pablo, 1003), u es una función. Las preimágenes son u⁻¹(1000) = {lucas}, u⁻¹(1001) = {mía, olivia}, u⁻¹(1002) = {nahuel} y u⁻¹(1003) = {pablo}. No es inyectiva, por mía y olivia. Es sobreyectiva: ninguna preimagen está vacía.
3. El sistema no puede saber si mostrar mía u olivia. A la inversa le falla la unicidad en 1001, que tiene dos imágenes.
4. Cambiar un número dentro de N no alcanza: hay cinco usuarios y cuatro números, así que siempre queda un choque. Hay que sumar un número, por ejemplo 1004, y dárselo a olivia (o a mía). Con N' = {1000, 1001, 1002, 1003, 1004}, u es biyectiva y su inversa es {(1000, lucas), (1001, mía), (1002, nahuel), (1003, pablo), (1004, olivia)}. Cada número tiene una sola fila con un ✓.
5. No. Una función inyectiva de U en N pondría los cinco ✓ en columnas distintas, y N tiene cuatro columnas. Es el argumento de las palomas.

## Encadenar funciones

1. nombre ∘ dueño = {(a1, lucas), (a2, olivia), (a3, mía), (a4, lucas)}. Le asigna a cada archivo el nombre de su dueño.
2. No es inyectiva: (nombre ∘ dueño)⁻¹(lucas) = {a1, a4}. No es sobreyectiva sobre U: las preimágenes de nahuel y de pablo están vacías. nombre es biyectiva, pero recibe lo que le da dueño, y dueño ya tenía un choque, (dueño)⁻¹(1000) = {a1, a4}, y no llega a 1002 ni a 1003. Una biyección después no deshace un choque ni cubre lo que no le llega.
3. No. dueño ∘ nombre aplicaría primero nombre, que da un usuario, y después dueño, que espera un archivo. Para componer g ∘ f, las imágenes de f tienen que estar en el dominio de g.
4. Las cuatro preguntas del ejercicio 20 de Levin:
   - **Si f y g son inyectivas, g ∘ f es inyectiva.** Tomá x y x' con g(f(x)) = g(f(x')). Como g es inyectiva, f(x) = f(x'). Como f es inyectiva, x = x'.
   - **Si f y g son sobreyectivas, g ∘ f es sobreyectiva.** Tomá un z cualquiera de C. Como g es sobreyectiva, hay un y de B con g(y) = z. Como f es sobreyectiva, hay un x de A con f(x) = y. Entonces (g ∘ f)(x) = z.
   - **Si g ∘ f es inyectiva, f es inyectiva, y g puede no serlo.** Si f(x) = f(x'), entonces g(f(x)) = g(f(x')), y por la inyectividad de g ∘ f, x = x'. Para g, un ejemplo: f: {1} → {a, b} con f(1) = a, y g: {a, b} → {5} con g(a) = g(b) = 5. g ∘ f es inyectiva porque su dominio tiene un solo elemento, y g no lo es.
   - **Si g ∘ f es sobreyectiva, g es sobreyectiva, y f puede no serlo.** Cada z de C es g(f(x)) para algún x, así que es imagen de f(x) por g. Con el mismo ejemplo, g ∘ f es sobreyectiva sobre {5} y f no llega a b.

## Un dictamen sobre los códigos de descarga

Las preimágenes de la muestra son {informe.pdf, fotos.zip} para 41, {informe-v2.pdf, clave.txt} para 17, {backup.tar} para 08 y {notas.md} para 63.

- **(i)** La conclusión y la razón son correctas. Cada archivo está en una sola fila con un solo código: es una función. Que dos archivos compartan el 41 la hace no inyectiva, no deja de ser función.
- **(ii)** La conclusión es correcta, pero la razón no la sostiene. No es inyectiva por los choques en 41 y en 17. Que el 00 no tenga preimagen muestra que no es sobreyectiva, que es otra propiedad. De hecho, seis archivos en cien códigos nunca pueden cubrirlos todos.
- **(iii)** Es falsa. Un 17 también lo da informe-v2.pdf. Que el código coincida dice que el archivo está en la preimagen de 17, no cuál de sus elementos es.
- **(iv)** Es falsa. Con más códigos que archivos, una función inyectiva es posible, pero no obligatoria: el programa podría seguir dándoles el mismo código a dos archivos. El argumento de las palomas va en un solo sentido. Asegura un choque si hay más archivos que códigos, pero no asegura que no haya choques si hay menos.

**La muestra.** No es inyectiva (41 y 17) ni sobreyectiva (00, entre otros). Para hacerla inyectiva hay que cambiar al menos dos códigos, uno de cada choque: por ejemplo, el de fotos.zip y el de clave.txt, a códigos que no estén en la muestra. Con uno solo queda el otro choque.

**Los 250 archivos.** Sí se puede asegurar que dos comparten código, con muestra o sin ella: son 250 archivos y 100 códigos. Una función de un conjunto de 250 elementos en uno de 100 no puede ser inyectiva.

**Lo que la tabla no demuestra.** La tabla muestra seis pares, no cómo se calcularon. No demuestra que el programa sea una función del contenido: que el mismo contenido dé siempre el mismo código, y que el código no dependa del nombre del archivo. Tampoco dice nada de los otros 244 archivos, ni de si alguien puede fabricar un archivo con el código que quiera. Con cien códigos posibles, alcanzaría con probar archivos hasta dar con uno. Un buen dictamen dice que un código que coincide sirve para notar errores de descarga. Para confiar en él contra alguien que cambia el archivo a propósito, hay que saber cómo se calcula y qué tan difícil es fabricar un archivo con un código dado. Aun así, mientras haya más archivos posibles que códigos, la coincidencia nunca prueba que el archivo sea el mismo.

Para agregar un séptimo archivo sin romper la inyectividad alcanza con darle un código que no use ninguno de los seis. Con 101 archivos no se puede: son más archivos que los 100 códigos.

> **Fuente de la resolución.** Resolución propia. Los problemas 3.5 y 3.6 de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), el ejercicio 20 y la pregunta de lectura 2 de Oscar Levin no publican soluciones: no hubo con qué cotejar. Cada función se comprobó recorriendo sus filas y sus columnas. El ejemplo del sucesor sale del ejemplo 3.10 de Sets, Logic, Computation, §3.2. Las respuestas de los ejercicios 1 a 3 de Levin quedan en el libro y no se copian.
