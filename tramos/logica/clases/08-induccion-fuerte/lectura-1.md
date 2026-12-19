# Cuando el caso anterior no alcanza

En el juego del video del MIT, una pila de 10 bloques se puede partir, por ejemplo, en una de 3 y otra de 7. Después, el juego sigue en esas dos pilas. Para saber cuántos puntos dan, hace falta la afirmación para 3 y para 7, no para 9. La inducción de la clase 07 solo supone P(k), el caso anterior. Esta lectura muestra la forma de inducción que permite suponer todos los casos anteriores.

## Un caso donde P(k) no sirve

Caso propio. Un número primo es un entero mayor que 1 cuyos únicos divisores positivos son 1 y él mismo. La afirmación es que todo entero n ≥ 2 es primo o es un producto de primos.

Pensá en 60. El número anterior, 59, es primo, y saberlo no dice nada sobre 60. Lo que sirve es que 60 = 6 · 10. Como 6 = 2 · 3 y 10 = 2 · 5, queda 60 = 2 · 3 · 2 · 5. Los casos que hacen falta son 6 y 10, lejos de 59. Para 91 = 7 · 13 serían 7 y 13. No se sabe de antemano cuáles van a hacer falta, así que se suponen todos.

```mermaid
flowchart TD
  accTitle: Qué casos usa 60
  accDescr: El 60 usa al 6 y al 10, porque 60 es 6 por 10. El 6 usa al 2 y al 3, y el 10 usa al 2 y al 5. El 59 no aparece.
  A["60 = 6 · 10"] --> B["6 = 2 · 3"]
  A --> C["10 = 2 · 5"]
  B --> D["2, primo"]
  B --> E["3, primo"]
  C --> F["2, primo"]
  C --> G["5, primo"]
```

## El principio

Para demostrar que P(n) vale para todo n ≥ a con **inducción fuerte** (*strong induction*), hacen falta dos cosas:

$$
\underbrace{P(a)}_{\text{caso base}}
\qquad \text{y} \qquad
\underbrace{\forall k \ge a\ \Big( \big(P(a) \wedge P(a+1) \wedge \cdots \wedge P(k)\big) \to P(k+1) \Big)}_{\text{paso inductivo}}
$$

- El caso base es el mismo que en la clase 07.
- En el paso, la hipótesis ya no es solo P(k): es P(j) para todo j con a ≤ j ≤ k. Se la llama **hipótesis inductiva fuerte**. Por contraste, a la inducción de la clase 07 se la llama inducción simple o débil (*weak induction*).

¿Por qué alcanza? El caso base da P(a). El paso con k = a dice: si vale P(a), vale P(a + 1). Ahora valen P(a) y P(a + 1), y el paso con k = a + 1 da P(a + 2), y así. Cuando se llega a k + 1, ya se pasó por todos los anteriores. La hipótesis fuerte solo permite usarlos.

El nombre no quiere decir que demuestre más cosas: lo fuerte es la hipótesis. Las dos formas son equivalentes. Una demostración por inducción fuerte se puede reescribir como una por inducción simple, y al revés.

## Un caso resuelto: los primos

**El enunciado.** P(n) es «n es primo o es un producto de primos».

**Caso base.** P(2): 2 es primo.

**Paso inductivo.** Sea k ≥ 2 cualquiera. La hipótesis fuerte es P(j) para todo j con 2 ≤ j ≤ k. Hay que llegar a P(k + 1). Hay dos casos.

- Si k + 1 es primo, P(k + 1) vale.
- Si no, k + 1 = d · e, con d y e entre 2 y k. Ninguno llega a k + 1: si d ≥ 2, entonces e ≤ (k + 1)/2 ≤ k, y lo mismo para d. **Por la hipótesis**, aplicada a d y a e, no a k, cada uno es primo o producto de primos. Juntando los dos productos, k + 1 es un producto de primos.

**Conclusión.** Por inducción fuerte, P(n) vale para todo n ≥ 2. Con 60, el paso usa P(6) y P(10), como en el diagrama.

> **Fuentes.** Adaptación de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), apéndice B, §B.3 (la variante que supone la afirmación para todos los números menores y por qué también alcanza), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). La equivalencia de las dos formas y los nombres «fuerte» y «débil» salen de colaboradores de Wikipedia, [Inducción matemática](https://es.wikipedia.org/wiki/Inducci%C3%B3n_matem%C3%A1tica), sección «Inducción fuerte», [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). Cambios: traducción, principio escrito con conectores, el caso de 60 y el diagrama, propios. La misma demostración de los primos está en Oscar Levin, [Discrete Mathematics: An Open Introduction, §4.6](https://discrete.openmathbooks.org/dmoi4/sec_seq-strong-induction.html), ejemplo 4.6.4, que solo se enlaza.
