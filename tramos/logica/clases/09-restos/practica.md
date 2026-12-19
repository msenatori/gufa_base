**Ayuda permitida:** sin ayuda en el primer intento de cada bloque, con papel y esta consigna. Al cerrar cada bloque, documentación: la sección de *Discrete Mathematics* de Levin que se indica, en inglés, con sus soluciones publicadas, y la tabla de Wikipedia «Modulo», en inglés. Para comprobar cuentas en un lenguaje, Python o la consola de un navegador, recién después de anotar qué esperás que salga.

# Restos en papel y en código

Antes de cada división, anotá el múltiplo de n que vas a usar. Antes de abrir una solución del libro, la resolución o una consola, anotá qué esperás ver. Conservá los intentos aunque los corrijas.

## Restos y clases en el libro (35 min)

Abrí [Discrete Mathematics: An Open Introduction, §6.2](https://discrete.openmathbooks.org/dmoi4/sec_addtops-numbth.html), de Oscar Levin.

1. Leé *Divisibility* hasta el ejemplo 6.2.1. Antes de abrir su solución, decidí en papel cada una de las nueve afirmaciones y anotá por qué. Después compará. ¿Cuál te sorprendió y por qué?
2. Seguí con *The Division Algorithm* y *Remainder Classes*. Antes de leer la solución del ejemplo 6.2.2, escribí las cinco clases módulo 5 con dos negativos en cada una. ¿En qué clase está −6? ¿Por qué el libro dice que no está en la del 1?
3. Leé *Congruence Modulo n* y *Congruence and Divisibility*. El libro demuestra la vuelta, de «n divide a a − b» a «mismo resto», con otro argumento que el de la lectura 2. ¿Qué usa cada uno? ¿Cuál te convence más y por qué?
4. **Ejercicio 4** (*Exercises*). ¿Cuál es el n más grande tal que 16 y 25 están en la misma clase de restos módulo n? Escribí esa clase y dá un número mayor que 100 que esté en ella. El libro no publica la solución: anotá cómo lo comprobaste.

**Para retomar**, guardá tus predicciones del ejemplo 6.2.1. Al volver, explicá sin mirar por qué 0 no divide a 5 y 5 sí divide a 0.

## Negativos y el operador % (40 min)

Casos propios.

1. Escribí la división entera, a = q · n + r con 0 ≤ r < n, de 47, −47, 0, −6 y −1, todos por 6.
2. En la tabla de [«Modulo»](https://en.wikipedia.org/w/index.php?title=Modulo&oldid=1391329789), en *In programming languages*, buscá qué tipo de división usa el operador % de Python, de JavaScript y de C. Con eso, predecí qué da -47 % 6 en Python y en JavaScript. Si tenés Python o un navegador, comprobalo: en Python, con `print(-47 % 6)`; en la consola del navegador, con `-47 % 6`. Anotá qué esperabas y qué salió.
3. En *Common pitfalls*, la función que dice si un número es impar con n % 2 == 1 falla en los lenguajes que conservan el signo. ¿Con qué n falla? Escribí una versión que funcione con todos los enteros y probala con 3, −3, 4 y −4.
4. En el video del MIT, dos números son congruentes módulo 10 si terminan en la misma cifra. ¿Vale para −3 y 7? ¿Y para −3 y 3? Decidí con la definición y decí para qué enteros sirve el atajo.

**Para retomar**, guardá las cinco divisiones y la tabla de predicciones. Al volver, decí sin mirar cuál de los dos lenguajes da el resto de la división entera.

## Demostraciones con restos (40 min)

1. **Ejercicios 1 y 2 de Levin, §6.2.** Demostrá: si a | b, entonces a | bc; y si a | b y a | c, entonces a | b + c y a | b − c. Antes de comparar el primero con la solución del apéndice B del libro (*Selected Solutions*), anotá qué esperás que diga. El segundo no tiene solución publicada.
2. **Los cuadrados módulo 4.** Caso propio. Demostrá que el cuadrado de cualquier entero deja resto 0 o 1 al dividir por 4. Separá en casos según la clase módulo 2. Después decidí, sin calcular ninguna raíz, si 1003 puede ser el cuadrado de un entero.
3. **Fichas de 4 y de 7.** Caso propio y ficticio. Un servicio de prueba solo acepta fichas de 4 y de 7 créditos. Decidí desde qué monto se puede pagar cualquier cantidad y demostralo por inducción fuerte. Decí cuál es el monto más grande que no se puede pagar y cómo lo comprobaste.

**Para retomar**, guardá las tres demostraciones. Al volver, explicá sin mirar por qué en el 3 hacen falta cuatro casos base.

## Un dictamen sobre un balanceador (50 min)

Caso ficticio. Un equipo reparte pedidos entre 6 servidores, numerados del 0 al 5, con servidor = id % 6, en un lenguaje que usa la división truncada, como C o JavaScript. Por un error de signo, a veces llegan ids negativos. El equipo quiere que dos ids congruentes módulo 6 vayan siempre al mismo servidor. Este es su informe.

- (i) «Los ids 17 y −1 van al mismo servidor, porque 17 − (−1) = 18 es múltiplo de 6.»
- (ii) «Con los ids del 0 al 599, cada servidor recibe exactamente 100 pedidos.»
- (iii) «Para los negativos alcanza con usar el valor absoluto, servidor = |id| % 6: así −1 va al servidor 1 y ningún pedido queda afuera.»
- (iv) «Con ids negativos, el % da un número que no es ningún servidor en uno de cada seis casos.»

Redactá un dictamen. Para cada afirmación, decidí si la conclusión es verdadera para este programa y si la razón que da la sostiene, con números a la vista. Proponé una expresión que cumpla lo que quiere el equipo y comprobala con −1, −6, −7, 0 y 17. Cerrá con lo que tus cuentas no demuestran.

**Para retomar**, guardá el dictamen y las predicciones de los cuatro bloques. Transcribí tus resultados en la entrega de práctica. Después de comparar con la resolución, marcá la primera diferencia y rehacé ese razonamiento. Si todo coincide, decidí cuántos servidores reciben pedidos si llegan solo ids pares, con 6 servidores y con 5, y explicá la diferencia.

> **Fuentes de los cuatro bloques.** El primero y los ejercicios 1 y 2 remiten a Oscar Levin, [Discrete Mathematics: An Open Introduction, 4.ª ed., §6.2](https://discrete.openmathbooks.org/dmoi4/sec_addtops-numbth.html), [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/): solo se enlaza y no se copian sus ejemplos, sus ejercicios ni sus soluciones. El segundo usa colaboradores de Wikipedia, [«Modulo»](https://en.wikipedia.org/w/index.php?title=Modulo&oldid=1391329789), en inglés, secciones «In programming languages» y «Common pitfalls», [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es), y el video de MIT OpenCourseWare, que solo se enlaza. Los cuadrados, las fichas y el dictamen son casos propios; las fichas y el dictamen, además, ficticios.
