# ¿Quién necesita qué?

Taller ficticio. Tenés dos carteles y querés saber si dan la misma instrucción.

- «Si traés la ficha, te entregamos la pieza».
- «Te entregamos la pieza solo si traés la ficha».

Usá $T$ para «traés la ficha» y $E$ para «te entregamos la pieza». En el primer cartel traer la ficha alcanza para exigir la entrega. Se escribe $T \to E$. En el segundo, la ficha es un requisito para entregar. Si hay entrega tiene que haber ficha. Se escribe $E \to T$.

Al intercambiar las partes obtenés la **recíproca** (*converse*). Para orientarte cuando cambia el orden de las palabras, leé «A solo si B» como «A requiere B». En cambio, «A si B» dice que con B alcanza para A.

Probá seguir una fila por este diagrama. Las flechas del dibujo indican qué pregunta leer después.

```mermaid
flowchart TD
  accTitle: Cómo evaluar una promesa
  accDescr: Con antecedente falso la promesa vale V. Con antecedente verdadero hay que mirar el consecuente.
  A{¿Se cumple el antecedente?} -->|Sí| B{¿Se cumple el consecuente?}
  A -->|No| C[V por quedar fuera]
  B -->|Sí| D[V por cumplimiento]
  B -->|No| E[F por incumplimiento]
```

En orden $T,E$, la fila VF hace falsa la primera regla. Tenés ficha y te vas sin pieza. Para la recíproca empezás mirando la entrega. Como falta, esa segunda regla da V.

Completá de memoria la razón que falta en tu hoja. «En FV las reglas también difieren, porque la primera exige … y la segunda exige …». Probá leer cada cartel en voz alta desde el lugar de quien retira la pieza.

Hay otra forma de cambiar la primera regla. **Negarla** equivale a describir exactamente su incumplimiento. Para $\neg(T \to E)$ necesitás $T \land \neg E$. Si, en cambio, intercambiás las letras, obtenés una regla que incluso puede coexistir con la original. En VV se cumplen las dos.

> **Fuente.** Adaptación de [forall x: Calgary, §5.4](https://forallx.openlogicproject.org/html/Ch5.html) y [cap. 9](https://forallx.openlogicproject.org/html/Ch9.html), de P. D. Magnus, Tim Button, Robert Trueman y Richard Zach, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Traducción, carteles ficticios y diagrama a partir de la tabla.
