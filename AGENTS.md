# Agent Notes

## TypeScript

- Prefer implicit typing: let the compiler infer. When a declaration's
  inferred type is too narrow or too wide, constrain it at the source of
  the value (e.g. a constructor's type argument —
  `new Set<fieldMode>(...)`) rather than annotating the declaration.
- Model fixed sets of constants as `enum`s in `src/enums.ts`, and use the
  members (`notificationSeverity.WARNING`) rather than raw values. Express a
  subset with `Exclude`, not a second enum.
- Give enum members explicit string values if they can reach save data,
  online peers, the URL or the DOM, and don't change existing ones. Omit the
  values only for enums that are purely compared or used as lookup keys in
  memory (e.g. `season`).
