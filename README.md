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

- [x] Skills copiadas a `.claude/skills/`
- [x] CI con check obligatorio (`test`)
- [x] Etiquetas de GitHub: `loop-approved`, `loop-changes-requested`, `needs-human-review`
- [ ] Conector de Linear autorizado
- [ ] Placeholder `TEAM` sustituido por el team key real de Linear
- [ ] Etiquetas de Linear: `agent-ready`, `blocked`

Mientras las tres últimas casillas sigan sin marcar, `/audasin-spec` y `/audasin-build`
no pueden funcionar: ambos leen y escriben en Linear.
