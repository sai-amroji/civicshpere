import React from 'react'
import { useState } from 'react'
import { Hexagon } from 'lucide-react'

const Register = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleRegister = async () => {
  if (name === '') {
    alert('Please enter name')
    return
  }
  if (email === '') {
    alert('Please enter email')
    return
  }
  if (password.length < 6) {
    alert('Password must be at least 6 characters')
    return
  }

  try {
    const response = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    })

    const data = await response.json()

    if (response.ok) {
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      alert('Registered successfully!')
      window.location.replace('/')
    } else {
      alert(data.message)
    }
  } catch (err) {
    alert('Server error! Make sure backend is running.')
  }
}

  return (
    <div style={{backgroundColor:'#f0fdf4', minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center'}}>
      <div style={{backgroundColor:'white', borderRadius:'16px', boxShadow:'0 4px 20px rgba(0,0,0,0.08)', padding:'40px', width:'100%', maxWidth:'440px'}}>
        <div style={{display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', marginBottom:'8px'}}>
          <Hexagon size={28} color='#059669' fill='#059669' />
          <h1 style={{color:'#065f46', fontSize:'24px', fontWeight:'800'}}>CivicSphere</h1>
        </div>
        <p style={{textAlign:'center', color:'#6b7280', marginBottom:'28px'}}>Create your account</p>

        <label style={{color:'#065f46', fontSize:'14px', fontWeight:'600'}}>Name</label>
        <input
          style={{width:'100%', border:'1px solid #d1fae5', borderRadius:'8px', padding:'10px 14px', marginBottom:'16px', marginTop:'4px', outline:'none', boxSizing:'border-box'}}
          type='text'
          placeholder='Enter your name'
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label style={{color:'#065f46', fontSize:'14px', fontWeight:'600'}}>Email</label>
        <input
          style={{width:'100%', border:'1px solid #d1fae5', borderRadius:'8px', padding:'10px 14px', marginBottom:'16px', marginTop:'4px', outline:'none', boxSizing:'border-box'}}
          type='email'
          placeholder='Enter your email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label style={{color:'#065f46', fontSize:'14px', fontWeight:'600'}}>Password</label>
        <input
          style={{width:'100%', border:'1px solid #d1fae5', borderRadius:'8px', padding:'10px 14px', marginBottom:'24px', marginTop:'4px', outline:'none', boxSizing:'border-box'}}
          type='password'
          placeholder='Enter your password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleRegister}
          style={{width:'100%', backgroundColor:'#059669', color:'white', padding:'12px', borderRadius:'8px', fontWeight:'700', fontSize:'16px', border:'none', cursor:'pointer'}}
        >
          Register
        </button>

        <p style={{textAlign:'center', color:'#6b7280', marginTop:'16px'}}>
          Already have an account?{' '}
          <a href='/login' style={{color:'#059669', fontWeight:'600'}}>Login</a>
        </p>
      </div>
    </div>
  )
}

export default Register