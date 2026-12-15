// Controles del plan de la base que no necesitan la app: base.json se lee y tiene lo que pide, los ids no se repiten,
// las correlativas apuntan a materias de la base y no forman ciclos, y cada carpeta de materias/ es una materia de la
// base con su materia.json del mismo id. El validador completo (esquemas, clases, laboratorios, desafíos, traducciones)
// es el de la app, msenatori/gufa: su CI valida el main de este repo, y se corre a mano con npm run validar -- ../gufa_base.
// Uso: node .github/validar-base.mjs
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const errores = [];
const leer = (ruta) => {
  try {
    return JSON.parse(readFileSync(ruta, "utf8"));
  } catch (e) {
    errores.push(`${ruta}: no se puede leer como JSON (${e.message})`);
    return null;
  }
};

const base = leer("base.json");
if (base) {
  for (const campo of ["id", "titulo", "version", "repo", "materias"]) if (base[campo] === undefined) errores.push(`base.json: falta ${campo}`);
  const materias = Array.isArray(base.materias) ? base.materias : [];
  const ids = new Map(materias.map((m) => [m.id, m]));
  if (ids.size !== materias.length) errores.push("base.json: hay ids de materia repetidos");
  for (const m of materias) {
    if (!/^[a-z0-9-]+$/.test(m.id ?? "")) errores.push(`base.json: el id ${JSON.stringify(m.id)} tiene que ir en minúsculas, sin acentos ni espacios`);
    if ("paso" in m) errores.push(`base.json: ${m.id} tiene paso, y el paso lo pone cada carrera`);
    for (const r of m.requiere ?? []) if (!ids.has(r)) errores.push(`base.json: ${m.id} requiere ${r}, que no está en la base`);
    if (m.junto_con && !ids.has(m.junto_con)) errores.push(`base.json: ${m.id} se cursa junto con ${m.junto_con}, que no está en la base`);
  }
  const estado = new Map();
  const visitar = (id, camino) => {
    if (estado.get(id) === "listo") return;
    if (estado.get(id) === "visitando") return errores.push(`base.json: ciclo de correlativas ${[...camino, id].join(" → ")}`);
    estado.set(id, "visitando");
    for (const r of ids.get(id)?.requiere ?? []) visitar(r, [...camino, id]);
    estado.set(id, "listo");
  };
  for (const id of ids.keys()) visitar(id, []);
  for (const d of existsSync("materias") ? readdirSync("materias") : []) {
    if (!statSync(join("materias", d)).isDirectory()) continue;
    if (!ids.has(d)) errores.push(`existe materias/${d} pero base.json no tiene ninguna materia con ese id`);
    const materia = existsSync(join("materias", d, "materia.json")) ? leer(join("materias", d, "materia.json")) : (errores.push(`materias/${d}: falta materia.json`), null);
    if (materia && materia.id !== d) errores.push(`materias/${d}/materia.json: el id es ${materia.id} y su carpeta se llama ${d}`);
  }
}

for (const e of errores) console.error(`error: ${e}`);
if (errores.length) process.exit(1);
console.log(`Plan de la base válido: ${base.materias.length} materias.`);
