# ¿Qué foto mostrarías para reclamar?

Lavandería ficticia. Un cartel promete «Si pagás el servicio rápido, tu ropa está lista a las seis». Guardaste el recibo del servicio rápido y a las seis sacaste una foto de tu ropa todavía en la lavadora.

1. Llamá $R$ a «pagué el servicio rápido» y $L$ a «mi ropa está lista a las seis». Las dos frases hablan del mismo pedido.
2. Escribí $R \to L$. La parte que activa la exigencia es el **antecedente** (*antecedent*), acá $R$. La parte exigida es el **consecuente** (*consequent*), acá $L$.
3. El recibo fija $R$ en V. La foto fija $L$ en F. Darle un valor a cada letra es una **asignación** (*valuation*).
4. Esa fila hace falsa la implicación (*implication*). Un solo pedido así es un **contraejemplo** (*counterexample*) a la afirmación de que la lavandería cumple siempre.

¿Y si perdiste el recibo? La foto sola también encaja con un pedido común. En ese caso el cartel no fija hora. Desconocer el pago tampoco te autoriza a escribir F para $R$. Tenés dos filas posibles con $L$ falsa y distintos veredictos.

| R | L | $R \to L$ | Qué pasó |
|---|---|---|---|
| V | V | V | Se cumplió lo prometido. |
| V | F | F | Faltó lo prometido. |
| F | V | V | El pedido común estuvo listo. |
| F | F | V | El pedido común siguió en proceso. |

Usamos el **condicional material** (*material conditional*). Cuando el antecedente es falso, el condicional vale V porque esa fila queda fuera de la exigencia. Esto suele sorprender. Un pedido común atrasado es compatible con la promesa, aunque por sí solo diga muy poco sobre el servicio rápido.

Volvé a tu dibujo de AND. Una cosa es calcular la salida del circuito con dos entradas. Otra es evaluar una afirmación sobre él, como «si la salida está encendida, la primera entrada está encendida». Para ponerla a prueba tendrías que buscar una salida encendida con la primera entrada apagada. Reconstruí el dibujo de memoria en el chequeo.

> **Fuente.** Adaptación de [forall x: Calgary, §5.4](https://forallx.openlogicproject.org/html/Ch5.html) y [cap. 9](https://forallx.openlogicproject.org/html/Ch9.html), de P. D. Magnus, Tim Button, Robert Trueman y Richard Zach, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Traducción y aplicación de la tabla a una promesa ficticia.
