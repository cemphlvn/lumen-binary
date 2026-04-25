# Contributing

Thanks for considering a contribution. Lumen is small on purpose; please match that style.

## Setup

```bash
npm install
npm run check
npm test
```

## Adding a plugin

1. Create `src/plugins/<your-plugin>.ts`.
2. Export an object satisfying the `LumenPlugin` interface from `src/protocol/plugin.ts`.
3. Declare a `manifest` with `name`, `version`, `pluginType`, `accepts`, `produces`.
4. Implement `canAccept(input, world): boolean` — be conservative; only return true when you can actually handle the entity.
5. Implement `transform(input, context): Promise<LumenEntity>` — return a new entity via `createEntity({ ..., parent: input, createdBy: this.manifest.name })`.
6. Register your plugin in `src/compiler/registry.ts` in pipeline order.
7. Add a test in `tests/`.

## Style

- Strict TypeScript; no `any`.
- No silent fallbacks. Surface errors as `EvalResult.error` or thrown messages with location info.
- Default to no comments. Comments are for non-obvious *why*, not for *what*.
- One file per plugin.

## Tests

- Unit tests for any new core function.
- An end-to-end test for any new pipeline stage.
- `npm test` must pass before opening a PR.

## Commit messages

Conventional Commits style:

```
feat(plugin): add evolutionary EML search
fix(eval): propagate child instability
docs(language): clarify policy block
```

## License

By contributing you agree that your contributions are licensed under MIT.
