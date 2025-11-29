import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import Questions from './components/Questions'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col'; 
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='d-flex flex-column justify-content-center align-items-center'>
        <h2 className='heading'>Personality Assessment </h2>
        <Questions />
       
      </div>

    </>
  )
}

export default App
