# gufa_base · Materias comunes de GUFA

Las materias de GUFA (Guía Universal de Formación Abierta) que sirven para más de una carrera. Cada carrera vive en su propio repo y suma estas materias a su plan, en el paso que le toca; el material está una sola vez, acá.

En el sitio, una materia común aparece dentro de cada carrera que la usa, con su paso y sus correlativas en el mapa de esa carrera. Lo que alguien avanza en una materia común cuenta en todas las carreras que la usan.

## Qué hay

- `base.json`: las materias comunes y las correlativas entre ellas. No dice pasos: el paso lo pone cada carrera.
- `base.en.json`: su traducción al inglés.
- `materias/<id>/`: una carpeta por materia, igual que en el repo de una carrera, con su plan (`materia.json`), sus recursos externos (`recursos.json`) y, cuando estén, sus clases, laboratorios y desafíos. Cada archivo tiene su traducción al lado (`materia.en.json`).
- `desafiar.sh`: genera una instancia de un desafío en tu máquina y la verifica, por ejemplo `bash desafiar.sh materias/<id>/desafios/01-…`.

| Materia | Correlativas en la base | Se cursa junto con |
|---|---|---|
| `pensamiento-critico` · Pensamiento crítico y argumentación | ninguna | Escritura |
| `programacion` · Resolución de problemas y programación | ninguna | |
| `logica` · Lógica y matemática discreta | ninguna | |
| `escritura` · Escritura y comunicación técnica | Pensamiento crítico | Pensamiento crítico |

Las cuatro salieron de [gufa_ciberseguridad](https://github.com/msenatori/gufa_ciberseguridad), que las usa desde acá. Todavía tienen el plan y la bibliografía; las clases se suman de a poco.

## Cómo usa una carrera estas materias

En su `carrera.json`, la carrera nombra la materia como cualquier otra, con su número, bloque, paso y correlativas, y le agrega de dónde sale:

```json
{ "id": "logica", "numero": 3, "titulo": "Lógica y matemática discreta", "bloque": "Base común", "paso": 2, "requiere": [], "desde": "msenatori/gufa_base" }
```

La carrera no copia la carpeta de la materia. Tiene que pedir las correlativas que la materia tiene en `base.json` (por ejemplo, si usa Escritura, también Pensamiento crítico, directa o a través de otra materia), y puede pedir más. El formato completo está en la app: [docs/materias-comunes.md](https://github.com/msenatori/gufa/blob/main/docs/materias-comunes.md).

## Material común · Shared material

- [Lista de problemas](comun/problemas.md) · [Problem list](comun/problemas.en.md)
- [Anexo práctico para contribuir](comun/contribuir.md) · [Contribution practice](comun/contribuir.en.md)

## Cómo contribuir

Cualquiera puede sumar o mejorar una clase, un laboratorio o un desafío de estas materias por pull request. Las reglas son las mismas que en las carreras y están escritas en el repo de ciberseguridad:

- [COMO-ARMAR-UNA-CLASE.md](https://github.com/msenatori/gufa_ciberseguridad/blob/main/COMO-ARMAR-UNA-CLASE.md): la forma de una clase, qué controla el validador y qué mira una persona.
- [DESAFIOS.md](https://github.com/msenatori/gufa_ciberseguridad/blob/main/DESAFIOS.md): qué es un desafío, cómo se arma y cómo se corrige.
- [Idiomas](https://github.com/msenatori/gufa/blob/main/docs/idiomas.md): cada traducción va al lado de su original y anota de qué versión sale.
- **Evaluación de cada materia**: en `materias/<id>/evaluacion/` van un examinador para pegar en el asistente propio, la misma rúbrica como lista de casillas y un banco de verdadero o falso. El modelo es [el de Pensamiento crítico](materias/pensamiento-critico/evaluacion/README.md).

Lo que cambia acá:

- **Las rutas.** Donde las guías dicen `carrera.json`, acá es `base.json`; las carpetas `materias/<id>/clases/`, `labs/` y `desafios/` son iguales.
- **Una materia común no es de ninguna carrera.** Escribila para que sirva a cualquiera: los ejemplos y los casos pueden venir de un área, pero la materia no puede dar por hecho que quien estudia cursa una carrera en particular, ni nombrar materias que solo están en una.
- **Una materia nueva** entra acá cuando le sirve a más de una carrera: se agrega en `base.json` con sus correlativas dentro de la base y su carpeta en `materias/`. Las carreras que la quieran la suman en su `carrera.json`.
- **No cambies el `id` de una materia**: el avance de cada persona se guarda con él, y las carreras lo nombran.

Antes de abrir el pull request, corré el validador de la app, que valida esta base igual que una carrera:

```sh
git clone https://github.com/msenatori/gufa      # al lado de este repo
cd gufa && npm install
npm run validar -- ../gufa_base
npm run traducir -- ../gufa_base                 # qué falta traducir, con la huella a anotar
```

Tiene que terminar en `Contenido válido`. Por ahora el repo de la app es privado: si no tenés acceso, abrí el pull request igual y avisalo, y el validador lo corre quien mantiene la base.

Para ver la materia en el sitio con la carrera que la usa, cloná también la carrera al lado (`git clone https://github.com/msenatori/gufa_ciberseguridad`) y, desde `gufa`, `npm run dev -w site`.

## Qué corre en cada pull request

GitHub Actions, sin secretos y con permiso de solo lectura:

- **Laboratorios**: lee todos los JSON, controla el plan de `base.json` (ids, correlativas sin ciclos, una carpeta por materia de la base) y prueba cada laboratorio con su `probar.sh`, sin red y, si tiene `Dockerfile`, en Docker.
- **Desafíos**: corre los controles de cada desafío (instancias, solución de referencia y trampas), sin red y en Docker.

El validador completo de la app corre en el CI de [msenatori/gufa](https://github.com/msenatori/gufa) sobre el `main` de este repo, y el build del sitio no se arma si algo no es válido.

## Reglas

- Lo primero se hace a mano: de memoria, sin ayuda y con tus palabras. Los agentes entran después, para escalar lo que ya sabés hacer.
- Todo resultado lleva su evidencia.
- El material se arma con fuentes que existen y se citan. Lo que no tiene fuente no va.

## Licencia

El contenido es [CC BY-SA 4.0](LICENSE), igual que el de las carreras. Los recursos externos conservan su propia licencia. Al proponer contenido aceptás publicarlo con esta licencia.
