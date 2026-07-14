import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import AddVolun from './components/AddVolun'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <AddVolun/>
  
    </>
  )
}

export default App
