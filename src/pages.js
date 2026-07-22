const connectPage = document.querySelector('#connect-page')
const balancePage = document.querySelector('#balance-page')
const addressContainer = document.querySelector('#address')
const amountContainer = document.querySelector('#amount')

export const connectButton = document.querySelector('#connect')

export const showBalancePage = (address, amount) => {
  connectPage.hidden = true
  balancePage.hidden = false
  addressContainer.innerHTML = address
  amountContainer.innerHTML = amount.slice(0, 12)
}
