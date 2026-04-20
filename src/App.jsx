import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './index.css'
import Quiz from './componets/Quiz'
import Header from './componets/Header'
function App() {

  return (
    <>
        <Header />
        <main>
          <Quiz />
        </main>
        
    </>
  )
}

export default App
