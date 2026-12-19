# ¿En qué clase cae?

Antes de dar por buena una cuenta con restos, pasala por estos cuatro controles.

1. **El resto.** ¿Está entre 0 y n − 1? Con un número negativo, escribí la división entera completa, a = q · n + r, y comprobá la cuenta.
2. **La congruencia.** Para decidir si a ≡ b (mod n), restá y fijate si n divide la diferencia. Si además comparaste restos, las dos cuentas tienen que decir lo mismo.
3. **Las clases.** Módulo n hay exactamente n clases, y cada entero está en una sola.
4. **Las cadenas.** Sumar n no cambia la clase módulo n. Si el paso de una inducción suma n, cada caso base cubre una sola clase.

Un dato del oficio: no todos los lenguajes de programación calculan el resto así. El operador % de Python da el resto de la división entera. El de JavaScript y el de C usan la **división truncada** (*truncated division*): calculan el resto como si los dos números fueran positivos y le ponen el signo del número que se divide.

## Probalo sin modelo

Casos propios y ficticios.

**Caso A.** El sistema de la pregunta previa está escrito en JavaScript. El archivo de un registro se calcula con d % 7, con 0 para el lunes y 6 para el domingo, y d contado desde un lunes de referencia. Llega un registro con d = −10. ¿Qué archivo calcula el programa? ¿Qué día es en realidad? ¿Qué cambio en el código da el archivo correcto para cualquier d, positivo o negativo?

**Caso B.** Con fichas de 3 y de 5 créditos, alguien quiere demostrar que se puede pagar cualquier monto n ≥ 8. El paso agrega una ficha de 3. Como casos base comprobó 8 = 3 + 5 y 10 = 5 + 5. ¿Qué montos quedan demostrados? ¿Falta alguna clase? ¿Cómo se completa la demostración?

En papel, pasá cada caso por los controles. Guardá tus respuestas antes del chequeo.

## Para llevarte

- El resto de dividir a por n es el único r con a = q · n + r y 0 ≤ r < n, también si a es negativo.
- a ≡ b (mod n) quiere decir que a y b dejan el mismo resto, y eso es lo mismo que n divida a a − b.
- La congruencia módulo n es una relación de equivalencia: sus clases son las n clases de restos, y parten los enteros.
- El operador % de un lenguaje puede no dar el resto de la división entera con números negativos: antes de usarlo, comprobá cuál calcula.

> **Fuentes.** Los controles son una aplicación propia de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §2.3, ejemplo 2.13, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Que Python da el resto de la división entera y que JavaScript y C usan la división truncada sale de colaboradores de Wikipedia, [«Modulo»](https://en.wikipedia.org/w/index.php?title=Modulo&oldid=1391329789), en inglés, secciones «Variants of the definition» e «In programming languages», [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es), y se comprobó corriendo las operaciones en Python 3 y en Node.js. La misma advertencia sobre los lenguajes está en Mathematics for Computer Science, §8.1.2, que va en la bibliografía para profundizar y solo se enlaza.
