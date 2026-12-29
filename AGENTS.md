# Agent Notes

## TypeScript

- Prefer implicit typing: let the compiler infer. When a declaration's
  inferred type is too narrow or too wide, constrain it at the source of
  the value (e.g. a constructor's type argument —
  `new Set<fieldMode>(...)`) rather than annotating the declaration.
- Model fixed sets of string constants as string `enum`s in `src/enums.ts`,
  and use the members (`notificationSeverity.WARNING`) rather than raw
  strings. Express a subset with `Exclude`, not a second enum. Don't change
  an existing member's string value: they are stored in players' save data.
