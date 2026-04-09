// import React from 'react'
// import 'bootstrap/dist/css/bootstrap.min.css';
// import '@fortawesome/fontawesome-free/css/all.min.css';
// import Signup from './pages/Signup';
// import Login from './pages/Login';
// import { Route, Routes } from 'react-router-dom';
// import Header from './Components/Header';
// import Footer from './Components/Footer';
// import Home from './pages/Home';
// import Dashboard from './pages/Dashboard';
// import Privateroutes from './Routes/Privateroutes';
// import Errorpage from './pages/Errorpage';
// import Mainlayout from './Layout/Mainlayout';
// import Blanklayout from './Layout/Blanklayout';
// import About from './pages/About';
// import Appointment from './pages/Appointment';
// import Appointmentlist from './pages/Appointmentlist';
// import DashboardLayout from './Layout/DashboardLayout';
// import DoctorList from './pages/DoctorList';

// const App = () => {
//   return (
//     <div>
//       {/* <Header /> */}
//       <Routes>
//         <Route element={<Mainlayout />}>
//           <Route path='/' element={<Home />} />
//           <Route path='/about' element={<About />} />
//           <Route path='/appointment' element={<Appointment />} />
//           <Route path='/appointmentlist' element={<Appointmentlist />} />
//         </Route>
//         <Route element={<Blanklayout />}>
//           <Route path='/signup' element={<Signup />} />
//           <Route path='/login' element={<Login />} />
//           <Route
//             path='/dashboard'
//             element={
//               <Privateroutes>

//                 <Route path='/dashboard' element={<DashboardLayout />}>
//                   <Route path='/doctorlist' element={<DoctorList />} />
//                   <Route path='/dashboard' element={<Dashboard />} />


//                 </Route>
//                 {/* <Dashboard /> */}
//               </Privateroutes>
//             } />
//           <Route path="/error" element={<Errorpage />} />
//         </Route>
//       </Routes>
//       {/* <Footer /> */}
//     </div>
//   )
// }

// export default App
// import Blanklayout from './Layout/Blanklayout'
// import Privateroutes from './Routes/Privateroutes'
import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import { Routes, Route } from 'react-router-dom'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Errorpage from './pages/Errorpage'
import Mainlayout from './Layout/Mainlayout'
import DashboardLayout from './Layout/DashboardLayout'
import About from './pages/client/About'
import Home from './pages/client/Home'
import Appointment from './pages/client/Appointment'
import Appointmentlist from './pages/Admin/Appointmentlist'
import Blanklayout from './Layout/Blanklayout'
import DoctorList from './pages/Admin/DoctorList'
import Dashboard from './pages/Admin/Dashboard'
import Privateroutes from './Routes/Privateroutes'
import Doctors from './pages/client/Doctors'

const App = () => {
  return (
    <Routes>

      {/* MAIN WEBSITE (Header + Footer) */}
      <Route element={<Mainlayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/appointmentlist" element={<Appointmentlist />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/doctors" element={<Doctors />} />
      </Route>

      {/* NO HEADER / FOOTER */}
      <Route element={<Blanklayout />}>


        {/* DASHBOARD (PRIVATE + SIDEBAR) */}
        <Route
          path="/dashboard"
          element={
            <Privateroutes>
              <DashboardLayout />
            </Privateroutes>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="doctorlist" element={<DoctorList />} />
        </Route>

        <Route path="/error" element={<Errorpage />} />
      </Route>

    </Routes>
  )
}

export default App
