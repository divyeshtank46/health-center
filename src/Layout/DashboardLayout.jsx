import React from 'react'
// import Header from '../dashboard/Sidebar'
import Sidebar from '../dashboard/Sidebar'
import { Outlet } from 'react-router-dom'

const DashboardLayout = () => {
    return (
        <div className='d-flex'>
            <Sidebar/>
            <div className='flex-grow-1 p-4'>
                <Outlet/>
            </div>

        </div>
    )
}

export default DashboardLayout
