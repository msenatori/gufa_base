**Ayuda permitida:** sin ayuda en el primer intento de cada bloque, con papel y esta consigna. Al cerrar cada bloque, documentación: los pasajes de *forall x: Calgary* que se indican, en inglés, y sus soluciones, recién después de anotar qué esperás encontrar.

# ¿Qué dice cada afirmación sobre el dominio?

Antes de decidir un valor, anotá qué esperás. Antes de abrir una solución o el contraste automático, anotá qué esperás que confirme. Conservá los intentos aunque los corrijas. En cada bloque dejá escrito cómo comprobaste cada resultado y qué objeto decide cada valor.

## Animales del zoológico (35 min)

Clave adaptada del libro. El dominio son todos los animales.

- A(x): x es un caimán.
- M(x): x es un mono.
- E(x): x es un reptil.
- Z(x): x vive en el zoológico.
- a: Amos.

Simbolizá cada oración. Conservamos la numeración del libro.

3. Algún reptil vive en el zoológico.
4. Todo caimán es un reptil.
5. Cualquier animal que vive en el zoológico es un mono o un caimán.
6. Hay reptiles que no son caimanes.
7. Si algún animal es un reptil, Amos es un reptil.
8. Si un animal cualquiera es un caimán, ese animal es un reptil.

Escribí la negación de 4, 5 y 6 en palabras y en símbolos, con la negación pegada a los predicados. Las oraciones 7 y 8 tienen la misma forma, «si…, …». Explicá por qué en una el cuantificador queda dentro del antecedente de la flecha y en la otra abarca la flecha entera.

Contrastá tus fórmulas con la [solución del ejercicio C del capítulo 24](https://forallx.openlogicproject.org/html/A24.html). El libro escribe R donde acá va E.

**Para retomar**, guardá las seis fórmulas y las tres negaciones. Al volver, reescribí la 5 y su negación sin mirar.

## Tres personas, seis oraciones (40 min)

Interpretación del libro. El dominio son Lemmy, Courtney y Eddy. G(x) es verdadero de los tres. H(x) es verdadero solo de Courtney. M(x) es verdadero solo de Lemmy y de Eddy. Esta M no es la del bloque anterior: cada bloque tiene su clave.

Armá un cuadro con una fila por persona y una columna por predicado. Decidí el valor de cada oración y anotá qué persona lo decide, o cómo revisaste a las tres.

6. ∃x H(x)
7. ∀x H(x)
8. ∃x ¬M(x)
9. ∃x (H(x) ∧ G(x))
11. ∀x (H(x) ∨ M(x))
14. ∃x G(x) ∧ ∃x ¬G(x)

Escribí la negación de 7, 11 y 14 sin dejar la negación delante de un cuantificador. Comprobá en el cuadro que cada una da el valor opuesto. Después agregá al dominio una cuarta persona que haga falsa la 11, sin cambiar los datos de las otras tres. ¿Qué tiene que cumplir esa persona? ¿Qué otra oración de la lista puede cambiar según lo que elijas para ella?

Contrastá los valores con la [solución del ejercicio B del capítulo 31](https://forallx.openlogicproject.org/html/A31.html).

**Para retomar**, guardá el cuadro y las tres negaciones. Al volver, explicá en voz alta qué persona decide la 11 en el dominio de cuatro.

## Un dominio chico que separa (40 min)

Para cada par, construí una interpretación en la que una oración sea verdadera y la otra falsa. Escribí el dominio, de qué objetos es verdadero cada predicado y el valor de cada oración. Empezá con un solo objeto y agregá más solo si no alcanza. Un predicado puede no ser verdadero de ningún objeto.

1. ∀x (P(x) → ¬Q(x)) y ∃x (P(x) ∧ ¬Q(x))
2. ∃x (P(x) ∧ Q(x)) y ∃x (P(x) → Q(x))
3. ∀x (P(x) → Q(x)) y ∀x (P(x) ∧ Q(x))

Por último, mostrá con una interpretación que de ∀x (A(x) → B(x)) no se sigue ∃x B(x). Tiene que hacer verdadera la primera y falsa la segunda. ¿Qué tienen en común tus cuatro interpretaciones?

Contrastá los tres pares con la [solución del capítulo 33](https://forallx.openlogicproject.org/html/A33.html), ejercicios B.5 a B.7. El libro nombra los objetos 0, 1… y deja en blanco el predicado que no es verdadero de nada. El libro no resuelve el ejercicio D.1, del que sale la última interpretación: comprobala calculando las dos oraciones en tu dominio.

**Para retomar**, guardá las cuatro interpretaciones. Al volver, cambiá un dato de la primera para que las dos oraciones den el mismo valor.

## Un dictamen sobre la política de cuentas (50 min)

Caso ficticio. Una oficina tiene seis cuentas. A(x) significa que x es administradora. B(x), que está dada de baja. S(x), que usa segundo factor.

| Cuenta | A(x) | B(x) | S(x) |
|---|---|---|---|
| ana | V | F | V |
| bruno | V | V | F |
| ceci | F | F | F |
| dario | F | F | V |
| eli | V | F | V |
| gael | F | V | F |

La política dice «Toda cuenta administradora que no esté dada de baja usa segundo factor». Un compañero propone cuatro borradores para escribirla.

- (i) ∀x (A(x) → S(x))
- (ii) ∀x (A(x) ∧ ¬B(x) ∧ S(x))
- (iii) ∃x ((A(x) ∧ ¬B(x)) → S(x))
- (iv) ∀x (¬S(x) → (¬A(x) ∨ B(x)))

Redactá un dictamen para la responsable de sistemas. Tiene que decir qué borradores expresan la política, si la política se cumple en este cuadro y qué afirmación habría que probar para sostener que no se cumple. La responsable propone dar de baja a todas las cuentas administradoras para cumplir la política. Incluí tu opinión con evidencia. Otra persona tiene que poder reproducir cada valor que des con el cuadro.

**Para retomar**, guardá el dictamen y las predicciones de los cuatro bloques. Transcribí tus resultados en la entrega de práctica. Después de comparar, marcá la primera diferencia y rehacé ese valor. Si todo coincide, cambiá una sola celda del cuadro para que la política deje de cumplirse y justificá cuál elegiste.

> **Fuentes de los cuatro bloques.** Adaptación de P. D. Magnus, Tim Button, Robert Trueman y Richard Zach, [forall x: Calgary, cap. 24, ejercicio C.3–8](https://forallx.openlogicproject.org/html/Ch24.html), [cap. 31, ejercicio B](https://forallx.openlogicproject.org/html/Ch31.html) y [cap. 33, ejercicios B.5–7 y D.1](https://forallx.openlogicproject.org/html/Ch33.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Traducción, cambio de R por E, oración 8 reformulada para que se lea como universal en castellano, selección de oraciones, negaciones, cuarta persona y caso ficticio de las cuentas.
