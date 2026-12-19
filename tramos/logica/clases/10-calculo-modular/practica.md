**Ayuda permitida:** sin ayuda en el primer intento de cada bloque, con papel y esta consigna. Al cerrar cada bloque, documentación: las secciones de *Mathematics for Computer Science* y de *Discrete Mathematics* de Levin que se indican, en inglés, con las soluciones publicadas de Levin. Para comprobar cuentas, Python o una calculadora, recién después de anotar qué esperás que salga.

# Cuentas con restos en papel

Antes de cada cuenta, anotá qué número vas a cambiar por cuál. Antes de abrir una solución del libro, la resolución o una calculadora, anotá qué esperás ver. Conservá los intentos aunque los corrijas.

## Las reglas en Mathematics for Computer Science (35 min)

Abrí [Mathematics for Computer Science](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook_pdf/), de Lehman, Leighton y Meyer, el libro del curso del video.

1. En §8.6, leé el lema 8.6.4 (*Congruence*) y su demostración. El libro demuestra la suma en dos pasos y usa la transitividad. ¿Qué hace distinto de la demostración de la lectura 1? ¿Cuál te convence más y por qué?
2. En §8.7, leé el *General Principle of Remainder Arithmetic*. Antes de seguir con el ejemplo (8.9), escribí los restos de 3, 3², 3³, 3⁴ y 3⁵ al dividir por 36. ¿Aparece un 1? ¿Por qué ninguna potencia de 3 puede dejar resto 1 módulo 36? Después compará con el libro y buscá la advertencia sobre los exponentes que sigue a la cuenta.
3. **Problema 8.27** (*Problems for Section 8.6*), partes (a) y (b). Demostrá que, si n no es múltiplo de 3, n² ≡ 1 (mod 3), y que, si n es impar, n² ≡ 1 (mod 8). Probá con los candidatos. El libro no publica soluciones: anotá cómo lo comprobaste.
4. **Problema 8.31** (*Problems for Section 8.7*), parte (a). En base 16, cada cifra va multiplicada por una potencia de 16. ¿Para qué módulos k > 1 un número es congruente con la suma de sus cifras en base 16? Usá lo que deja 16 de resto, como en la lectura 2.

**Para retomar**, guardá la tabla de las potencias de 3 módulo 36. Al volver, explicá sin mirar por qué el exponente no se cambia por su resto.

## Congruencias en Levin (40 min)

Abrí [Discrete Mathematics: An Open Introduction, §6.2](https://discrete.openmathbooks.org/dmoi4/sec_addtops-numbth.html), de Oscar Levin.

1. Leé *Properties of Congruence* hasta *Congruence and Arithmetic*. Antes de abrir la solución del ejemplo 6.2.4, calculá en papel el resto de la potencia que pide. Compará tu camino con el del libro: ¿usaron el mismo ciclo?
2. Leé *Congruence and Division* y su ejemplo con 18 y 42. ¿Qué tiene que ver con el caso A de la lectura 3? Escribí la regla con tus palabras y probala con 4z ≡ 2 (mod 6).
3. **Ejercicios 6 y 8** (*Exercises*). En el 6, calculá el resto de la potencia para los cuatro módulos; en el 8, resolvé las tres congruencias probando los candidatos. Antes de abrir las soluciones del apéndice B del libro (*Selected Solutions*), anotá qué esperás.
4. **Ejercicios 11 y 14.** Resolvé la congruencia del 11 y describí todas sus soluciones como clases. En el 14, escribí primero la congruencia que plantea el enunciado. El libro publica la solución del 14 y no la del 11: anotá cómo comprobaste el 11.

**Para retomar**, guardá las tablas de candidatos. Al volver, decí sin mirar cuándo se puede dividir los dos lados de una congruencia sin cambiar el módulo.

## Inducción y candidatos (40 min)

Casos propios.

1. **Dos demostraciones.** Demostrá por inducción que, para todo n ≥ 0, 7ⁿ − 2ⁿ es múltiplo de 5. Marcá el renglón donde usás la hipótesis. Después demostralo en un renglón con la regla de las potencias. ¿Qué parte de la inducción quedó adentro de la regla?
2. **La regla del 11.** Usá 10 ≡ −1 (mod 11) para demostrar que un número es congruente módulo 11 con la suma alternada de sus cifras, empezando por las unidades con signo +. Decidí con esa regla si 918 082 es múltiplo de 11 y comprobalo con la división.
3. **¿Puede ser múltiplo?** Decidí si n² + n + 1 es múltiplo de 5 para algún entero n, y si lo es de 7 para algún entero n. Elegí el método y explicá por qué alcanza.

**Para retomar**, guardá las dos demostraciones del 1. Al volver, explicá sin mirar por qué en el 3 alcanza con probar unos pocos números.

## Un dictamen sobre un dígito verificador (50 min)

Caso ficticio. Un equipo de una biblioteca de prueba agrega a cada legajo de 6 cifras un dígito verificador, para detectar errores al copiarlo a mano: el resto de dividir por 9 la suma de las 6 cifras. Por ejemplo, el legajo 304162 lleva el verificador 7, porque 3 + 0 + 4 + 1 + 6 + 2 = 16 ≡ 7. Este es su informe.

- (i) «Si alguien copia mal una sola cifra del legajo, el verificador deja de coincidir.»
- (ii) «Si el verificador no coincide, se copió mal el legajo o el verificador.»
- (iii) «Si alguien intercambia dos cifras vecinas, el verificador sigue coincidiendo, así que el método no detecta ningún error.»
- (iv) «Con pesos 1, 3, 1, 3, 1, 3 y el resto módulo 10, se detecta cualquier error en una cifra y cualquier intercambio de dos cifras vecinas, porque 3 no es múltiplo de 10.»

Redactá un dictamen. Para cada afirmación, decidí si la conclusión es verdadera y si la razón que da la sostiene, con legajos concretos a la vista. Proponé un verificador que detecte todos los errores de una cifra y todos los intercambios de cifras vecinas, y comprobalo con 304162 y con los legajos que usaste. Cerrá con lo que tus cuentas no demuestran.

**Para retomar**, guardá el dictamen y las predicciones de los cuatro bloques. Transcribí tus resultados en la entrega de práctica. Después de comparar con la resolución, marcá la primera diferencia y rehacé ese razonamiento. Si todo coincide, decidí qué intercambios de dos cifras que no son vecinas detecta el verificador con pesos 1, 3, 1, 3, 1, 3 y explicá por qué.

> **Fuentes de los cuatro bloques.** El primero remite a Eric Lehman, F. Thomson Leighton y Albert R. Meyer, [Mathematics for Computer Science](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook_pdf/), revisión del 18 de mayo de 2015, §§8.6–8.7 y problemas 8.27 y 8.31, [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/). El segundo, a Oscar Levin, [Discrete Mathematics: An Open Introduction, 4.ª ed., §6.2](https://discrete.openmathbooks.org/dmoi4/sec_addtops-numbth.html), [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Los dos solo se enlazan: no se copian sus ejemplos, sus problemas ni sus soluciones. Las demostraciones, la regla del 11, el polinomio y el dictamen son casos propios; el dictamen, además, ficticio.
