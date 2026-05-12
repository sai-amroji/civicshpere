import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import ReportIssue from './pages/ReportIssue'
import AdminDashboard from './pages/AdminDashboard'
function App() {
  return (
    <div >
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/report' element={<ReportIssue/>}/>
        <Route path='/admin' element={<AdminDashboard/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App