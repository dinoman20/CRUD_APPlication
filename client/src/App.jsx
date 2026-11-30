import { useState } from 'react'
import {Route, Router, Routes} from 'react-router'
import Login from '/pages/login_page.jsx'
import Home from '/pages/inventory_home.jsx'
import Inventory from '/pages/inventory_page.jsx'
import Inventory_Access from '/pages/inventory_page_protect.jsx'
import Account from '/pages/account_page.jsx'
import Inventory_Access_in from '/pages/inventory_page_protect_in.jsx'
import Detail from '/pages/detail_page.jsx'
//import Account-User from '/pages/inventory_page.jsx'
import PrivateRoutes from '/pages/protected.jsx'
import '/src/assets/App.css'

Detail
function App() {

  return (
      <Routes>
        <Route element={<PrivateRoutes/>}>
          <Route path="/Inventory/Access/:id" element={<Inventory_Access />} />
          <Route path="/Inventory/Access/input/:id" element={<Inventory_Access_in />} />
        </Route>
        <Route path="/" element={<Home />} />
        <Route path = "/detail/:id/:item" element={<Detail/>}/>
        <Route path="/Login" element={<Login />} />
        <Route path="/Inventory/:id" element={<Inventory />} />
        <Route path="/Create-Account" element={<Account />} />
        <Route path= "*" element={<h1>404 page not found!</h1>}/>
      </Routes>

  )
}

export default App
