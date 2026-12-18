# Decidí con dos servidores

Para resolver una pregunta sobre conjuntos finitos, seguí estos pasos.

1. **Escribí cada conjunto por extensión**, con todos sus elementos entre llaves. Si un elemento se repite, anotalo una vez.
2. **Para una operación, recorré los elementos de a uno** y aplicá su conector: ∧ para la intersección, ∨ para la unión y «está en el primero y no en el segundo» para la diferencia. Con muchos elementos, armá un cuadro de pertenencia.
3. **Para una inclusión A ⊆ B, buscá un elemento de A fuera de B.** Si lo encontrás, nombralo. Si no, explicá cómo revisaste todos los elementos de A.
4. **Para contar una unión, no sumes sin mirar.** Fijate qué elementos están en los dos conjuntos y contalos una sola vez: |A ∪ B| = |A| + |B| − |A ∩ B|.

Escribí siempre qué elemento decide cada respuesta. Así otra persona puede comprobarla sin rehacer todo.

## Probalo sin modelo

Caso ficticio. Dos servidores de prueba, norte y sur, tienen estos puertos abiertos.

- G: puertos abiertos de norte. G = {22, 80, 443, 3306}.
- H: puertos abiertos de sur. H = {80, 443, 8080}.

Decidí en papel y anotá qué puerto decide cada respuesta.

1. G ∩ H
2. G \ H y H \ G
3. ¿Vale H ⊆ G?
4. |G ∪ H|, la cantidad de elementos de la unión

Después imaginá que sur cierra el puerto 8080. Volvé a decidir la 3. Guardá tus respuestas antes del chequeo.

## Para llevarte

- Un conjunto queda definido por sus elementos: el orden y las repeticiones no cuentan.
- La intersección, la unión y la diferencia se calculan elemento por elemento con ∧, ∨ y «y no».
- A ⊆ B es un universal con flecha: lo refuta un elemento de A fuera de B, y el vacío está incluido en cualquier conjunto.
- La diferencia y la inclusión dependen del orden: A \ B no es B \ A, y A ⊆ B no es B ⊆ A.

> **Fuente.** Adaptación de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), cap. 1, §1.2 y §1.4, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se convirtieron las definiciones en un procedimiento a mano con un caso ficticio.
