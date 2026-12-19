# Cambiar un número por su resto

En el video, la congruencia se comporta como la igualdad cuando se suma y se multiplica. Este bloque lo demuestra con la definición por la diferencia y lo usa para calcular el resto de una cuenta grande sin hacerla entera.

## Sumar y multiplicar congruentes

Si a ≡ b (mod n) y c ≡ d (mod n), entonces:

$$
a + c \equiv b + d, \qquad a - c \equiv b - d, \qquad a \cdot c \equiv b \cdot d \pmod{n}
$$

**La suma, resuelta.** Que a ≡ b quiere decir que a − b = k · n para algún entero k, y que c ≡ d quiere decir que c − d = j · n para algún entero j. Al sumar las dos igualdades:

$$
(a + c) - (b + d) = (k + j) \cdot n
$$

La diferencia es múltiplo de n, así que a + c ≡ b + d. La resta sale igual, con k − j.

**El producto.** Hay que mirar la diferencia ac − bd. Sumando y restando bc:

$$
ac - bd = c\,(a - b) + b\,(c - d) = (ck + bj) \cdot n
$$

También es múltiplo de n. En resumen: en una cuenta con sumas, restas y productos podés cambiar cualquier número por otro congruente, por ejemplo su resto, y el resultado queda en la misma clase.

## Un ejemplo resuelto

¿Qué resto deja 83 · 59 + 41 al dividir por 7? En lugar de multiplicar, cambiá cada número por su resto: 83 = 7 · 11 + 6, 59 = 7 · 8 + 3 y 41 = 7 · 5 + 6.

$$
83 \cdot 59 + 41 \equiv 6 \cdot 3 + 6 = 24 \equiv 3 \pmod{7}
$$

Si un resultado intermedio crece, también se puede cambiar por su resto: 6 · 3 = 18 ≡ 4, y 4 + 6 = 10 ≡ 3. Y no hace falta que el reemplazo sea el resto: 6 ≡ −1 (mod 7), así que la cuenta también es (−1) · 3 + (−1) = −4 ≡ 3. Para comprobarlo entero: 83 · 59 + 41 = 4938 = 7 · 705 + 3.

## Potencias

Una potencia es un producto repetido, así que en cada paso se multiplica el resto anterior y se vuelve a tomar el resto. Con las potencias de 3 módulo 7:

| k | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| resto de 3ᵏ | 3 | 2 | 6 | 4 | 5 | 1 | 3 |

Por ejemplo, 3⁴ ≡ 6 · 3 = 18 ≡ 4. En k = 6 aparece un 1, y desde ahí la tabla se repite: multiplicar por 3⁶ es como multiplicar por 1.

```mermaid
flowchart LR
  accTitle: Las potencias de 3 módulo 7 dan vueltas
  accDescr: Cada flecha multiplica por 3 y toma el resto al dividir por 7. Desde 3 se pasa a 2, a 6, a 4, a 5 y a 1, y desde 1 se vuelve a 3. El ciclo tiene seis pasos.
  A["3¹ ≡ 3"] --> B["3² ≡ 2"] --> C["3³ ≡ 6"] --> D["3⁴ ≡ 4"] --> E["3⁵ ≡ 5"] --> F["3⁶ ≡ 1"] --> A
```

Para 3²⁰ alcanza con escribir 20 = 6 · 3 + 2:

$$
3^{20} = (3^6)^3 \cdot 3^2 \equiv 1^3 \cdot 2 = 2 \pmod{7}
$$

## Lo que no se puede cambiar: el exponente

La regla habla de los números que se suman o se multiplican. El exponente no es uno de ellos: cuenta cuántas veces se multiplica. Como 20 ≡ 6 (mod 7), uno podría querer cambiar 3²⁰ por 3⁶, pero 3⁶ ≡ 1, y 3²⁰ ≡ 2. Lo que sirve para acortar el exponente es el ciclo de la tabla, que acá tiene seis pasos, no siete.

> **Fuentes.** Adaptación de colaboradores de Wikipedia, [Aritmética modular](https://es.wikipedia.org/w/index.php?title=Aritm%C3%A9tica_modular&oldid=174699291), sección «Proposiciones básicas», proposición 2 y su demostración, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). Cambios: la suma y el producto se escriben con la diferencia y en otro orden; los ejemplos, la tabla, el diagrama y la advertencia sobre el exponente con 3²⁰ son propios. La misma advertencia está en Mathematics for Computer Science, §8.7, y las mismas reglas en Oscar Levin, [Discrete Mathematics: An Open Introduction, §6.2](https://discrete.openmathbooks.org/dmoi4/sec_addtops-numbth.html), *Congruence and Arithmetic*, y en el video de MIT OpenCourseWare, que solo se enlazan.
