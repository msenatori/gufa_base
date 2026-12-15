# Una pregunta en cada bifurcación

En este correo ficticio, **un reparto es la cantidad de sellos de cada valor**. Recibir un sello de 3 y otro de 7 es el mismo reparto en los dos órdenes. Si en el mostrador contaste dos, volvé a comparar las cantidades. En la clase 3 vas a revisar qué datos permiten distinguir dos recorridos. Si en cambio registráramos la secuencia de colocación, tendríamos dos registros. La suma de 10 por sí sola no nos dice cuál de las dos cosas se pidió contar.

Para encontrar todos los repartos, separo los que **no usan ningún 7** de los que **usan al menos uno**. Cualquier reparto cae de un lado, nunca de los dos. En el segundo lado aparto un 7. No prometí que fuera el único.

## El dibujo para 10

Cada punto dice cuánto falta y qué sellos puedo usar a partir de ahí. Cada línea representa una decisión. Una hoja es un extremo donde ya sé cómo termina la búsqueda, incluso si termina mal.

- **Faltan 10; valen 3 y 7.**
  - Sin 7: faltan 10; solo valen los de 3. Tres dan 9 y cuatro dan 12. Cierro sin reparto.
  - Aparto un 7: faltan 3; siguen valiendo 3 y 7. Otro 7 se pasaría. Completo con un 3. Cierro con éxito.

En la segunda hoja tengo el pago del **resto**. Para volver al pedido original recupero el 7 que aparté: un 3 y un 7. Compruebo que suman 10. No hay otra salida: en la primera rama no puedo usar ese 7 y en la segunda no había otra manera de completar 3.

Si el resto llega a cero, ya terminé: hay una sola forma de no agregar nada. Es distinto de que todavía falte dinero y no haya cómo cubrirlo.

## Probá el dibujo

Copialo en papel. Tapá el comienzo y volvé desde la hoja que sirve. Destapá y señalá dónde habría que cambiar una decisión para obtener otro reparto. Compará con tu hoja del mostrador. Guardá la diferencia entre registrar el orden y contar sellos. Si te perdés en otro caso, volvé a este dibujo después de entregar tu intento.

> Traducción y adaptación de Michelle Manes, [Mathematics for Elementary Teachers, Problem Bank 15](https://pressbooks.oer.hawaii.edu/mathforelementaryteachers/chapter/problem-bank/), © 2018, y de H. Abelson y G. J. Sussman con J. Sussman, adaptación de M. Henz y T. Wrigstad con J. Sussman, [SICP, Counting change](https://sicp.sourceacademy.org/chapters/1.2.2.html#h1). [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Se reemplazó el cambio por franqueo de 10, con dibujo y reconstrucción propios.
