import { notificationSeverity } from '../../enums.js'
import { moneyTotal } from '../../utils/moneyTotal.js'
import { LOAN_INCREASED, LOAN_PAYOFF } from '../../templates.js'

import { showNotification } from './showNotification.js'

/**
 * @param adjustmentAmount This should be a negative number if the
loan is being paid down, positive if a loan is being taken out.
 */
export const adjustLoan = (
  state: farmhand.state,
  adjustmentAmount: number
): farmhand.state => {
  const loanBalance = moneyTotal(state.loanBalance, adjustmentAmount)
  const newMoney = moneyTotal(state.money, adjustmentAmount)

  const isLoanPayoff = loanBalance === 0 && adjustmentAmount < 0

  if (isLoanPayoff) {
    state = showNotification(state, LOAN_PAYOFF(), notificationSeverity.SUCCESS)
  } else {
    const isNewLoan = adjustmentAmount > 0

    if (isNewLoan) {
      state = {
        ...showNotification(
          state,
          LOAN_INCREASED('', loanBalance),
          notificationSeverity.INFO
        ),
        loansTakenOut: state.loansTakenOut + 1,
      }
    }
  }

  return {
    ...state,
    loanBalance,
    money: newMoney,
  }
}
