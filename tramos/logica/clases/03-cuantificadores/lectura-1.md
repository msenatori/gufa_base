# ¿Qué afirma «toda»?

Laboratorio ficticio. Hay cinco notebooks, que nombramos a, b, c, d y e. Ese conjunto es el **dominio** (*domain*), lo que vamos a revisar. Un **predicado** (*predicate*) es una frase con un hueco, como «… tiene el disco cifrado». Lo escribimos C(x). Si ponés un nombre en el hueco obtenés una proposición: C(a) dice que la notebook a tiene el disco cifrado, y vale V o F como en las clases anteriores.

- C(x): x tiene el disco cifrado.
- K(x): x pide contraseña al arrancar.
- D(x): x tiene el sistema al día.

| Notebook | C(x) | K(x) | D(x) |
|---|---|---|---|
| a | V | V | V |
| b | V | V | F |
| c | F | V | V |
| d | F | F | V |
| e | V | F | F |

## Un caso resuelto

El informe del laboratorio dice «Toda notebook cifrada pide contraseña».

1. Decilo sin «toda»: para cualquier notebook, si está cifrada, pide contraseña.
2. El **cuantificador universal** (*universal quantifier*) ∀x se lee «para todo x». La afirmación queda ∀x (C(x) → K(x)). La x es una **variable** (*variable*): marca el lugar que ocupa cada notebook, de a una.
3. Cada notebook es un caso, como una fila de la clase 02. Poné su nombre en lugar de x y calculá la flecha.

| Notebook | C(x) | K(x) | C(x) → K(x) |
|---|---|---|---|
| a | V | V | V |
| b | V | V | V |
| c | F | V | V |
| d | F | F | V |
| e | V | F | F |

4. La afirmación pide V en las cinco filas. La notebook e da F, así que la afirmación es falsa. Alcanza con una sola: es un **contraejemplo**.

En un dominio finito, el universal funciona como una conjunción con una parte por objeto. Acá, ∀x (C(x) → K(x)) dice lo mismo que las cinco flechas unidas con ∧, desde C(a) → K(a) hasta C(e) → K(e).

¿Por qué una flecha y no una conjunción? ∀x (C(x) ∧ K(x)) diría que todas las notebooks están cifradas y piden contraseña. La notebook c ya la desmiente, aunque el informe no hablaba de ella. La flecha deja afuera a las que no están cifradas: c y d no activan la exigencia, igual que un antecedente falso en la clase 02.

El **cuantificador existencial** (*existential quantifier*) ∃x se lee «existe al menos un x». «Alguna notebook sin cifrar pide contraseña» se escribe ∃x (¬C(x) ∧ K(x)). Para mostrar que es verdadera alcanza con un **testigo** (*witness*): la notebook c.

Volvé a la silla roja del video. ¿En qué fila de un cuadro como este la pondrías frente a «todos los cuervos son negros»? Contestalo de memoria en el chequeo.

> **Fuente.** Adaptación de [forall x: Calgary, cap. 23](https://forallx.openlogicproject.org/html/Ch23.html) y [§24.1](https://forallx.openlogicproject.org/html/Ch24.html), de P. D. Magnus, Tim Button, Robert Trueman y Richard Zach, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Traducción, dominio ficticio y cuadro por objeto.
