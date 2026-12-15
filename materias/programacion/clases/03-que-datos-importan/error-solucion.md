# Qué permiten concluir las notas

Caso ficticio. Fallan **C, D y G**.

- **C.** Desde I hay cuatro originales: cc, cd, dc y dd. Se puede volver por cualquiera de los dos puentes. En A, en cambio, de I a J solo está g: desde N quedan ag y bg. No alcanza con contar los lugares visitados.
- **D.** Desde I, dd deja I,S,I sin usar c; cc deja la misma copia y sí lo usa. Se puede usar c, no es obligatorio. En B ambos originales llevan g. Una duda sobre un tramo no se traslada necesariamente a los demás.
- **G.** Desde N, abe y bae dejan N,I,N,J. Las mismas letras y el mismo destino admiten dos órdenes. En H sí se recupera el orden: S —f→ J —e→ N. Cada par consecutivo fija el puente. Conocer solo el destino y las letras usadas no da esa garantía.
- **E y F.** Desde J quedan fca, fcb, fda y fdb. El primer paso es fijo y hay dos elecciones independientes después. Ninguna letra se repite: los tres tramos unen pares distintos de zonas. Esto no identifica el último puente.

En la clase 4, reintentá C y E separando todas las opciones para un pago. Para A, B, D y F, probá si una condición vale para cada reparto o solo para alguno. Para G y H, cambiá el orden de los mismos sellos y revisá qué exige el pedido.

Fuente: [Levin ©2013–2019, Graph Theory](https://discrete.openmathbooks.org/dmoi3/ch_graphtheory.html) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)). Traducción y adaptación: contraste de registros.
