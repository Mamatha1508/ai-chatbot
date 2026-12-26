import { useState } from 'react'

import './App.css'
import Sidebar from './components/Sidebar'
import ChatArea from './components/ChatArea'

function App() {
  

  return (
  

    <div className='app-layout'>
      <Sidebar/>
      <ChatArea/>
    </div>
      
  )
}

export default App
