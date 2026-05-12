import React from 'react'
import { Bell, AlertCircle, Lightbulb, Shield, Users, Hexagon, LogOut } from 'lucide-react'

const Navbar = () => {
  let user = null
  try {
    const userStr = localStorage.getItem('user')
    if(userStr && userStr !== 'undefined') {
      user = JSON.parse(userStr)
    }
  } catch(e) {
    user = null
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    window.location.href = '/login'
  }

  return (
    <nav style={{backgroundColor:'#f0fdf4', borderBottom:'1px solid #d1fae5', width:'100%'}} className='px-8 py-4 flex items-center justify-between'>
      <div className='flex items-center gap-2'>
        <Hexagon size={28} color='#059669' fill='#059669' />
        <h1 style={{color:'#065f46'}} className='text-xl font-bold'>CivicSphere</h1>
      </div>
      <div className='flex items-center gap-8'>
        <a style={{color:'#065f46'}} className='flex items-center gap-1 text-sm font-medium hover:opacity-70 cursor-pointer'>
          <Bell size={16} /> Projects
        </a>
        <a style={{color:'#065f46'}} className='flex items-center gap-1 text-sm font-medium hover:opacity-70 cursor-pointer'>
          <AlertCircle size={16} /> Issues
        </a>
        <a style={{color:'#065f46'}} className='flex items-center gap-1 text-sm font-medium hover:opacity-70 cursor-pointer'>
          <Lightbulb size={16} /> Resources
        </a>
        <a style={{color:'#065f46'}} className='flex items-center gap-1 text-sm font-medium hover:opacity-70 cursor-pointer'>
          <Shield size={16} /> Emergencies
        </a>
      </div>
      <div className='flex items-center gap-3'>
        {user ? (
          <>
            <span style={{color:'#065f46'}} className='text-sm font-medium'>
              👋 {user.name}
            </span>
            <button
              onClick={handleLogout}
              style={{backgroundColor:'#059669'}}
              className='text-white text-sm font-semibold px-5 py-2 rounded-lg flex items-center gap-2 hover:opacity-90 transition'>
              <LogOut size={16} /> Logout
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => window.location.href = '/login'}
              style={{color:'#065f46'}}
              className='text-sm font-medium hover:opacity-70'>
              Login
            </button>
            <button
              onClick={() => window.location.href = '/register'}
              style={{backgroundColor:'#059669'}}
              className='text-white text-sm font-semibold px-5 py-2 rounded-lg flex items-center gap-1 hover:opacity-90 transition'>
              <Users size={16} /> Register
            </button>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar