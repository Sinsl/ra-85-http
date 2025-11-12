import { useState } from 'react'
import './App.css'
import { UsersClass } from './components/UsersClass'
import { UsersFunc } from './components/UsersFunc'
import { UserBox } from './components/UserBox'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='btn-box'>
          <div className='btn' onClick={() => setCount(1)}>Классовый компонент</div>
          <div className='btn' onClick={() => setCount(2)}>Функциональный компонент</div>
          <div className='btn' onClick={() => setCount(3)}>Слайдер пользователей</div>
      </div>
      <div className='main'>
        {count === 1 && <UsersClass />}
        {count === 2 && <UsersFunc />}
        {count === 3 && <UserBox />}
      </div>
      
    </>
  )
}

export default App
