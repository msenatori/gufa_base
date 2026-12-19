**Ayuda permitida:** sin ayuda en el primer intento de cada bloque, con papel y esta consigna. Al cerrar cada bloque, documentación: las secciones de *Discrete Mathematics* de Levin que se indican, en inglés, y sus soluciones publicadas, recién después de anotar qué esperás encontrar.

# ¿Qué casos necesita el paso?

En cada demostración, antes de escribir el paso, anotá qué casos anteriores usa y desde qué k + 1 están todos cubiertos. Antes de abrir una corrección del libro o la resolución, anotá qué esperás que confirme. Conservá los intentos aunque los corrijas.

## Las dos formas en el libro (35 min)

Abrí [Discrete Mathematics: An Open Introduction, §4.6](https://discrete.openmathbooks.org/dmoi4/sec_seq-strong-induction.html), de Oscar Levin. Leé el ejemplo 4.6.2, en *Section Preview*, y la subsección *Divide and Conquer*, con la estructura de una demostración por inducción fuerte (*Strong Induction Proof Structure*), la proposición 4.6.3 y el ejemplo 4.6.4.

1. Poné lado a lado la estructura de §4.6 y la de *Formalizing Proofs* en [§4.5](https://discrete.openmathbooks.org/dmoi4/sec_seq-induction.html). ¿Qué cambia y qué queda igual?
2. En el ejemplo 4.6.2, ¿qué casos usa el paso? El paso empieza con «Let k ≥ 2». Así como está escrito, ¿para qué valores de k + 1 demuestra P(k + 1)? ¿Queda algún n sin demostrar? Si es así, ¿cómo lo arreglás?
3. En la proposición 4.6.3, una barra de 6 cuadrados (2 × 3) se parte en una de 2 y otra de 4. ¿Qué casos usa el paso? Ahora pensá una barra de 1 × (k + 1) a la que se le corta un solo cuadrado. ¿Qué caso usa, y lo demuestra la proposición? Compará con el problema de práctica 2.
4. Decidí en papel la pregunta de lectura 1 (*Reading Questions*) y después marcala en el libro para leer su devolución. Resolvé en papel los problemas de práctica 1 y 2 (*Practice Problems*) y después comprobalos con la corrección del libro. En el 2 sobran renglones: antes de comprobar, anotá por qué descartás cada uno.

**Para retomar**, guardá tus marcas en los ejemplos. Al volver, explicá sin mirar qué n le faltaba al ejemplo 4.6.2.

## Casos base y montos (45 min)

Seguí en los ejercicios adicionales (*Additional Exercises*) de [Levin, §4.6](https://discrete.openmathbooks.org/dmoi4/sec_seq-strong-induction.html).

1. **Ejercicio 1.** Un equipo solo anota de a 3 y de a 7 puntos. Antes de demostrar, hacé una tabla de 1 a 14 y marcá qué totales se pueden obtener. Después demostrá por inducción fuerte que se puede obtener cualquier total desde 12. ¿Cuántos casos base usás y por qué? El libro trae una pista (apéndice A, *Selected Hints*), no la solución: anotá qué esperás que diga la resolución de esta clase y recién después contrastá.
2. **Ejercicio 3.** Todo entero positivo es una potencia de 2 o una suma de potencias de 2 distintas. Antes de demostrar, escribí así 13 y 22. ¿Qué número más chico usa el paso para 22? Demostralo y compará con la solución del apéndice B del libro (*Selected Solutions*). Fijate cómo escribe el libro la hipótesis: ¿es la misma forma de esta clase?
3. **Ejercicio 8.** Un cuadrado se puede cortar en n cuadrados más chicos para todo n ≥ 6. Dibujá cortes que den 6, 7 y 8 cuadrados. ¿Qué corte agrega siempre 3? ¿Qué caso anterior usa el paso, y por qué hacen falta tres casos base? El libro da una pista, no la solución.

**Para retomar**, guardá las tablas y los dibujos. Al volver, decí sin mirar cuántos casos base pide cada ejercicio y por qué.

## Qué le falta a cada demostración (35 min)

Casos propios. Estas tres demostraciones están incompletas. Para cada una, marcá qué casos anteriores usa el paso, si los casos base los cubren y si hacía falta la inducción fuerte. Después completala o decí qué afirmación queda demostrada.

1. **Una suma de tres anteriores.** Sea s(1) = s(2) = s(3) = 1 y s(n) = s(n − 1) + s(n − 2) + s(n − 3) para n ≥ 4. «Para todo n ≥ 1, s(n) ≤ 2ⁿ. Caso base: s(1) = 1 ≤ 2. Paso: supongamos s(j) ≤ 2ʲ para todo j con 1 ≤ j ≤ k. Entonces s(k + 1) = s(k) + s(k − 1) + s(k − 2) ≤ 2ᵏ + 2ᵏ⁻¹ + 2ᵏ⁻² < 2ᵏ⁺¹.»
2. **Una fuerte que no hacía falta.** «Para todo n ≥ 1, 3ⁿ − 1 es par. Caso base: 3 − 1 = 2. Paso: supongamos que 3ʲ − 1 es par para todo j con 1 ≤ j ≤ k. Entonces 3ᵏ⁺¹ − 1 = 3(3ᵏ − 1) + 2, que es par.»
3. **Un torneo.** «En un torneo por eliminación, sin empates, con n ≥ 1 equipos, se juegan n − 1 partidos, se arme como se arme el cuadro. Caso base: con un equipo no se juega ningún partido. Paso: en un torneo de k + 1 equipos, la final enfrenta a los ganadores de dos lados, con a y b equipos, a + b = k + 1. Por la hipótesis, que es P(k), cada lado juega a − 1 y b − 1 partidos. Con la final, son a + b − 1 = k.»

**Para retomar**, guardá los tres diagnósticos. Al volver, explicá sin mirar en qué se diferencian el 1 y el 3.

## Un dictamen sobre el campo de bits (50 min)

Caso ficticio. Es el protocolo de la clase 07: campos de control de n bits sin dos 1 seguidos. Con c(n) para la cantidad de valores válidos de n bits, el compañero corrigió su cuenta y preparó este informe.

- (i) «c(1) = 2, c(2) = 3 y c(n) = c(n − 1) + c(n − 2) para n ≥ 3: una cadena válida termina en 0, con cualquier cadena válida de n − 1 bits adelante, o en 01, con cualquier cadena válida de n − 2 bits adelante.»
- (ii) «Por inducción fuerte, c(n) ≥ 1,5ⁿ para todo n ≥ 1. Caso base: c(1) = 2 ≥ 1,5. Paso: si vale para todo j ≤ k, entonces c(k + 1) = c(k) + c(k − 1) ≥ 1,5ᵏ + 1,5ᵏ⁻¹ = 2,5 · 1,5ᵏ⁻¹ ≥ 2,25 · 1,5ᵏ⁻¹ = 1,5ᵏ⁺¹.»
- (iii) «Con la misma demostración sale una cota mejor: c(n) ≥ 1,7ⁿ, y esta vez comprobamos dos casos base, c(1) = 2 ≥ 1,7 y c(2) = 3 ≥ 2,89.»
- (iv) «Como 1,5¹² ≈ 129,7, con 12 bits hay al menos 129 valores válidos y alcanzan para los 100 mensajes. La cota no dice nada de 11 bits o menos, así que no hay forma de saber si alcanzaría un campo más chico.»

Redactá un dictamen. Para cada afirmación, decidí si la conclusión es verdadera y si la razón que da la sostiene, con números a la vista. Si una demostración falla, decí qué control de la lectura 3 falla y para qué n. Decí cuántos bits hacen falta como mínimo para 100 mensajes y cómo se comprueba. Cerrá con lo que tus cuentas no demuestran.

**Para retomar**, guardá el dictamen y las predicciones de los cuatro bloques. Transcribí tus resultados en la entrega de práctica. Después de comparar con la resolución, marcá la primera diferencia y rehacé ese razonamiento. Si todo coincide, buscá el número más grande b tal que c(n) ≥ bⁿ se demuestre con este mismo paso y explicá qué tiene que cumplir b.

> **Fuentes de los cuatro bloques.** Los dos primeros remiten a Oscar Levin, [Discrete Mathematics: An Open Introduction, 4.ª ed., §§4.5–4.6](https://discrete.openmathbooks.org/dmoi4/sec_seq-strong-induction.html), [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/): solo se enlaza y no se copian sus ejemplos, sus ejercicios ni sus soluciones. Los controles son los de la lectura 3, adaptados de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), apéndice B, §§B.2–B.3, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). El tercer bloque y el cuarto son casos propios, y el cuarto es ficticio.
