import React from 'react'
import Navbar from '../components/Navbar'
import { useState } from 'react'

const Reportissue = () => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [location, setLocation] = useState('')
  const [category, setCategory] = useState('Road')

  const handleSubmit = async () => {
    if (title === '') { alert('Please enter title'); return }
    if (description === '') { alert('Please enter description'); return }
    if (location === '') { alert('Please enter location'); return }

    try {
      const token = localStorage.getItem('token')

      const response = await fetch('http://localhost:5000/api/issues', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ title, description, location, category })
      })

      const data = await response.json()

      if (response.ok) {
        alert('Issue reported successfully!')
        window.location.href = '/'
      } else {
        alert(data.message)
      }
    } catch (err) {
      alert('Server error! Make sure backend is running.')
    }
  }

  return (
    <div style={{backgroundColor:'#f0fdf4', minHeight:'100vh'}}>
      <Navbar />
      <div style={{maxWidth:'672px', margin:'0 auto', padding:'40px 24px'}}>
        <div style={{backgroundColor:'white', borderRadius:'16px', boxShadow:'0 4px 20px rgba(0,0,0,0.08)', padding:'40px'}}>
          <h2 style={{color:'#065f46', fontSize:'24px', fontWeight:'800', marginBottom:'24px'}}>Report an Issue</h2>

          <label style={{color:'#065f46', fontSize:'14px', fontWeight:'600'}}>Title</label>
          <input
            style={{width:'100%', border:'1px solid #d1fae5', borderRadius:'8px', padding:'10px 14px', marginBottom:'16px', marginTop:'4px', outline:'none', boxSizing:'border-box'}}
            type='text'
            placeholder='Issue title'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <label style={{color:'#065f46', fontSize:'14px', fontWeight:'600'}}>Description</label>
          <textarea
            style={{width:'100%', border:'1px solid #d1fae5', borderRadius:'8px', padding:'10px 14px', marginBottom:'16px', marginTop:'4px', outline:'none', boxSizing:'border-box', resize:'vertical'}}
            placeholder='Describe the issue in detail'
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <label style={{color:'#065f46', fontSize:'14px', fontWeight:'600'}}>Location</label>
          <input
            style={{width:'100%', border:'1px solid #d1fae5', borderRadius:'8px', padding:'10px 14px', marginBottom:'16px', marginTop:'4px', outline:'none', boxSizing:'border-box'}}
            type='text'
            placeholder='Enter location'
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <label style={{color:'#065f46', fontSize:'14px', fontWeight:'600'}}>Category</label>
          <select
            style={{width:'100%', border:'1px solid #d1fae5', borderRadius:'8px', padding:'10px 14px', marginBottom:'24px', marginTop:'4px', outline:'none', boxSizing:'border-box'}}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Road</option>
            <option>Electricity</option>
            <option>Sanitation</option>
            <option>Water</option>
            <option>Other</option>
          </select>

          <button
            onClick={handleSubmit}
            style={{width:'100%', backgroundColor:'#059669', color:'white', padding:'12px', borderRadius:'8px', fontWeight:'700', fontSize:'16px', border:'none', cursor:'pointer'}}
          >
            Submit Issue
          </button>
        </div>
      </div>
    </div>
  )
}

export default Reportissue