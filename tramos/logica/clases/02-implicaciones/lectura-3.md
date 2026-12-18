# Buscá la fila antes de llenar la tabla

Una regla puede tener varias letras a cada lado. El truco es trabajar desde la flecha que organiza la expresión entera. Encerrá sus dos partes. Escribí arriba de cada una el valor que necesitarías para desmentir la regla. Recién entonces elegí valores para las letras.

Hay dos maneras de terminar la búsqueda.

- Encontraste una fila. Volvé a calcular de adentro hacia afuera. Si la regla completa da F, ya refutaste la afirmación de que vale siempre.
- Te quedaste sin candidatos. Explicá cómo descartaste **todas** las posibilidades. Que una elección tuya haya fallado deja abierta la posibilidad de que otra funcione. Podés controlar tu argumento con una tabla completa.

Probalo en papel con esta expresión.

$$
(A \lor B) \to C
$$

Decidí si puede fallar y defendé tu conclusión. Si encontrás un caso, buscá todos los demás y justificá dónde paraste. Guardá tu respuesta antes de seguir.

En la práctica vas a encontrar flechas dentro de otras flechas. Para leerlas, tratá el contenido de cada paréntesis como una unidad con su propio valor. Si cambia la agrupación, volvé a ubicar la flecha principal antes de usar tu tabla.

> **Fuente.** Adaptación de [forall x: Calgary, cap. 11](https://forallx.openlogicproject.org/html/Ch11.html) y [cap. 12](https://forallx.openlogicproject.org/html/Ch12.html), de P. D. Magnus, Tim Button, Robert Trueman y Richard Zach, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se convirtió la comprobación por tablas en una búsqueda a mano.

## Para llevarte

- En «A solo si B», B es el requisito.
- La única falla de una flecha es pasar de V a F.
- Negar la flecha describe esa falla. Darla vuelta plantea otra exigencia.
- Una fila alcanza para refutar. Para afirmar que nunca falla, cubrí todos los casos.
