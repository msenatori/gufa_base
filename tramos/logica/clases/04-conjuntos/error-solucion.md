# Qué conservar del informe

1. **Conservar.** nico y omar están en los dos talleres y se cuentan una vez: L ∪ P = {lola, nico, omar, pia, sol}, con cinco elementos.
2. **Corregir.** Revisar dos elementos no alcanza para un universal: hay que revisar los tres de L. lola está en literatura y no está en programación ni en dibujo, así que es un contraejemplo. L ⊆ P ∪ D es falsa, porque L \ (P ∪ D) = {lola}.
3. **Conservar.** P \ L = {pia, sol}. nico y omar también están en programación, pero están en literatura, así que no quedan.
4. **Conservar.** U \ L = {pia, quique, sol} y U \ P = {lola, quique}, cuya intersección es {quique}. Por otro lado, L ∪ P deja afuera solo a quique. Es la ley de De Morgan: no estar en ninguno es estar fuera de L y fuera de P.
5. **Conservar.** quique está en dibujo y no está en literatura ni en programación. Un elemento de D fuera de L ∪ P alcanza para refutar la inclusión.
6. **Corregir.** L ∩ P = {nico, omar}, así que U \ (L ∩ P) = {lola, pia, quique, sol}, y no {quique}. Para salir de la intersección alcanza con faltar en uno de los dos talleres. La igualdad correcta es U \ (L ∩ P) = (U \ L) ∪ (U \ P), y los dos lados dan {lola, pia, quique, sol}.
7. **Conservar.** L ∩ D = {nico}. Se revisó el único elemento y está en P, así que la inclusión vale.

Fijate en lo que separa el punto 2 del 7. En el 7, el conjunto de la izquierda tiene un solo elemento y se lo revisó. En el 2 se revisaron dos de tres y se dio por probado el universal. Entre el 4 y el 6, la fórmula de la derecha es la misma: lo que cambia es si se complementa una unión o una intersección. Si firmaste el 6, calculá su lado izquierdo antes de mirar el derecho.

> **Fuente.** Aplicación propia de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), cap. 1, §1.2 y §1.4, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), al informe ficticio.
