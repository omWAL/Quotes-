import { useState } from 'react'
import Yt from './Yt'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Yt />
    </>
  )
}

export default App
