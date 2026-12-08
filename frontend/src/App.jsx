import React from 'react'
import { Route, Routes } from 'react-router-dom'
import UserLayout from './components/Layout/UserLayout'
import Home from './components/page/Home'
import {Toaster} from "sonner"
import Login from './components/page/Login'

const App = () => {
  return (
    <div>
      <Toaster position='top-right'/>
      <Routes>
        <Route path='/' element={<UserLayout />}>
          {/* User Layout */}
          <Route index element={<Home />} />
          <Route path='login' element={<Login />}/>
          </Route>

          <Route>
            {/* Admin layout */}
          </Route>
      </Routes>
      
    </div>
  )
}

export default App
