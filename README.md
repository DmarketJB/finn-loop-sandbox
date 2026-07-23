# audasin-loop-sandbox

Repositorio de pruebas para estrenar el **AudASIN Loop**, nuestra adaptación de
[Finn-loop](https://github.com/finna/Finn-loop): el ciclo
`idea → /audasin-spec → agent-ready → /audasin-build → PR → /audasin-review → merge humano`.

Es deliberadamente desechable. Aquí se rompe cosas para aprender cómo se comporta
el loop antes de apuntarlo a un proyecto real.

## Por qué este repo es público

En el plan Free de GitHub, la protección de rama —y por tanto los *required status
checks*— solo está disponible en repositorios públicos. `audasin-review` no aplica
`loop-approved` si el repo no tiene checks obligatorios: escala el PR a
`needs-human-review`. Para ver el ciclo completo automático hace falta CI obligatorio,
y para eso el repo tiene que ser público.

No subir aquí nada privado: ni datos de clientes, ni CSVs de Amazon, ni credenciales.

## Qué contiene

- `src/asin.js` — utilidades de validación de ASIN. Código mínimo que existe para
  darle al builder algo real que modificar.
- `test/asin.test.js` — tests con el runner nativo de Node, sin dependencias.
- `.github/workflows/ci.yml` — el check obligatorio que `audasin-review` consulta.
- `.claude/skills/audasin-{spec,build,review}/` — las tres skills del loop.

## Uso

```bash
npm test
```

## Estado de la instalación

Lado GitHub — completo y verificado:

- [x] Skills instaladas en `.claude/skills/` como `audasin-{spec,build,review}`
- [x] CI con check obligatorio (`test`)
- [x] Protección de rama activa en `main`
- [x] Etiquetas de GitHub: `loop-approved`, `loop-changes-requested`, `needs-human-review`
- [x] Ciclo `rama → PR → check obligatorio → merge` validado end to end (PR #2)

Lado Linear — completo y verificado:

- [x] Conector de Linear autorizado
- [x] Placeholder `TEAM` sustituido por el team key `YAS` (5 ocurrencias en las
      tres skills; comprobar con `grep -rn YAS .claude/skills/`)
- [x] Team `YAS` confirmado en Linear vía el conector
- [x] Etiquetas `agent-ready` y `blocked` creadas en ese team

El sandbox usa el team que ya existía en el workspace (`YAS`, "Yasmani Jimenez
Barrera") en lugar de uno propio: es un repo desechable y no justifica crear
estructura nueva en Linear.

## Cómo leer un pase en vacío

`audasin-build` trata una consulta sin resultados como cola vacía —*"If the
queue is empty, say so and end the pass"*—, así que **"no hay trabajo pendiente"
y "el filtro no encuentra nada" se ven exactamente igual**. Un pase que no hace
nada no prueba que el loop funcione.

Si esperabas trabajo y el pase salió en vacío, comprobar en este orden:

1. Que la issue esté en el team `YAS`.
2. Que lleve la etiqueta `agent-ready` **exacta** — minúscula y con guion. El
   filtro compara strings, así que `Agent Ready` o `agent_ready` no valen.
3. Que no esté asignada a nadie y no lleve `blocked`.

## Qué falta para cerrar el ciclo entero

Nada de configuración. Para ver el loop completo hace falta una issue real:
redactarla con `/audasin-spec`, aplicarle `agent-ready` a mano en Linear —esa
etiqueta es la aprobación humana, ninguna skill la pone— y lanzar
`/audasin-build`.
