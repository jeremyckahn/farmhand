import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SnackbarProvider } from 'notistack'

import { notificationSeverity } from '../../enums.js'

import {
  NOTIFICATION_DURATION,
  NOTIFICATION_DURATION_DEFAULT,
  NOTIFICATION_DURATION_TEST,
} from '../../constants.js'

import {
  NotificationAlert,
  NotificationSystem,
  getNotificationKey,
} from './NotificationSystem.js'

const defaultProps = {
  enqueueSnackbar: vitest.fn(),
  latestNotification: null,
  notificationDuration: NOTIFICATION_DURATION_DEFAULT,
}

const renderWithSnackbar = (component: React.ReactElement) => {
  return render(<SnackbarProvider>{component}</SnackbarProvider>)
}

test('renders', () => {
  renderWithSnackbar(<NotificationSystem {...defaultProps} />)
  // NotificationSystem renders null, so we just verify it doesn't crash
})

test('calls enqueueSnackbar with a content-derived key when latestNotification is provided', () => {
  // Regression test: notistack's closeSnackbar(key) invokes the matching
  // snack's own `onClose` before removing it from state. An onClose
  // handler here that calls closeSnackbar with its own key recurses
  // infinitely the moment the snack naturally auto-hides (stack overflow
  // after the first "Progress saved!" toast expires). No onClose handler
  // should be passed at all - notistack manages the snack's lifecycle
  // (auto-hide, then removal) on its own once autoHideDuration/key are set.
  // The exact-match assertion below guards against onClose (or any other
  // unexpected option) being reintroduced.
  const enqueueSnackbar = vitest.fn()
  const latestNotification: farmhand.notification = {
    message: 'Test notification',
    severity: notificationSeverity.INFO,
  }

  renderWithSnackbar(
    <NotificationSystem
      {...defaultProps}
      enqueueSnackbar={enqueueSnackbar}
      latestNotification={latestNotification}
    />
  )

  expect(enqueueSnackbar).toHaveBeenCalledWith(latestNotification, {
    key: 'info:Test notification',
    autoHideDuration: NOTIFICATION_DURATION_TEST,
    preventDuplicate: true,
  })
})

test('does not call enqueueSnackbar when latestNotification is null', () => {
  const enqueueSnackbar = vitest.fn()

  renderWithSnackbar(
    <NotificationSystem
      {...defaultProps}
      enqueueSnackbar={enqueueSnackbar}
      latestNotification={null}
    />
  )

  expect(enqueueSnackbar).not.toHaveBeenCalled()
})

test('re-enqueues notification when latestNotification changes to a different message', () => {
  const enqueueSnackbar = vitest.fn()
  const initialNotification: farmhand.notification = {
    message: 'First notification',
    severity: notificationSeverity.INFO,
  }
  const newNotification: farmhand.notification = {
    message: 'Second notification',
    severity: notificationSeverity.SUCCESS,
  }

  const { rerender } = renderWithSnackbar(
    <NotificationSystem
      {...defaultProps}
      enqueueSnackbar={enqueueSnackbar}
      latestNotification={initialNotification}
    />
  )

  expect(enqueueSnackbar).toHaveBeenCalledTimes(1)
  expect(enqueueSnackbar).toHaveBeenCalledWith(initialNotification, {
    key: getNotificationKey(initialNotification),
    autoHideDuration: NOTIFICATION_DURATION,
    preventDuplicate: true,
  })

  // Change the notification
  rerender(
    <SnackbarProvider>
      <NotificationSystem
        {...defaultProps}
        enqueueSnackbar={enqueueSnackbar}
        latestNotification={newNotification}
      />
    </SnackbarProvider>
  )

  expect(enqueueSnackbar).toHaveBeenCalledTimes(2)
  expect(enqueueSnackbar).toHaveBeenLastCalledWith(newNotification, {
    key: getNotificationKey(newNotification),
    autoHideDuration: NOTIFICATION_DURATION,
    preventDuplicate: true,
  })
})

test('uses the same key for repeated notifications with identical message and severity, letting notistack dedupe them', () => {
  const enqueueSnackbar = vitest.fn()
  const firstNotification: farmhand.notification = {
    message: 'Progress saved!',
    severity: notificationSeverity.INFO,
  }
  const secondNotification: farmhand.notification = {
    message: 'Progress saved!',
    severity: notificationSeverity.INFO,
  }

  const { rerender } = renderWithSnackbar(
    <NotificationSystem
      {...defaultProps}
      enqueueSnackbar={enqueueSnackbar}
      latestNotification={firstNotification}
    />
  )

  rerender(
    <SnackbarProvider>
      <NotificationSystem
        {...defaultProps}
        enqueueSnackbar={enqueueSnackbar}
        latestNotification={secondNotification}
      />
    </SnackbarProvider>
  )

  expect(enqueueSnackbar).toHaveBeenCalledTimes(2)

  // Identical key is what allows notistack's own preventDuplicate to skip
  // showing a second toast while the first is still visible or queued.
  expect(enqueueSnackbar.mock.calls[0][1].key).toBe(
    enqueueSnackbar.mock.calls[1][1].key
  )
})

describe('NotificationAlert', () => {
  test('renders the message without an action button by default', () => {
    render(
      <NotificationAlert
        notification={{ message: 'Hello', severity: notificationSeverity.INFO }}
      />
    )

    expect(screen.getByText('Hello')).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  test('renders onClick as a labeled button rather than a clickable alert', async () => {
    const onClick = vitest.fn()

    render(
      <NotificationAlert
        notification={{
          actionLabel: 'Reload',
          message: 'Update available',
          onClick,
          severity: notificationSeverity.SUCCESS,
        }}
      />
    )

    await userEvent.click(screen.getByText('Update available'))
    expect(onClick).not.toHaveBeenCalled()

    await userEvent.click(screen.getByRole('button', { name: 'Reload' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
