# Agent Notes

## TypeScript

- Prefer implicit typing: let the compiler infer. When a declaration's
  inferred type is too narrow or too wide, constrain it at the source of
  the value (e.g. a constructor's type argument —
  `new Set<fieldMode>(...)`) rather than annotating the declaration.
