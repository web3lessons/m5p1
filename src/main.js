import './main.css'

import { BrowserProvider, formatEther } from 'ethers'

import { connectButton, showBalancePage } from './pages'
import {
  SEPOLIA_CHAIN_ID,
  CONNECT_METHOD,
  SWITCH_CHAIN_METHOD,
} from './constants'

connectButton.addEventListener('click', async () => {
  connectButton.disabled = true

  try {
    if (!window.ethereum) {
      return
    }

    await window.ethereum.request({ method: CONNECT_METHOD })

    await window.ethereum.request({
      method: SWITCH_CHAIN_METHOD,
      params: [{ chainId: SEPOLIA_CHAIN_ID }],
    })

    const provider = new BrowserProvider(window.ethereum)

    const signer = await provider.getSigner()
    const address = await signer.getAddress()
    const balance = await provider.getBalance(address)

    showBalancePage(address, formatEther(balance))
  } catch (error) {
    console.log(error.code, error.message)
  } finally {
    connectButton.disabled = false
  }
})
