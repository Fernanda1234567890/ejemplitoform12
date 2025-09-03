import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Form1 from './componentes/form1/Form1'
import Form2 from './componentes/form2/Form2'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ width: '100vw', height: '100vh', backgroundColor: '#cacaca', display: 'flex' }}>
      <div style={{ width: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Form1 />
      </div>
      <div style={{ width: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Form2 />
      </div>
    </div>
  )
}

export default App
