import './main.css'

import { connectButton, showBalancePage } from './pages'

connectButton.addEventListener('click', () => {
  showBalancePage(
    '0x54ec616ed78E579289C7671cE1e5ec2a398d01D2',
    '1.880540001'
  )
})
