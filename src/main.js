import { BrowserProvider, formatEther } from 'ethers'

import {
  CONNECT_METHOD,
  SWITCH_CHAIN_METHOD,
  SEPOLIA_CHAIN_ID,
} from './constants'
import { connectButton, showBalancePage } from './pages'

connectButton.addEventListener('click', async () => {
  connectButton.disabled = true

  try {
    if (!ethereum) {
      return
    }

    await ethereum.request({ method: CONNECT_METHOD })

    await ethereum.request({
      method: SWITCH_CHAIN_METHOD,
      params: [{ chainId: SEPOLIA_CHAIN_ID }],
    })

    const provider = new BrowserProvider(ethereum)

    const { address } = await provider.getSigner()
    const balance = await provider.getBalance(address)

    showBalancePage(address, formatEther(balance))
  } catch (error) {
    console.log(error.code, error.message)
  } finally {
    connectButton.disabled = false
  }
})
