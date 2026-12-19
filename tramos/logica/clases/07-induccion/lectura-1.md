# Una ficha que empuja a la siguiente

En el video de Khan Academy se calcula a mano S(3) = 6 y S(4) = 10, y se quiere demostrar que S(n) = n(n + 1)/2 para todo entero positivo n. Por más casos que se calculen, no se termina nunca: los enteros positivos son infinitos. Esta lectura muestra cómo se demuestra una afirmación así sin revisar los casos uno por uno.

## Muchos casos no son todos los casos

«Para todo n ≥ 1, P(n)» es un universal, como los de la clase 03. Un solo n que falle lo refuta, y ninguna cantidad de casos que den bien lo demuestra.

La palabra «inducción» también se usa para generalizar a partir de lo observado: vi muchas esmeraldas verdes, así que todas lo son. La **inducción matemática** (*mathematical induction*) es otra cosa: no generaliza, demuestra.

## El principio

Para demostrar que P(n) vale para todo n ≥ a hacen falta dos cosas:

$$
\underbrace{P(a)}_{\text{caso base}}
\qquad \text{y} \qquad
\underbrace{\forall k \ge a\ \big(P(k) \to P(k+1)\big)}_{\text{paso inductivo}}
$$

- El **caso base** (*base case*) es P(a): se comprueba directamente para el primer n de la afirmación.
- El **paso inductivo** (*inductive step*) es un condicional para un k ≥ a cualquiera. Como en la clase 02, para demostrar un condicional se supone el antecedente, P(k), y se llega al consecuente, P(k + 1). Ese supuesto se llama **hipótesis inductiva** (*inductive hypothesis*).

¿Por qué alcanza? El caso base da P(1). El paso con k = 1 dice «si P(1), entonces P(2)», y como P(1) es verdadera, P(2) también. El paso con k = 2 lleva de P(2) a P(3), y así. A cualquier n se llega usando el paso n − 1 veces.

```mermaid
flowchart LR
  accTitle: La cadena de la inducción
  accDescr: El caso base da P(1). Una flecha marcada paso con k igual a 1 lleva de P(1) a P(2), otra con k igual a 2 lleva de P(2) a P(3), otra con k igual a 3 lleva de P(3) a P(4), y la cadena sigue.
  P1["P(1), caso base"] -->|"paso, k = 1"| P2["P(2)"]
  P2 -->|"k = 2"| P3["P(3)"]
  P3 -->|"k = 3"| P4["P(4)"]
  P4 --> M["…"]
```

Suponer P(k) no es suponer lo que se quiere demostrar. Se supone para un solo k, y solo para ver que de ahí sale P(k + 1). Lo que se quiere demostrar es que P(n) vale para todos los n.

## Un caso resuelto: n bits en 1

Caso propio. Un número binario de n bits con todos los bits en 1 vale 1 + 2 + 4 + ⋯ + 2ⁿ⁻¹. Por ejemplo, 111 vale 1 + 2 + 4 = 7. La afirmación es que, para todo n ≥ 1,

$$
1 + 2 + 4 + \cdots + 2^{n-1} = 2^n - 1.
$$

| n | suma | 2ⁿ − 1 |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 1 + 2 = 3 | 3 |
| 3 | 1 + 2 + 4 = 7 | 7 |
| 4 | 1 + 2 + 4 + 8 = 15 | 15 |

La tabla convence, pero no demuestra. Esta es la demostración.

**El enunciado.** P(n) es «1 + 2 + ⋯ + 2ⁿ⁻¹ = 2ⁿ − 1». No lleva «para todo n» adentro: es una afirmación sobre un solo n. Por ejemplo, P(3) dice que 1 + 2 + 4 = 7.

**Caso base.** P(1): a la izquierda hay un solo término, 2⁰ = 1, y a la derecha, 2¹ − 1 = 1. Es verdadera.

**Paso inductivo.** Sea k ≥ 1 cualquiera. La hipótesis es P(k): 1 + 2 + ⋯ + 2ᵏ⁻¹ = 2ᵏ − 1. Hay que llegar a P(k + 1): 1 + 2 + ⋯ + 2ᵏ⁻¹ + 2ᵏ = 2ᵏ⁺¹ − 1. La izquierda de P(k + 1) empieza con la izquierda de P(k), así que se reemplaza esa parte con lo que da la hipótesis:

$$
\begin{aligned}
1 + 2 + \cdots + 2^{k-1} + 2^k &= (2^k - 1) + 2^k && \text{por la hipótesis} \\
&= 2 \cdot 2^k - 1 \\
&= 2^{k+1} - 1.
\end{aligned}
$$

**Conclusión.** Valen el caso base y el paso, así que, por inducción, P(n) vale para todo n ≥ 1. Por ejemplo, un byte con sus 8 bits en 1 vale 2⁸ − 1 = 255.

> **Fuente.** Adaptación de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), apéndice B, §B.1 (la inducción matemática frente a generalizar a partir de casos, con el ejemplo de las esmeraldas) y §B.2 (el principio, por qué el caso base y el paso alcanzan y el nombre de hipótesis inductiva), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Cambios: traducción, principio escrito con cuantificadores, diagrama y caso de los bits propios. La misma estructura está en Oscar Levin, [Discrete Mathematics: An Open Introduction, §4.5](https://discrete.openmathbooks.org/dmoi4/sec_seq-induction.html), subsección *Formalizing Proofs*, que solo se enlaza. La identidad de los bits, contada de 2⁰ a 2ⁿ, es el ejercicio adicional 2 de esa sección.
