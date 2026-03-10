import React from 'react'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Navbar from './compponents/Navbar'
import { Outlet } from 'react-router-dom'
const App = () => {
  return (
	<>
		<Navbar></Navbar>
		<Outlet></Outlet>
	</>
  )
}

export default App