# ¿Se puede despejar?

Una congruencia también puede tener una incógnita, como 4z ≡ 2 (mod 6): se busca qué enteros z la cumplen. Por el bloque 1, si un z la cumple, cualquier número congruente con z también la cumple, porque en 4 · z se puede cambiar z por otro de su clase. Por eso alcanza con probar los n candidatos 0, 1, …, n − 1, y la respuesta son clases enteras. Puede haber una, varias o ninguna.

Antes de dar por buena una cuenta modular, pasala por estos cuatro controles.

1. **Qué se cambia.** Los números que se suman, se restan o se multiplican se pueden cambiar por otro congruente, también uno negativo. El exponente, no: para acortarlo, buscá en la tabla de potencias una que dé 1.
2. **Los candidatos.** Si hay una incógnita módulo n, anotá la tabla de los n candidatos antes de despejar.
3. **Cada paso.** Cada paso que hagas para despejar, comprobalo con esa tabla: tiene que dejar exactamente las mismas soluciones.
4. **Para todo.** Una afirmación que vale para todo entero no se demuestra con ejemplos. Se demuestra con las reglas, probando los n candidatos o por inducción.

## Probalo sin modelo

Casos propios.

**Caso A.** Un compañero resuelve 4z ≡ 2 (mod 6) así: «Divido los dos lados por 2 y queda 2z ≡ 1 (mod 6). Pero 2z es par y todo número congruente con 1 módulo 6 es impar, así que no hay solución». ¿Tiene razón? Pasá su razonamiento por los controles.

**Caso B.** Una compañera calcula 2ⁿ + 1 para n = 1, 3, 5 y 7, obtiene 3, 9, 33 y 129, y concluye: «2ⁿ + 1 es múltiplo de 3 para todo n impar». ¿Alcanza lo que hizo? ¿La afirmación es verdadera? Si lo es, demostrala; si no, dá un contraejemplo. ¿Qué pasa con los n pares?

En papel, pasá cada caso por los controles. Guardá tus respuestas antes del chequeo.

## Para llevarte

- Si a ≡ b y c ≡ d (mod n), entonces a + c ≡ b + d, a − c ≡ b − d y ac ≡ bd: en una cuenta se puede cambiar cada número por otro de su clase, en cualquier paso.
- La regla de las potencias, aᵐ ≡ bᵐ, sale por inducción del producto. El exponente no se cambia por su resto módulo n: se acorta con el ciclo de la tabla.
- Como 10 ≡ 1 (mod 9), todo número deja el mismo resto que la suma de sus cifras. La prueba del nueve asegura un error cuando da mal, no un acierto cuando da bien.
- Una congruencia con incógnita módulo n se resuelve probando n candidatos, y cada paso para despejar se comprueba con ellos.

> **Fuentes.** Los controles y los dos casos son una aplicación propia de colaboradores de Wikipedia, [Aritmética modular](https://es.wikipedia.org/w/index.php?title=Aritm%C3%A9tica_modular&oldid=174699291), sección «Proposiciones básicas», proposiciones 2 y 3, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). Que con un módulo chico se pueden probar todos los valores está también en Oscar Levin, [Discrete Mathematics: An Open Introduction, §6.2](https://discrete.openmathbooks.org/dmoi4/sec_addtops-numbth.html), *Solving Congruences*, que solo se enlaza.
