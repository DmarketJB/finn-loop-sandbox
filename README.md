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

Lado Linear — en curso:

- [x] Conector de Linear autorizado
- [x] Placeholder `TEAM` sustituido por el team key `AUD` (5 ocurrencias en las
      tres skills; comprobar con `grep -rn AUD .claude/skills/`)
- [ ] Team `AUD` creado en Linear y key confirmado
- [ ] Etiquetas de Linear: `agent-ready`, `blocked`

Las dos primeras están hechas pero **no verificadas contra Linear**: el key `AUD`
se fijó en las skills antes de crear el team.

Esa distinción importa porque el fallo es silencioso. Si el team `AUD` no existe,
`audasin-build` no da error: su paso 2 trata una consulta sin resultados como
cola vacía ("If the queue is empty, say so and end the pass"), que es
indistinguible de "no hay trabajo pendiente". El loop parecería sano mientras no
hace nada. Conviene confirmar el key en Linear antes de fiarse de un pase en
vacío.

Mientras las dos casillas pendientes sigan sin marcar, `/audasin-spec` y
`/audasin-build` no pueden funcionar: ambos leen y escriben en Linear.

`/audasin-review` sí arranca sin Linear, pero no sirve de mucho todavía: al no
poder resolver el `Closes AUD-NNN` del cuerpo del PR, registra "no linked issue"
como must-fix y escala el PR a `needs-human-review`. Es el comportamiento
correcto —el reviewer no aprueba lo que no puede contrastar contra un contrato—
pero significa que hasta tener Linear no hay ningún tramo del ciclo que se cierre
solo.
