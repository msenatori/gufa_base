# gufa_base · Tramos comunes de GUFA

Esta base reúne cuatro tramos de GUFA (Guía Universal de Formación Abierta). Cada camino define en su plan dónde va cada tramo. El material se mantiene acá y lo que avanzás en un tramo cuenta en todos los caminos que lo usan.

## Qué hay

- `base.json` enumera los tramos y sus correlativas dentro de la base. Su traducción al inglés está en `base.en.json`.
- `tramos/<id>/` contiene el plan (`tramo.json`), los recursos externos (`recursos.json`) y las clases, laboratorios y desafíos disponibles. Las traducciones van junto a cada original, por ejemplo `tramo.en.json`.
- `desafiar.sh` genera y verifica una instancia de un desafío en tu máquina. Se usa con `bash desafiar.sh tramos/<id>/desafios/01-…`.

| Tramo | Correlativas en la base | Se cursa junto con |
|---|---|---|
| `pensamiento-critico` · Pensamiento crítico y argumentación | ninguna | Escritura |
| `programacion` · Resolución de problemas y programación | ninguna | |
| `logica` · Lógica y matemática discreta | ninguna | |
| `escritura` · Escritura y comunicación técnica | Pensamiento crítico | Pensamiento crítico |

Los cuatro tramos vienen de [gufa_ciberseguridad](https://github.com/msenatori/gufa_ciberseguridad). Programación tiene cinco clases en borrador. Cada plan y cada clase indica qué conviene saber antes, qué vas a entender y qué podés construir y comprobar.

## Cómo sumar un tramo a un camino

En la lista `tramos` de `camino.json`, agregá el tramo con su posición, sus correlativas y el campo `desde` que identifica la base.

```json
{ "id": "logica", "numero": 3, "titulo": "Lógica y matemática discreta", "bloque": "Base común", "paso": 2, "requiere": [], "desde": "msenatori/gufa_base" }
```

El camino usa el contenido de esta base sin copiar la carpeta. Tiene que incluir las correlativas de `base.json` y puede pedir más. Por ejemplo, Escritura requiere Pensamiento crítico, directamente o a través de otro tramo. Consultá el [formato de GUFA](https://github.com/msenatori/gufa/blob/main/docs/formato.md) y la [guía de tramos comunes](https://github.com/msenatori/gufa/blob/main/docs/tramos-comunes.md).

## Material común · Shared material

- [Lista de problemas](comun/problemas.md) · [Problem list](comun/problemas.en.md)
- [Anexo práctico para contribuir](comun/contribuir.md) · [Contribution practice](comun/contribuir.en.md)

## Cómo contribuir

Cualquiera puede sumar o mejorar una clase, un laboratorio o un desafío de estos tramos por pull request. Estas guías explican cómo preparar el material.

- [COMO-ARMAR-UNA-CLASE.md](https://github.com/msenatori/gufa_ciberseguridad/blob/main/COMO-ARMAR-UNA-CLASE.md): la forma de una clase, qué controla el validador y qué mira una persona.
- [DESAFIOS.md](https://github.com/msenatori/gufa_ciberseguridad/blob/main/DESAFIOS.md): qué es un desafío, cómo se arma y cómo se corrige.
- [Idiomas](https://github.com/msenatori/gufa/blob/main/docs/idiomas.md): cada traducción va al lado de su original y anota de qué versión sale.
- **Evaluación de cada tramo**: en `tramos/<id>/evaluacion/` van un examinador para pegar en el asistente propio, la misma rúbrica como lista de casillas y un banco de verdadero o falso. El modelo es [el de Pensamiento crítico](tramos/pensamiento-critico/evaluacion/README.md).

### Reglas de la base

- Usá `base.json` para el plan compartido. Las carpetas `clases/`, `labs/` y `desafios/` van dentro de `tramos/<id>/`.
- Escribí cada tramo para que sirva en distintos caminos. Podés usar ejemplos de un área sin dar por hecho que quien estudia sigue un camino en particular.
- Para sumar un tramo que sirva a varios caminos, agregalo en `base.json` con sus correlativas y creá su carpeta en `tramos/`. Cada camino lo incorpora en su propio `camino.json`.
- Conservá el `id` de cada tramo. Los caminos lo usan para identificarlo y el sitio guarda el avance con ese dato.

Antes de abrir el pull request, corré el validador de la app.

```sh
git clone https://github.com/msenatori/gufa      # al lado de este repo
cd gufa && npm ci
npm run validar -- ../gufa_base
npm run traducir -- ../gufa_base                 # qué falta traducir, con la huella a anotar
```

Tiene que terminar en `Contenido válido`. Por ahora el repo de la app es privado: si no tenés acceso, abrí el pull request igual y avisalo, y el validador lo corre quien mantiene la base.

Para ver el tramo en el sitio con el camino que lo usa, cloná también el camino al lado (`git clone https://github.com/msenatori/gufa_ciberseguridad`) y, desde `gufa`, corré `CAMINOS=../gufa_ciberseguridad BASES=../gufa_base npm run dev -w site`.

## Qué corre en cada pull request

GitHub Actions, sin secretos y con permiso de solo lectura:

- **Laboratorios**: lee todos los JSON, controla el plan de `base.json` (ids, correlativas sin ciclos, una carpeta por tramo de la base) y prueba cada laboratorio con su `probar.sh`, sin red y, si tiene `Dockerfile`, en Docker.
- **Desafíos**: corre los controles de cada desafío (instancias, solución de referencia y trampas), sin red y en Docker.

El validador completo de la app corre en el CI de [msenatori/gufa](https://github.com/msenatori/gufa) sobre el `main` de este repo, y el build del sitio no se arma si algo no es válido.

## Reglas

- Lo primero se hace a mano: de memoria, sin ayuda y con tus palabras. Los agentes entran después, para escalar lo que ya sabés hacer.
- Todo resultado lleva su evidencia.
- El material se arma con fuentes que existen y se citan. Lo que no tiene fuente no va.

## Licencia

El contenido es [CC BY-SA 4.0](LICENSE), igual que el de los caminos. Los recursos externos conservan su propia licencia. Al proponer contenido aceptás publicarlo con esta licencia.
