**Ayuda permitida:** sin ayuda en el primer intento de cada bloque, con papel y esta consigna. Al cerrar cada bloque, documentación: las secciones de *Mathematics for Computer Science* y de *Discrete Mathematics* de Levin que se indican, en inglés, y la documentación de Python para el programa del tercer bloque. Antes de abrir una solución, la resolución o correr el programa, anotá qué esperás ver.

# El grafo del dominio de prueba

Antes de escribir una arista, decí en voz alta «si controlo el origen, consigo el destino». Conservá los intentos aunque los corrijas.

## Grafos dirigidos en Mathematics for Computer Science (35 min)

Abrí [Mathematics for Computer Science](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook_pdf/), de Lehman, Leighton y Meyer, el libro del curso del video, en el capítulo 9.

1. Leé la definición 9.0.1. ¿Qué nombres usa el libro para el origen y el destino de una arista, y cómo escribe la arista que va de u a z?
2. Mirá el grafo de la figura 9.1, sin seguir leyendo. Escribí su conjunto de aristas como pares ordenados y su matriz de adyacencia, con las filas y las columnas en el orden a, b, c, d y la fila como origen. Después buscá en §9.3 la matriz que el libro llama A_H y compará casilla por casilla.
3. Leé en §9.1 la definición 9.1.1 y el lema 9.1.2. Calculá el grado de entrada y el de salida de cada nodo de la figura 9.1 y comprobá el lema con tus números.
4. La figura 9.5 dibuja la relación de divisibilidad en {1, 2, …, 12}: hay una arista de a a b cuando a divide a b. Antes de contar en el dibujo, predecí deg⁺(1), deg⁻(12), deg⁻(7) y cuántos bucles tiene. Después contá en la figura.
5. **Problema 9.1** (*Problems for Section 9.1*). Demostrá por inducción en la cantidad de aristas que, en todo grafo dirigido finito, la suma de los grados de entrada es igual a la cantidad de aristas. Marcá el renglón donde usás la hipótesis. El libro no publica soluciones: anotá cómo comprobaste tu demostración.

**Para retomar**, guardá la matriz de la figura 9.1 y tus predicciones de la figura 9.5. Al volver, explicá sin mirar qué se suma para obtener un grado de salida en la matriz.

## Relaciones con flechas en Levin (25 min)

Abrí [Discrete Mathematics: An Open Introduction, §2.6](https://discrete.openmathbooks.org/dmoi4/sec_gt-relations.html), de Oscar Levin.

1. Leé *Relations Generally* hasta la definición 2.6.3. ¿Qué diferencia hay entre una relación en un conjunto A y una relación entre dos conjuntos A y B?
2. En el ejemplo 2.6.5, antes de abrir la solución, escribí como pares ordenados la relación «es múltiplo de» en {1, 2, 3, 4, 5, 6}, con (a, b) cuando a es múltiplo de b, y dibujala con flechas. Compará tu lista con la del libro.
3. Calculá deg⁺(6) y deg⁻(1) en tu dibujo. Compará tu relación con la de la figura 9.5 de Mathematics for Computer Science, restringida a los números de 1 a 6: ¿qué cambió en las flechas? ¿Qué les pasa a los grados de cada nodo, y a las filas y columnas de la matriz, cuando se invierten todas las flechas?
4. Levin dice que esta relación no es un grafo, y Mathematics for Computer Science la dibuja como grafo dirigido. Buscá en el texto de Levin por qué lo dice. ¿Se contradicen los dos libros, o usan definiciones distintas?

**Para retomar**, guardá los dos dibujos. Al volver, decí sin mirar qué cambia en un grafo dirigido cuando se invierten todas sus aristas.

## El grafo del dominio de prueba (60 min)

Caso ficticio. Estos son los dos archivos del dominio de prueba de la clase. Copialos en un editor de texto y guardalos, cada uno con su nombre, en una carpeta de tu computadora. Este es el grafo dado que van a usar las clases siguientes del tramo.

`nodos.csv`:

```text
id,tipo
ana,usuario
bruno,usuario
carla,usuario
diego,usuario
eli,usuario
ventas,grupo
soporte,grupo
admins-dominio,grupo
pc-01,equipo
pc-02,equipo
srv-archivos,equipo
dc-01,equipo
pc-viejo,equipo
```

`aristas.csv`:

```text
origen,destino,relacion
ana,ventas,miembro_de
bruno,ventas,miembro_de
bruno,soporte,miembro_de
carla,soporte,miembro_de
carla,pc-01,admin_de
diego,admins-dominio,miembro_de
ventas,pc-01,admin_de
soporte,pc-02,admin_de
soporte,srv-archivos,admin_de
admins-dominio,dc-01,admin_de
pc-01,bruno,sesion_de
pc-01,eli,sesion_de
pc-02,diego,sesion_de
srv-archivos,carla,sesion_de
```

1. **Los archivos.** Contá los nodos de cada tipo y los renglones de aristas, sin contar los encabezados. Pasá cada renglón de `aristas.csv` por los controles del sentido y de los tipos de la lectura 3.
2. **El dibujo.** Dibujá el grafo a mano, con una forma distinta para usuarios, grupos y equipos.
3. **Los grados.** Armá a mano la tabla con deg⁻ y deg⁺ de los 13 nodos. Comprobá las dos sumas.
4. **Fuentes, sumideros y aislados.** Nombrá las fuentes, los sumideros y los nodos aislados. Para cada uno, escribí qué dice del dominio y qué no dice: el grafo solo tiene lo que registró el inventario.
5. **La lista de adyacencia.** Escribí la lista de adyacencia de los 13 nodos.
6. **Una matriz.** Escribí la matriz de adyacencia del grafo que queda con solo los nodos bruno, carla, eli, ventas, soporte y pc-01, en ese orden, con las aristas que van entre ellos. Comprobá que las filas y las columnas den los grados de ese grafo de seis nodos, no los del dominio completo.
7. **El programa.** Guardá este programa como `grados.py` en la misma carpeta. Lee los dos archivos y escribe los grados de cada nodo. Antes de correrlo con `python3 grados.py`, anotá qué esperás que escriba para pc-01, eli y pc-viejo. Después compará toda tu tabla con la salida.

   ```python
   import csv
   from collections import Counter

   with open("nodos.csv", encoding="utf-8") as archivo:
       nodos = [fila["id"] for fila in csv.DictReader(archivo)]

   entran, salen = Counter(), Counter()
   with open("aristas.csv", encoding="utf-8") as archivo:
       for fila in csv.DictReader(archivo):
           salen[fila["origen"]] += 1
           entran[fila["destino"]] += 1

   for nodo in nodos:
       print(f"{nodo:15} entran {entran[nodo]}  salen {salen[nodo]}")
   print("suma de entradas:", sum(entran.values()), "  suma de salidas:", sum(salen.values()))
   ```

   Python es gratuito. Si no podés instalarlo, cotejá tu tabla con la resolución y anotá que no corriste el programa.

**Para retomar**, guardá los dos archivos, el dibujo y la tabla de grados: los vas a usar en las clases siguientes. Al volver, decí sin mirar qué renglón de `aristas.csv` representa la sesión de eli y por qué va en ese sentido.

## Un dictamen sobre el informe del equipo (45 min)

Caso ficticio. El equipo que armó los archivos escribió este informe sobre el grafo del dominio de prueba.

- (i) «Para saber cuántos nodos tiene el dominio alcanza con `aristas.csv`: los nombres distintos que aparecen son los nodos.»
- (ii) «Revisamos `aristas.csv`: la suma de los grados de entrada y la de salida dan 14, lo mismo que los renglones, así que no hay renglones repetidos ni invertidos.»
- (iii) «Ningún dato da acceso a la cuenta de ana, porque su grado de entrada es 0. Por eso ana es la cuenta más segura del dominio.»
- (iv) «eli tiene grado de salida 0: robar su cuenta no le sirve a nadie para avanzar. Se puede sacar eli de los dos archivos sin cambiar nada importante del grafo.»

Redactá un dictamen. Para cada afirmación, decidí si la conclusión es verdadera y si la razón que da la sostiene, con renglones de los archivos a la vista. Proponé un control que detecte un renglón invertido y probalo con `pc-01,bruno,sesion_de` y con `bruno,pc-01,sesion_de`. Cerrá con lo que tus controles no demuestran sobre el dominio.

**Para retomar**, guardá el dictamen y las predicciones de los cuatro bloques. Transcribí tus resultados en la entrega de práctica. Después de comparar con la resolución, marcá la primera diferencia y rehacé ese razonamiento. Si todo coincide, agregá a `aristas.csv`, en una copia, un renglón repetido, y decidí qué control de tu dictamen lo detecta y cuál no.

> **Fuentes de los cuatro bloques.** El primero remite a Eric Lehman, F. Thomson Leighton y Albert R. Meyer, [Mathematics for Computer Science](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook_pdf/), revisión del 18 de mayo de 2015, capítulo 9, definiciones 9.0.1 y 9.1.1, lema 9.1.2, §9.3, figuras 9.1 y 9.5 y problema 9.1, [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/). El segundo, a Oscar Levin, [Discrete Mathematics: An Open Introduction, 4.ª ed., §2.6](https://discrete.openmathbooks.org/dmoi4/sec_gt-relations.html), *Relations Generally*, definición 2.6.3 y ejemplo 2.6.5, [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Los dos solo se enlazan: no se copian sus figuras, sus ejemplos, sus problemas ni sus soluciones. El dominio, los archivos, el programa y el informe son propios y ficticios; los tipos de las relaciones siguen, simplificados, la documentación de BloodHound de SpecterOps, que se enlaza en las lecturas.
