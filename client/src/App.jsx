import { useState } from 'react'
import {Route, Routes} from 'react-router'
import Login from '/pages/login_page.jsx'
import Inventory from '/pages/inventory_page.jsx'
import Account from '/pages/account_page.jsx'
//import Account-User from '/pages/inventory_page.jsx'
import '/src/assets/App.css'


function App() {

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/Inventory" element={<Inventory />} />
      <Route path="/Create-Account" element={<Account />} />
      <Route path= "*" element={<h1>404 page not found!</h1>}/>
    </Routes>
  )
}

export default App
