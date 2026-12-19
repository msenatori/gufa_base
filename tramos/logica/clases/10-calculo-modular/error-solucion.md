# Qué conservar de las notas

1. **Conservar.** La regla del producto deja cambiar cada factor por su resto: 2 · 1 = 2. Entero: 38 · 25 = 950 = 12 · 79 + 2.
2. **Corregir.** El exponente no se cambia por su resto. Las potencias de 3 módulo 10 dan 3, 9, 7, 1 y se repiten cada cuatro pasos; como 13 = 4 · 3 + 1, 3¹³ ≡ 3. Entero: 3¹³ = 1 594 323, que termina en 3, no en 7. Lo correcto: 3¹³ ≡ 3 (mod 10), porque 3⁴ = 81 ≡ 1 y 3¹³ = (3⁴)³ · 3.
3. **Conservar.** Acá lo que se cambia es la base, que sí es un número que se multiplica: 9 ≡ −1, así que 9⁴⁰ ≡ (−1)⁴⁰ = 1. Se comprueba con 9² = 81, que termina en 1.
4. **Conservar.** Cada cifra va multiplicada por una potencia de 10, y cada potencia de 10 se puede cambiar por 1: 5284 ≡ 5 + 2 + 8 + 4 (mod 9).
5. **Conservar.** El mismo argumento, porque 10 = 3 · 3 + 1 también deja resto 1 módulo 3: 5284 ≡ 19 ≡ 1 (mod 3), y 5284 = 3 · 1761 + 1.
6. **Corregir.** La prueba del nueve compara restos módulo 9, y dos números distintos pueden dejar el mismo resto. Si alguien anota 5284 · 7 = 36 898, la prueba da bien, porque las cifras suman 34 como en 36 988, y la cuenta está mal: 5284 · 7 = 36 988. Lo correcto: si la prueba del nueve da mal, la cuenta está mal; si da bien, no se puede concluir nada.
7. **Corregir.** 4 · 0 = 0 y 4 · 5 = 20 dejan los dos resto 0 módulo 10, pero 0 y 5 no son congruentes módulo 10. Lo correcto: si 4z ≡ 4u (mod 10), entonces z ≡ u (mod 5), porque al cancelar el 4 el módulo se divide por 2, el máximo común divisor de 4 y 10.
8. **Conservar.** Si 9 divide a 6(z − u) = 3 · 2(z − u), entonces 3 divide a 2(z − u), y como 3 no divide a 2, divide a z − u. Con números: 6 · 1 = 6 y 6 · 4 = 24 dejan resto 6 módulo 9, y 4 − 1 = 3.

Fijate en lo que separa la 2 de la 3: las dos cambian algo en una potencia, pero la 3 cambia la base y la 2 el exponente. La 7 y la 8 cancelan un factor que comparte divisores con el módulo; la 8 divide también el módulo y la 7 no. Y la 6 confunde una regla con su recíproca: «si la cuenta está bien, la prueba da bien» es verdadera, y «si la prueba da bien, la cuenta está bien» no lo es.

> **Fuente.** Aplicación propia de colaboradores de Wikipedia, [Aritmética modular](https://es.wikipedia.org/w/index.php?title=Aritm%C3%A9tica_modular&oldid=174699291), sección «Proposiciones básicas», proposiciones 2, 3 y 7, y subsección «Teorema (Criterios de divisibilidad)», y [Prueba del nueve](https://es.wikipedia.org/w/index.php?title=Prueba_del_nueve&oldid=176134120), introducción, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es), a las notas ficticias.
