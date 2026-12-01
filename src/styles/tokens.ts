// Design tokens migrated from the legacy src/styles/variables.sass.
//
// These are plain constants rather than MUI theme values because
// components read them directly in `sx`, including in unit tests that
// render components without a `<ThemeProvider>` — putting them on a
// custom theme augmentation would make them `undefined` in that context.

export const colors: {
  itemBackground: string
  heart: string
  error: string
  success: string
  cardBackground: string
  cardBackgroundNested: string
  cardOutline: string
  dialogOutline: string
  neutralOutline: string
  disabledOutline: string
  cow: Record<string, string>
} = {
  itemBackground: '#f7b459',
  heart: '#ff4040',
  error: '#ce0000',
  success: '#2e7d32',
  cardBackground: '#ffe3a1',
  cardOutline: '#8a5c00',
  dialogOutline: '#1f4f78',
  neutralOutline: '#2b2118',
  disabledOutline: 'rgba(0, 0, 0, 0.26)',
  // Matches the legacy Sass `color.adjust($card-background, $lightness: -10%)`
  // for cards nested inside other cards. MUI's `darken()` helper uses a
  // different (multiplicative) algorithm and produces a visibly duller color.
  cardBackgroundNested: '#ffd46e',
  cow: {
    blue: '#8ff0f9',
    brown: '#b45f28',
    green: '#65f295',
    orange: '#ff7031',
    purple: '#d884f2',
    white: '#ffffff',
    yellow: '#fff931',
  },
}

// NOTE: These intentionally do not match the app's actual MUI theme
// `breakpoints.values` (MUI v5 defaults: 600/900/1200/1536). They mirror
// the MUI v4 breakpoints the legacy Sass was authored against, preserved
// here verbatim so migrating away from Sass doesn't shift any layout.
export const breakpoints = {
  smallPhone: 320,
  mediumPhone: 400,
  largePhone: 450,
  sm: 600,
  md: 960,
  lg: 1280,
  xl: 1920,
} as const

// Pixel fonts. `display` is used for headings, buttons and other UI labels;
// `body` is used for running text.
export const fonts = {
  display: '"Farmhand Display", sans-serif',
  body: '"Farmhand Body", sans-serif',
} as const

export const layout = {
  cardMaxWidth: 550,
  sidebarWidth: '22em',
  narrowSidebarWidth: 320,
  fieldSpaceForRightSideControls: '4.5em',
} as const
