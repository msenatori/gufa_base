# Comparación de las cinco hojas

Casos ficticios. Estas son pruebas de referencia, no la única disposición del dibujo.

## 1. Líneas y extremos

En una columna pongo N, I y S; a la derecha, J. En otro dibujo pongo J en el centro y N, I y S alrededor. Leo en ambos a: NI, b: NI, c: IS, d: IS, e: NJ, f: SJ, g: IJ. Tocan N tres líneas, I cinco, S tres y J tres. El total de extremos es 14 porque cada puente aporta dos.

Si e apareciera entre N y S, seguiría habiendo siete líneas, pero e no tocaría J. Comparar letra por letra lo detecta. Mover los puntos sin cambiar extremos no cambia la conexión. No obtengo distancias reales.

## 2. Inventario desde J

Desde J solo puedo usar e, f o g. Cada fila muestra todas las segundas letras disponibles donde me deja la primera. Cada par se lee de izquierda a derecha.

| Primera llegada | Pares de letras |
| --- | --- |
| N por e | ea, eb, ee |
| S por f | fc, fd, ff |
| I por g | ga, gb, gc, gd, gg |

Son 3 + 3 + 5 = 11. Ningún par puede estar en dos filas porque empieza con una sola letra. En cada fila usé una vez cada opción siguiente. Repiten ee, ff y gg. Son también las únicas vueltas: desde cada primera llegada hay un único puente de regreso a J. Esta coincidencia depende de la salida.

## 3. Copias

| Zonas en orden | Originales |
| --- | --- |
| J,N,I | ea, eb |
| J,N,J | ee |
| J,S,I | fc, fd |
| J,S,J | ff |
| J,I,N | ga, gb |
| J,I,S | gc, gd |
| J,I,J | gg |

Siete copias distintas, con 2 + 1 + 2 + 1 + 2 + 2 + 1 = 11 originales. J —e→ N —a→ I usa a y J —e→ N —b→ I no. Quitando las letras queda J,N,I en ambos casos. Una marca sí/no de uso de a basta para esa pregunta; sin ninguna marca extra es imposible distinguir esas respuestas.

El último punto siempre da la llegada. Para dos cruces desde J, terminar en J equivale a repetir, por el inventario anterior. Desde S, S —c→ I —c→ S y S —c→ I —d→ S dejan S,I,S. Solo el primero repite. No cambié la red, cambié la condición de salida.

Fuente de 1 a 3: [Levin ©2013–2019, Graph Theory](https://discrete.openmathbooks.org/dmoi3/ch_graphtheory.html) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)). Traducción y adaptación: etiquetas, inventario y controles.

## 4. Tablero

Con nueve puntos hay seis flechas hacia la derecha y seis hacia abajo: dos por fila y dos por columna, respectivamente. Hace falta bajar dos veces y avanzar dos a la derecha. Si empiezo con A, la otra A puede ocupar cualquiera de los tres lugares restantes: AADD, ADAD, ADDA. Si empiezo con D, la otra D da DDAA, DADA, DAAD. No hay otra posición y ninguna lista se repite.

ADAD llega al centro al segundo paso; AADD va por el borde. Ambos dejan dos A y dos D. El centro requiere exactamente una de cada una en los dos primeros pasos. Los totales no dicen cuáles fueron. Sí dan el desplazamiento: cada A baja una fila y cada D avanza una columna. Si tapara una sola letra, al contar las tres visibles sabría qué movimiento falta para completar dos de cada tipo.

Fuente: [Levin ©2013–2019, Binomial Coefficients](https://discrete.openmathbooks.org/dmoi3/sec_counting-binom.html) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)). Traducción y adaptación: pasos unitarios, centro y controles.

## 5. Defensa

Mientras camino, marco cada puente usado en una lista. Si ya estaba marcado, dejo un «sí» que no vuelvo a borrar. Empiezo con «no» y la lista vacía. Antes de cada cruce están marcados precisamente los puentes ya usados: cada paso agrega su letra y no quita las anteriores. Así detecto cualquier segundo uso, incluso si no es consecutivo.

Al terminar puedo conservar solo el sí o el no para esa pregunta. Desde S, cc da sí y cd da no. Pero cd y dc dan no aunque cambie el orden. El resultado no reconstruye el paseo.

En la clase 4, reintentá la parte que te costó: separá repartos para controlar cobertura, mantené fijo el total para probar una pérdida y comprobá qué condiciones se conservan al sumar un sello.

Fuente: [Levin ©2013–2019, Graph Theory](https://discrete.openmathbooks.org/dmoi3/ch_graphtheory.html) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)). Traducción y adaptación: prueba propia de repetición.
