# ¿Qué representa un cable?

En el video, una señal puede estar encendida o apagada. Para trabajar en papel, escribí **V** cuando sea verdadera la afirmación «la entrada está encendida» y **F** cuando sea falsa. Fijá el cable y el instante. Si después cambiás la señal, abrís otro caso.

Una **proposición** es lo que afirma un enunciado que puede ser verdadero o falso. Que todavía no sepas cuál de los dos valores le corresponde es otra cuestión.

## Un caso resuelto

Imaginá este diálogo ficticio frente a un tablero tapado.

- «¿Está encendida la entrada A?» pide información. No tendría sentido decir que la pregunta es falsa.
- «Encendé la entrada A» da una orden. Podés cumplirla o desobedecerla.
- «La entrada A está encendida» afirma algo. Aunque nadie levante la tapa, ya sabemos qué comprobar. Llamemos $A$ a esa proposición.

La **negación** $\neg A$ se lee «no es cierto que A». Si al levantar la tapa encontrás la entrada apagada, $A$ vale F y $\neg A$ vale V. La salida de NOT invierte así el valor de una entrada.

Una **conjunción** $A \land B$ pide que se cumplan las dos afirmaciones. Sea $B$ «la entrada B está encendida». Con A encendida y B apagada, AND entrega una salida apagada. Para comprobarlo en papel, seguí la fila V, F.

| $A$ | $B$ | $\neg A$ | $A \land B$ |
|---|---|---|---|
| V | V | F | V |
| V | F | F | F |
| F | V | V | F |
| F | F | V | F |

Cada fila de esta **tabla de verdad** propone una combinación posible. Al pasar de la primera a la segunda solo cambia B entre las entradas. Por eso la columna de $\neg A$ se mantiene mientras la de AND cambia.

Tapá la tabla y reconstruí las dos últimas filas antes del chequeo.

> Adaptación de P. D. Magnus, Tim Button, Robert Trueman y Richard Zach, [forall x: Calgary, cap. 1](https://forallx.openlogicproject.org/html/Ch1.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se trasladó la distinción entre preguntas, órdenes y afirmaciones a un tablero. La tabla simplifica el [cap. 9](https://forallx.openlogicproject.org/html/Ch9.html).
