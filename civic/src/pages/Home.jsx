import React, { useState, useEffect } from 'react'
import { MapPin, ThumbsUp, AlertCircle, CheckCircle, Clock, Plus, Bell, Users, Lightbulb, Shield, Hexagon } from 'lucide-react'
import cityImage from '../assets/cityimage.svg'

const statusConfig = {
  'Pending': { color: 'bg-red-100 text-red-600', icon: <AlertCircle size={14} /> },
  'Resolved': { color: 'bg-green-100 text-green-600', icon: <CheckCircle size={14} /> },
  'In Progress': { color: 'bg-yellow-100 text-yellow-600', icon: <Clock size={14} /> },
}

const Home = () => {
    console.log('user in storage:', localStorage.getItem('user'))
  console.log('token in storage:', localStorage.getItem('token'))
  const [issues, setIssues] = useState([])
  const [filter, setFilter] = useState('All')
  const categories = ['All', 'Road', 'Electricity', 'Sanitation', 'Water']

  useEffect(() => {
    fetchIssues()
  }, [])

  const fetchIssues = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/issues')
      const data = await response.json()
      setIssues(data)
    } catch (err) {
      console.log('Error fetching issues:', err)
    }
  }

  const filtered = filter === 'All' ? issues : issues.filter(i => i.category === filter)

  return (
    <div style={{backgroundColor:'#f0fdf4', minHeight:'100vh', width:'100%'}}>

      {/* Navbar */}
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
        </div>
      </nav>

      {/* Hero */}
      <div style={{minHeight:'80vh', display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 64px'}}>
        <div style={{maxWidth:'500px'}}>
          <h2 style={{color:'#065f46', fontSize:'72px', fontWeight:'800', lineHeight:'1.1'}}>
            CivicSphere
          </h2>
          <p style={{color:'#047857'}} className='text-xl mt-4 mb-8'>
            Building Better Cities, Shaping Brighter Futures
          </p>
          <div className='flex gap-4'>
            <button
              onClick={() => window.location.href = '/register'}
              style={{backgroundColor:'#059669'}}
              className='text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition'>
              Get Started
            </button>
            <button
              onClick={() => window.location.href = '/'}
              style={{backgroundColor:'#059669'}}
              className='text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition'>
              Explore
            </button>
          </div>
        </div>

        <div style={{backgroundColor:'#dcfce7', borderRadius:'50%', width:'500px', height:'500px', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden', flexShrink:0}}>
          <img src={cityImage} alt='City' style={{width:'450px', objectFit:'contain'}} />
        </div>
      </div>

      {/* Stats */}
      <div style={{backgroundColor:'#dcfce7'}} className='py-10 px-16'>
        <div className='flex justify-center gap-16'>
          {[
            { label: 'Issues Reported', value: '1,200+' },
            { label: 'Issues Resolved', value: '850+' },
            { label: 'Active Citizens', value: '5,000+' },
            { label: 'Cities Covered', value: '12+' },
          ].map((stat) => (
            <div key={stat.label} className='text-center'>
              <p style={{color:'#065f46'}} className='text-4xl font-bold'>{stat.value}</p>
              <p style={{color:'#047857'}} className='text-sm mt-1'>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Issues Section */}
      <div className='px-16 py-10'>
        <div className='flex items-center justify-between mb-6'>
          <h3 style={{color:'#065f46'}} className='text-2xl font-bold'>Recent Issues</h3>
          <div className='flex gap-2'>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={filter === cat ? {backgroundColor:'#059669', color:'white'} : {backgroundColor:'white', color:'#065f46'}}
                className='px-4 py-2 rounded-lg text-sm font-semibold transition border border-green-200'
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className='grid grid-cols-1 gap-4'>
          {filtered.length === 0 ? (
            <div className='text-center py-10 text-gray-400'>
              No issues found!
            </div>
          ) : (
            filtered.map((issue) => (
              <div key={issue._id} style={{backgroundColor:'white', border:'1px solid #d1fae5'}} className='rounded-xl shadow-sm p-6 flex items-center justify-between hover:shadow-md transition'>
                <div className='flex items-start gap-4'>
                  <div style={{backgroundColor:'#d1fae5'}} className='rounded-xl p-3'>
                    <AlertCircle size={24} color='#059669' />
                  </div>
                  <div>
                    <div className='flex items-center gap-2 mb-2'>
                      <span className={`text-xs px-3 py-1 rounded-full font-semibold flex items-center gap-1 ${statusConfig[issue.status]?.color}`}>
                        {statusConfig[issue.status]?.icon} {issue.status}
                      </span>
                      <span className='text-xs bg-gray-100 text-gray-500 px-3 py-1 rounded-full'>
                        {issue.category}
                      </span>
                    </div>
                    <h4 className='text-lg font-semibold text-gray-800'>{issue.title}</h4>
                    <p className='text-gray-400 text-sm mt-1 flex items-center gap-1'>
                      <MapPin size={14} /> {issue.location}
                    </p>
                  </div>
                </div>
                <button style={{backgroundColor:'#d1fae5', color:'#059669'}} className='px-5 py-2 rounded-lg font-semibold hover:opacity-80 transition flex items-center gap-2'>
                  <ThumbsUp size={16} /> {issue.votes}
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Floating Button */}
      <button
        onClick={() => window.location.href = '/report'}
        style={{position:'fixed', bottom:'32px', right:'32px', backgroundColor:'#059669'}}
        className='text-white px-6 py-3 rounded-full shadow-xl hover:opacity-90 transition flex items-center gap-2 font-semibold'>
        <Plus size={20} /> Report Issue
      </button>

    </div>
  )
}

export default Home