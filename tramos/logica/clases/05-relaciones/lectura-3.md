# Decidí con las VLAN de una oficina

Para decidir las propiedades de una relación finita, seguí estos pasos.

1. **Escribí la relación como lista de pares** o como tabla. Si la condición se cumple en las dos direcciones, anotá los dos pares.
2. **Reflexiva:** revisá la diagonal. Buscá un elemento sin su par (x, x). Si lo encontrás, nombralo.
3. **Simétrica:** buscá un par (x, y) sin su vuelta (y, x). Si no hay ninguno, decí cómo recorriste la lista.
4. **Transitiva:** recorré los caminos de dos flechas, también los que vuelven al punto de partida. Buscá uno sin su atajo. Si no hay caminos, la relación es transitiva.

Una relación reflexiva, simétrica y transitiva se llama **relación de equivalencia** (*equivalence relation*). La igualdad es el ejemplo más simple.

Escribí siempre el par o el camino que decide cada respuesta. Así otra persona puede comprobarla sin rehacer todo.

## Probalo sin modelo

Caso ficticio. En una oficina, cuatro equipos, caja, impresora, nas y teléfono, están repartidos en tres VLAN (redes virtuales).

- VLAN 10: caja e impresora.
- VLAN 20: impresora y nas.
- VLAN 30: teléfono.

La relación M es «está en alguna VLAN con». Cada equipo está en alguna VLAN consigo mismo.

Decidí en papel y anotá qué par o qué camino decide cada respuesta.

1. Escribí M como lista de pares. ¿Cuántos tiene?
2. ¿Es reflexiva?
3. ¿Es simétrica?
4. ¿Es transitiva?

Después imaginá que la impresora sale de la VLAN 20. Volvé a decidir la 4 y decí si M pasa a ser una relación de equivalencia. Guardá tus respuestas antes del chequeo.

## Para llevarte

- Una relación es un conjunto de pares ordenados: (x, y) y (y, x) son pares distintos.
- Reflexiva, simétrica y transitiva son universales con flecha. Un elemento, un par o un camino de dos flechas alcanza para refutar cada una.
- Q es simétrica si Q ⊆ Q⁻¹ y transitiva si Q ∘ Q ⊆ Q. Un camino que vuelve al principio pide un lazo.
- Una relación sin caminos de dos flechas es transitiva, porque nada puede ser contraejemplo.

> **Fuente.** Adaptación de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §2.2 (definiciones 2.3 a 2.5) y §2.3 (definición 2.10), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se convirtieron las definiciones en un procedimiento a mano con un caso ficticio propio.
