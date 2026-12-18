# Decidí en un cuadro nuevo

Para decidir el valor de una afirmación cuantificada en un dominio finito, seguí estos pasos.

1. **Ubicá la operación principal.** En ∀x P(x) → Q(a) manda la flecha, y el universal es solo su antecedente. En ∀x (P(x) → Q(a)) manda el universal, y la flecha se calcula una vez por objeto. Los paréntesis deciden qué abarca el cuantificador.
2. **Armá una columna para la parte de adentro.** Poné cada nombre en lugar de x y calculá el valor objeto por objeto, como una fila de tabla.
3. **Si manda un universal**, buscá un contraejemplo. Si no hay, explicá cómo revisaste todos los objetos.
4. **Si manda un existencial**, buscá un testigo. Si no hay, explicá cómo revisaste todos los objetos.

Escribí siempre qué objeto decide el valor. Así otra persona puede comprobarlo sin rehacer todo el cuadro.

## Probalo sin modelo

Club ficticio con cuatro lockers, g, h, m y n. O(x) significa que x está ocupado. L(x) significa que x tiene la llave entregada.

| Locker | O(x) | L(x) |
|---|---|---|
| g | V | V |
| h | F | F |
| m | F | V |
| n | F | F |

Decidí en papel el valor de cada afirmación y anotá qué locker lo decide.

1. ∀x (O(x) → L(x))
2. ∃x (O(x) → ¬L(x))
3. ∃x (O(x) ∧ ¬L(x))

Después imaginá que se libera el locker g, de modo que O(g) pasa a F. Volvé a decidir la 1 y la 3. Guardá tus respuestas antes del chequeo.

## Para llevarte

- Un predicado con un nombre es una proposición. Con un cuantificador, habla de todo el dominio.
- Un contraejemplo refuta un universal y un testigo prueba un existencial. Para lo otro hay que revisar todos los objetos.
- Negar cambia ∀ por ∃, o al revés, y pasa la negación adentro.
- «Ninguno cumple» no es la negación de «todos cumplen».

> **Fuente.** Adaptación de [forall x: Calgary, §24.5](https://forallx.openlogicproject.org/html/Ch24.html) y [cap. 31](https://forallx.openlogicproject.org/html/Ch31.html), de P. D. Magnus, Tim Button, Robert Trueman y Richard Zach, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se convirtió la evaluación en un dominio finito en una búsqueda a mano con un caso ficticio.
