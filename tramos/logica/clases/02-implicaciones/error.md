# ¿Firmarías este informe? (20 min)

**Ayuda permitida:** sin ayuda. Leé el informe ficticio del depósito. Contiene **dos afirmaciones equivocadas**. Antes de calcular, marcá cuáles firmarías. Para cada una que rechaces, presentá evidencia que la refute y una corrección. Defendé también las que mantengas.

El depósito usa R para «sale el paquete», S para «lleva sello» y G para «lleva guía». Cada fila describe un paquete. El reglamento dice «El paquete sale solo si lleva sello o guía, o ambos».

## Informe de control

1. La regla se escribe $R \to (S \lor G)$. En VVF la salida está respaldada por el sello.
2. En FVV están los dos respaldos y el paquete sigue adentro. Ese registro también constituye una infracción.
3. La hoja de incidencias puede marcar $R \land \neg(S \lor G)$ para detectar cada infracción.
4. Con R falsa, los controles $R \to S$ y $R \to G$ dan V cualquiera sea el valor de S y G.
5. Propongo exigir que se cumplan a la vez los dos controles del punto 4. En VVV y VFF obtengo los mismos veredictos que con el reglamento, así que el cambio conserva la regla.

> **Fuente.** Adaptación de [forall x: Calgary, §5.4](https://forallx.openlogicproject.org/html/Ch5.html) y [cap. 9](https://forallx.openlogicproject.org/html/Ch9.html), de P. D. Magnus, Tim Button, Robert Trueman y Richard Zach, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se planteó un informe ficticio para contrastar reglas.
