import React, { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'

const AdminDashboard = () => {
  const [issues, setIssues] = useState([])

  useEffect(() => {
    fetchIssues()
  }, [])

  const fetchIssues = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/issues')
      const data = await response.json()
      setIssues(data)
    } catch (err) {
      console.log('Error:', err)
    }
  }
const handleDelete = async (id) => {
  try {
    const token = localStorage.getItem('token')
    await fetch(`http://localhost:5000/api/issues/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    })
    fetchIssues()
  } catch (err) {
    console.log('Error:', err)
  }
}

const handleStatusChange = async (id, newStatus) => {
  try {
    const token = localStorage.getItem('token')
    await fetch(`http://localhost:5000/api/issues/status/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ status: newStatus })
    })
    fetchIssues()
  } catch (err) {
    console.log('Error:', err)
  }
}
  const statusColors = {
    'Pending': 'bg-red-100 text-red-600',
    'Resolved': 'bg-green-100 text-green-700',
    'In Progress': 'bg-yellow-100 text-yellow-700',
  }

  return (
    <div className='min-h-screen bg-green-50'>
      <Navbar/>
      <div className='px-16 py-10'>

        {/* Header */}
        <div className='flex items-center justify-between mb-8'>
          <div>
            <h2 className='text-3xl font-bold text-green-900'>Admin Dashboard</h2>
            <p className='text-green-700 mt-1'>Manage and resolve community issues</p>
          </div>
          <div className='flex gap-4'>
            <div className='bg-white rounded-xl px-6 py-3 shadow-sm border border-green-100 text-center'>
              <p className='text-2xl font-bold text-green-700'>{issues.length}</p>
              <p className='text-green-600 text-sm'>Total Issues</p>
            </div>
            <div className='bg-white rounded-xl px-6 py-3 shadow-sm border border-green-100 text-center'>
              <p className='text-2xl font-bold text-red-500'>{issues.filter(i => i.status === 'Pending').length}</p>
              <p className='text-gray-500 text-sm'>Pending</p>
            </div>
            <div className='bg-white rounded-xl px-6 py-3 shadow-sm border border-green-100 text-center'>
              <p className='text-2xl font-bold text-green-600'>{issues.filter(i => i.status === 'Resolved').length}</p>
              <p className='text-gray-500 text-sm'>Resolved</p>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className='bg-white rounded-xl shadow-sm overflow-hidden border border-green-100'>
          <table className='w-full'>
            <thead style={{backgroundColor:'#f0fdf4'}}>
              <tr>
                <th className='text-left px-6 py-4 text-green-900 font-semibold text-sm'>Title</th>
                <th className='text-left px-6 py-4 text-green-900 font-semibold text-sm'>Location</th>
                <th className='text-left px-6 py-4 text-green-900 font-semibold text-sm'>Category</th>
                <th className='text-left px-6 py-4 text-green-900 font-semibold text-sm'>Status</th>
                <th className='text-left px-6 py-4 text-green-900 font-semibold text-sm'>Change Status</th>
                <th className='text-left px-6 py-4 text-green-900 font-semibold text-sm'>Action</th>
              </tr>
            </thead>
            <tbody>
              {issues.length === 0 ? (
                <tr>
                  <td colSpan='6' className='px-6 py-10 text-center text-gray-400'>
                    No issues found!
                  </td>
                </tr>
              ) : (
                issues.map((issue) => (
                  <tr key={issue._id} className='hover:bg-green-50 transition'>
                    <td className='px-6 py-4 text-gray-800 text-sm font-medium border-t border-green-50'>{issue.title}</td>
                    <td className='px-6 py-4 text-gray-500 text-sm border-t border-green-50'>📍 {issue.location}</td>
                    <td className='px-6 py-4 border-t border-green-50'>
                      <span className='bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-semibold'>{issue.category}</span>
                    </td>
                    <td className='px-6 py-4 border-t border-green-50'>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[issue.status]}`}>
                        {issue.status}
                      </span>
                    </td>
                    <td className='px-6 py-4 border-t border-green-50'>
                      <select
                        className='border border-green-200 rounded-lg px-3 py-1 text-sm text-green-800 focus:outline-none bg-green-50'
                        value={issue.status}
                        onChange={(e) => handleStatusChange(issue._id, e.target.value)}
                      >
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Resolved</option>
                      </select>
                    </td>
                    <td className='px-6 py-4 border-t border-green-50'>
                      <button
                        onClick={() => handleDelete(issue._id)}
                        className='bg-red-100 text-red-600 px-4 py-1 rounded-lg text-sm font-semibold hover:bg-red-200 transition'
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard