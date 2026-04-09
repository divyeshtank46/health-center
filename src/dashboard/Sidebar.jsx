// import React from 'react'
// import { Link, useNavigate } from 'react-router-dom'

// const Sidebar = () => {
//     const navigate = useNavigate()

//     const logOut = () => {
//         localStorage.removeItem('isLoggedIn')
//         navigate('/')
//     }

//     return (
//         <div className="d-flex">
//             {/* SIDEBAR */}
//             <div className="bg-primary text-white vh-100 p-3" style={{ width: '250px' }}>
//                 <h5 className="fw-bold mb-4">My Dashboard</h5>

//                 <ul className="nav flex-column gap-2">
//                     <li className="nav-item">
//                         <Link className="nav-link text-white" to="/dashboard/news">
//                             News
//                         </Link>
//                     </li>

//                     <li className="nav-item">
//                         <Link className="nav-link text-white" to="/dashboard">
//                             Appointment List
//                         </Link>
//                     </li>
//                     <li className="nav-item">
//                         <Link className="nav-link text-white" to="/dashboard/doctorlist">
//                             DoctorList
//                         </Link>
//                     </li>
//                 </ul>

//                 <button
//                     className="btn btn-outline-light btn-sm mt-4"
//                     onClick={logOut}
//                 >
//                     Logout
//                 </button>
//             </div>

//         </div>
//     )
// }

// export default Sidebar
import { getAuth, signOut } from 'firebase/auth'
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Nav, NavItem, Button } from 'reactstrap'
import app from '../FireBase/Firebase'
import { toast } from 'react-toastify'

const Sidebar = () => {
    const auth = getAuth(app);
    const navigate = useNavigate()

    const logOut = () => {
        signOut(auth).then(() => {
            toast.success("Logged out successfully");
            // localStorage.removeItem('isLoggedIn')
            navigate('/')
        }).catch((error) => {
            console.error("Error signing out:", error);
        })
    }

    return (
        <div className="bg-primary text-white vh-100 p-3" style={{ width: '250px' }}>
            <h5 className="fw-bold mb-4 text-center border-bottom pb-2">
                Health Center Dashboard
            </h5>

            <Nav vertical pills className="gap-2">
                <NavItem>
                    <Link className="nav-link text-white btn btn-primary text-start" to="/dashboard/news">
                        <i className="fas fa-newspaper me-2"></i>
                        News
                    </Link>
                </NavItem>

                <NavItem>
                    <Link className="nav-link text-white btn btn-primary text-start" to="/dashboard">
                        <i className="fas fa-calendar-check me-2"></i>
                        Appointment List
                    </Link>
                </NavItem>

                <NavItem>
                    <Link className="nav-link text-white btn btn-primary text-start" to="/dashboard/doctorlist">
                        <i className="fas fa-user-md me-2"></i>
                        Doctor List
                    </Link>
                </NavItem>
                <NavItem>
                    <Link className="nav-link text-white btn btn-primary text-start" to="/">
                        <i className="fas fa-home me-2"></i>
                        Home
                    </Link>
                </NavItem>
            </Nav>

            <div className="mt-auto pt-4">
                <Button
                    outline
                    color="light"
                    size="sm"
                    className="w-100"
                    onClick={() => logOut()}
                >
                    <i className="fas fa-sign-out-alt me-2"></i>
                    Logout
                </Button>
            </div>

        </div>
    )
}

export default Sidebar
