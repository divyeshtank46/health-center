import React from 'react'
import { Link } from 'react-router-dom'

const Errorpage = () => {
    return (
        <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
            <div className="text-center p-4 shadow rounded bg-white">
                <h2 className="text-danger fw-bold">Unauthorized Accesss 🚫</h2>
                <p className="text-muted mt-2">
                    You must login to access this page.
                </p>
                <Link to="/login" className="btn btn-primary mt-3">
                    Go to Login
                </Link>
            </div>
        </div>
    )
}

export default Errorpage