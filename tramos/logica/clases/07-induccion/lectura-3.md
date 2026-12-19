# Revisá dos demostraciones

Para revisar una demostración por inducción, propia o ajena, recorré estos cinco controles.

1. **El enunciado.** ¿Está escrito P(n) para un solo n, sin «para todo» adentro? ¿Desde qué n afirma la conclusión?
2. **El caso base.** ¿Se comprobó P(a) para el primer n de la conclusión?
3. **La dirección.** ¿El paso supone P(k) para un k ≥ a cualquiera y llega a P(k + 1)?
4. **La hipótesis.** ¿En qué renglón del paso se usa? Marcalo.
5. **El primer paso.** ¿El argumento del paso funciona con k = a? Hacelo con números.

Si un control falla, decí cuál. Si se puede arreglar, decí qué queda demostrado después del arreglo, por ejemplo desde qué n.

## Probalo sin modelo

Casos propios. Dos personas entregaron estas demostraciones.

**Argumento A.** «Para todo n ≥ 1, 4ⁿ − 1 es múltiplo de 3. Caso base: 4¹ − 1 = 3. Paso: sea k ≥ 1 y supongamos que 4ᵏ − 1 = 3j para algún entero j. Entonces 4ᵏ⁺¹ − 1 = 4 · 4ᵏ − 1 = 4(3j + 1) − 1 = 12j + 3 = 3(4j + 1), que es múltiplo de 3. Por inducción, vale para todo n ≥ 1.»

**Argumento B.** «Para todo n ≥ 0, 2ⁿ ≥ n + 2. Supongamos que 2ᵏ ≥ k + 2 para un k ≥ 0. Entonces 2ᵏ⁺¹ = 2 · 2ᵏ ≥ 2(k + 2) = 2k + 4 ≥ k + 3, porque k ≥ 0. Eso es P(k + 1). Por inducción, vale para todo n ≥ 0.»

En papel, pasá cada argumento por los cinco controles y decidí si es una demostración completa. Si no lo es, decí qué falta, desde qué n la afirmación es verdadera y cómo se arregla.

Después cambiá en el argumento A «múltiplo de 3» por «múltiplo de 5» y decidí qué hace falta para saber si la afirmación nueva vale para todo n ≥ 1. Guardá tus respuestas antes del chequeo.

## Para llevarte

- Comprobar muchos casos no demuestra un «para todo n». Un caso que falla lo refuta.
- Una demostración por inducción tiene dos partes: el caso base, P(a), y el paso, P(k) → P(k + 1) para todo k ≥ a. Sin cualquiera de las dos, no demuestra nada.
- En el paso se supone P(k) para un k cualquiera, no para todos, y se va de P(k) a P(k + 1), en esa dirección.
- Lo difícil del paso es encontrar P(k) adentro de P(k + 1), y el paso tiene que funcionar también para el primer k.

> **Fuente.** Aplicación propia de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), apéndice B, §B.2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Los controles convierten la estructura de la lectura 1 en un procedimiento de revisión.
