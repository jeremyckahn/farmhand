import { act, fireEvent, waitFor } from '@testing-library/react'
import localforage from 'localforage'

import {
  BREAKPOINTS,
  INVALID_STATE_BACKUP_KEY_PREFIX,
} from '../../constants.js'
import { INVALID_SAVED_STATE } from '../../strings.js'
import { farmhandStub } from '../../test-utils/stubs/farmhandStub.js'
import { waitForBoot } from '../../test-utils/ui.js'

const setWindowWidth = (width: number) => {
  Object.defineProperty(window, 'innerWidth', {
    writable: true,
    configurable: true,
    value: width,
  })
}

const setWindowHeight = (height: number) => {
  Object.defineProperty(window, 'innerHeight', {
    writable: true,
    configurable: true,
    value: height,
  })
}

const getIsMenuOpen = () =>
  (window as unknown as { farmhand: { state: farmhand.state } }).farmhand.state
    .isMenuOpen

// Wrapped in act(): this is a direct, synchronous mutation of the Farmhand
// class instance's own state outside of any RTL event simulation, so unlike
// fireEvent/userEvent it isn't automatically act()-wrapped - without this,
// the resulting re-render can still be in flight when a caller reads
// getIsMenuOpen() right after, observing the pre-update value.
const setIsMenuOpen = (isMenuOpen: boolean) =>
  act(() => {
    ;(
      window as unknown as {
        farmhand: { setState: (state: Partial<farmhand.state>) => void }
      }
    ).farmhand.setState({ isMenuOpen })
  })

// Simulates a sidebar input having focus, e.g. mid-typing, without depending
// on any particular Farmhand-rendered input existing in the current view.
// Note: the resize guard under test is purely width-based and never checks
// focus - this just documents the real-world trigger (a focused input is
// what causes a mobile on-screen keyboard to open/close and fire a
// height-only resize).
const focusAnInput = () => {
  const input = document.createElement('input')

  document.body.appendChild(input)
  input.focus()
  return input
}

describe('sidebar resize handling', () => {
  test('a height-only resize while a field is focused (e.g. a mobile on-screen keyboard) does not touch the sidebar', async () => {
    // A width below the breakpoint means the sidebar would naturally be
    // closed. It's forced open below to simulate a player having manually
    // opened it - that's what makes this test able to detect a regression:
    // without the width-change guard, the resize handler recomputes
    // isMenuOpen from the viewport and would clobber this manually-opened
    // state even though the width hasn't changed.
    setWindowWidth(BREAKPOINTS.MD - 100)
    setWindowHeight(800)

    await farmhandStub()
    await waitForBoot()

    setIsMenuOpen(true)
    focusAnInput()
    expect(getIsMenuOpen()).toBe(true)

    // Height shrinks, as when a mobile on-screen keyboard opens, while
    // width stays the same.
    setWindowHeight(500)
    fireEvent(window, new Event('resize'))

    expect(getIsMenuOpen()).toBe(true)
  })

  test('a resize that crosses the width breakpoint still updates the sidebar, even while a field is focused', async () => {
    setWindowWidth(BREAKPOINTS.MD + 100)

    await farmhandStub()
    await waitForBoot()

    focusAnInput()
    expect(getIsMenuOpen()).toBe(true)

    setWindowWidth(BREAKPOINTS.MD - 100)
    fireEvent(window, new Event('resize'))

    await waitFor(() => {
      expect(getIsMenuOpen()).toBe(false)
    })
  })
})

describe('boot from persisted state', () => {
  test('a persisted save that fails state validation surfaces an error notification and boots a fresh game', async () => {
    // dayCount and money have no repair in the transform, so a save
    // carrying string values in those number slots fails the validation
    // guard (mirrors the corruption case in
    // transformStateDataForImport.test.ts).
    const invalidSave = { dayCount: 'a hundred', money: 'a lot' }

    await localforage.setItem('state', invalidSave)

    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})

    await farmhandStub({ localforage })

    // The app must not blank-screen: a fresh game boots.
    await waitForBoot()

    const state = (window as unknown as { farmhand: { state: farmhand.state } })
      .farmhand.state

    expect(state.hasBooted).toBe(true)
    // The failure must be loud and named in the app, not console-only:
    // the error notification survives the fresh-state reset and the
    // invalid members are logged.
    expect(state.latestNotification).toMatchObject({
      message: INVALID_SAVED_STATE,
      severity: 'error',
    })
    expect(state.todaysNotifications).toContainEqual(
      expect.objectContaining({
        message: INVALID_SAVED_STATE,
        severity: 'error',
      })
    )
    expect(consoleError).toHaveBeenCalled()
    // The corrupted members are gone: the booted state is a fresh game.
    expect(typeof state.dayCount).toBe('number')
    expect(typeof state.money).toBe('number')

    // The rejected save survives under its own key: the fresh game takes
    // over the 'state' key, so it must not be the only copy.
    const backupKeys = (await localforage.keys()).filter(key =>
      key.startsWith(INVALID_STATE_BACKUP_KEY_PREFIX)
    )

    expect(backupKeys).toHaveLength(1)
    expect(await localforage.getItem(backupKeys[0])).toEqual(invalidSave)

    consoleError.mockRestore()
  })

  test('a persisted save that passes state validation restores without any error notification', async () => {
    // dayCount 1 (a save made after day one) so the booted game renders
    // the same 'Day 1' marker waitForBoot() looks for.
    await localforage.setItem('state', { farmName: 'Test Farm', dayCount: 1 })

    await farmhandStub({ localforage })

    await waitForBoot()

    const state = (window as unknown as { farmhand: { state: farmhand.state } })
      .farmhand.state

    expect(state.hasBooted).toBe(true)
    expect(state.farmName).toBe('Test Farm')
    expect(state.latestNotification).toBeNull()
  })
})
