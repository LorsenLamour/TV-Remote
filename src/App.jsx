import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './i18n.js'
import Remote from './components/remote.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
      
        <Remote/>
      </div>
    </>
  )
}

export default App
