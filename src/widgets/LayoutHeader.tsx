import { useState } from 'react'
import IconButton from '@/entities/header/IconButton'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
import { Icon, ShoppingCart, User } from 'lucide-react'
// import { Tab } from 


export default function LayoutHeader() {
//   const [itemCount, setitemCount] = useState(12)

  return (
    <>
      <header className='text-xl flex items-center justify-between gap-3 px-2 w-[1460px] my-5 rounded-full bg-white items-center h-17'>
        <img src="src/assets/3d_creativik.svg" className='ml-9' alt="Logo" />
        <nav className="w-full flex gap-6 justify-center">
            <a href="#">Главная</a>
            <a href="#">Каталог</a>
            <a href="#">Контакты</a>
            <a href="#">Поддержка</a>
        </nav>
        <div className="text-nowrap text-blue-800 text-lg items-center justify-center flex flex-col mr-12  leading-tight">
            <a href="mailto:info.ru" >info@3dkreativik.ru</a>
            <a href="tel:+1234567890">8 (495) 988-82-82</a>
        </div>
        <IconButton  icon={<ShoppingCart  className="w-8 h-8"/>} count={12} buttonClassName='bg-blue-500 px-5 pt-2 pb-1' />
        <IconButton  icon={<User className="w-21 h-11" />} buttonClassName='mt-1 bg-pink-500'/>
        {/* <button className="menu-button"><User /></button> */}
      </header>
      {/* <div> */}
        {/* <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}
    </>
  )
}

// export default App
