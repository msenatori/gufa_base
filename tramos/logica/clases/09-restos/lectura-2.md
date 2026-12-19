# Mismo resto, diferencia múltiplo

En el video, la congruencia se define con la diferencia y después se dice que es lo mismo que tener el mismo resto. Este bloque arma esa equivalencia: una dirección resuelta y la otra para que la completes.

## Dos definiciones que coinciden

Dos enteros a y b son **congruentes módulo n** (*congruent modulo n*) si dejan el mismo resto al dividir por n. Se escribe así:

$$
a \equiv b \pmod{n}
$$

Por ejemplo, 23 ≡ −9 (mod 4): 23 = 4 · 5 + 3 y −9 = 4 · (−3) + 3. El reloj de 12 horas es un caso conocido: 15 ≡ 3 (mod 12), y por eso las 15 se leen como las 3.

La otra definición, la del video, dice que a ≡ b (mod n) si n divide a a − b, es decir, si a − b = k · n para algún entero k. Con 23 y −9: 23 − (−9) = 32 = 4 · 8.

**La ida, resuelta.** Si a y b dejan el mismo resto r, entonces a = q₁ · n + r y b = q₂ · n + r. Al restar, r se cancela:

$$
a - b = (q_1 - q_2) \cdot n
$$

La diferencia es un múltiplo de n. Con 23 y −9: 5 − (−3) = 8, y 32 = 8 · 4.

**La vuelta, para completar.** Ahora suponé que a − b = k · n. Escribí la división entera de b, b = q · n + r, con 0 ≤ r < n. Entonces:

$$
a = b + k \cdot n = (q + k) \cdot n + r
$$

Te toca. En tu hoja, explicá por qué esa última igualdad dice que el resto de a también es r. ¿Qué parte de la división entera usás? Probalo con a = 29, b = −3 y n = 8: escribí la división entera de cada uno y la diferencia.

## Una relación de equivalencia

En la clase 05, una relación reflexiva, simétrica y transitiva se llamaba relación de equivalencia. La congruencia módulo n lo es, y con la definición del resto se ve enseguida, porque «tener el mismo resto» se comporta como la igualdad:

- a tiene el mismo resto que a;
- si a tiene el mismo resto que b, entonces b tiene el mismo resto que a;
- si a tiene el mismo resto que b, y b el mismo que c, entonces a tiene el mismo que c.

Cada elemento tiene su **clase de equivalencia** (*equivalence class*): el conjunto de los elementos relacionados con él. En *Sets, Logic, Computation*, la proposición 2.12 dice que dos elementos están relacionados si y solo si tienen la misma clase. En la congruencia módulo n, la clase de un número es su clase de restos: [23] y [−9] son la misma clase, la del 3 módulo 4.

Guardá tus respuestas antes del chequeo.

> **Fuentes.** Adaptación de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §2.3, definiciones 2.10 y 2.11, proposición 2.12 y ejemplo 2.13, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), y de colaboradores de Wikipedia, [Aritmética modular](https://es.wikipedia.org/w/index.php?title=Aritm%C3%A9tica_modular&oldid=174699291), introducción (el reloj de 12 horas) y sección «Relación de congruencia» (las dos formas de la definición), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). Cambios: traducción; los ejemplos y la demostración de las dos direcciones son propios. La misma equivalencia está en Oscar Levin, [Discrete Mathematics: An Open Introduction, §6.2](https://discrete.openmathbooks.org/dmoi4/sec_addtops-numbth.html), *Congruence and Divisibility*, y en el video de MIT OpenCourseWare, que solo se enlazan.
