# ¿Cada flecha tiene su vuelta y su atajo?

Red de prueba ficticia. Cuatro servidores, web, vpn, wiki y db, se reenvían alertas. La relación H, «le reenvía alertas a», tiene estos pares.

$$
H = \{(\text{web}, \text{vpn}),\ (\text{vpn}, \text{web}),\ (\text{vpn}, \text{db}),\ (\text{web}, \text{db}),\ (\text{wiki}, \text{db})\}
$$

En una tabla, cada fila es el primer elemento del par y cada columna, el segundo. Un ✓ marca los pares de H.

| H | web | vpn | wiki | db |
|---|---|---|---|---|
| **web** | | ✓ | | ✓ |
| **vpn** | ✓ | | | ✓ |
| **wiki** | | | | ✓ |
| **db** | | | | |

En la tabla, una relación reflexiva tiene ✓ en toda la diagonal. Una simétrica se ve igual si la reflejás sobre la diagonal.

## Simetría: la relación dada vuelta

La **inversa** (*inverse*) de Q da vuelta cada par: Q⁻¹ = {(y, x) : (x, y) ∈ Q}. Q es simétrica justo cuando todo par de Q está también en Q⁻¹, es decir, cuando Q ⊆ Q⁻¹. Es una inclusión, como en la clase 04, y la refuta un solo par de Q \ Q⁻¹.

Para H, la inversa es H⁻¹ = {(vpn, web), (web, vpn), (db, vpn), (db, web), (db, wiki)}. Entonces H \ H⁻¹ = {(vpn, db), (web, db), (wiki, db)}. No está vacío, así que H no es simétrica: por ejemplo, vpn le reenvía a db y db no le reenvía a vpn.

## Transitividad: los pares a dos pasos

Juntá los pares que se arman con dos flechas seguidas. SLC los llama producto relativo (*relative product*).

$$
Q \circ Q = \{(x, z) : \exists y\ (x\,Q\,y \land y\,Q\,z)\}
$$

Q es transitiva justo cuando todo par a dos pasos ya está en Q: Q ∘ Q ⊆ Q. Lo refuta un solo par de (Q ∘ Q) \ Q.

Hay dos casos que conviene mirar con cuidado.

- **El camino puede volver al principio.** En la definición, x y z pueden ser el mismo elemento. Si x Q y e y Q x, la transitividad pide x Q x: un lazo.
- **Sin caminos no hay contraejemplo.** Si no hay dos flechas seguidas, Q ∘ Q = ∅ y la relación es transitiva, como un universal con el antecedente vacío. Por ejemplo, la relación vacía es simétrica y transitiva, pero en un conjunto con elementos no es reflexiva.

Ojo con «no simétrica». Basta un par sin vuelta. No quiere decir que ninguna flecha tenga vuelta: H tiene la ida y la vuelta entre web y vpn, y aun así no es simétrica.

## Completá el caso

En tu hoja, buscá los caminos de dos flechas de H. Ya tenés dos: web → vpn → db y vpn → web → db, que dan (web, db) y (vpn, db), y los dos están en H. Las flechas que llegan a db no siguen, porque db no reenvía nada. Encontrá los caminos que faltan, escribí H ∘ H y (H ∘ H) \ H, y decidí si H es transitiva. Si no lo es, ¿qué pares habría que sumarle?

> **Fuente.** Adaptación de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §2.2 (definiciones 2.4 y 2.5) y §2.7 (definición 2.38: inversa y producto relativo), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). SLC escribe el producto relativo con una barra, R | S; esta lectura usa ∘ y escribe Q ∘ Q. Que una relación es simétrica si y solo si es igual a su inversa también lo dice Oscar Levin en [Discrete Mathematics: An Open Introduction, §2.6](https://discrete.openmathbooks.org/dmoi4/sec_gt-relations.html), que solo se enlaza. Las caracterizaciones con Q ⊆ Q⁻¹ y Q ∘ Q ⊆ Q, la red ficticia y la tabla son propias.
