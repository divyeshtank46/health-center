// import React from 'react'
// import { Navigate } from 'react-router-dom';
// import { toast } from 'react-toastify';

// const Privateroutes = ({ children }) => {
//     const isAuth = localStorage.getItem('isLoggedIn');
//     if (isAuth === 'true') {
//         return children
//     }
//     else {
//             // toast.error("Please Login first")
//         return <Navigate to="/error" replace />
//     }

// }

// export default Privateroutes
// import React, { useEffect } from 'react'
// import { Navigate } from 'react-router-dom'
// import { toast } from 'react-toastify'

// const Privateroutes = ({ children }) => {
//     const isAuth = localStorage.getItem('isLoggedIn') === 'true'

//     useEffect(() => {
//         if (!isAuth) {
//             // toast.error("Unauthorized access! Please login.")
//         }
//     }, [isAuth])

//     if (isAuth) {
//         return children
//     }

//     return <Navigate to="/error" replace />
// }

// export default Privateroutes
import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { getAuth, onAuthStateChanged } from 'firebase/auth'
import app from '../FireBase/Firebase'

const Privateroutes = ({ children }) => {
    const auth = getAuth(app);
    const [user, setUser] = useState(undefined)

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser)

            if (!currentUser) {
                toast.error("Unauthorized access! Please login.")
            }
        })

        return () => unsubscribe()
    }, [])

    if (user === undefined) {
        return <p>Loading...</p>
    }

    if (user) {
        return children
    }

    return <Navigate to="/error" replace />
}

export default Privateroutes

