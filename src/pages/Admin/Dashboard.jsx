

import React, { useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../../assets/css/dashboard.css'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Table } from 'reactstrap'
import Header from '../../dashboard/Sidebar'

const Dashboard = () => {
    const [users, setusers] = useState([]);

    useEffect(() => {
        const userData = JSON.parse(localStorage.getItem('_users')) || [];
        setusers(userData);
    }, [])
    const deleteUser = (id) => {
        const newUsersData = users.filter(user => user.id !== id);
        setusers(newUsersData);
        localStorage.setItem('_users', JSON.stringify(newUsersData));
    }

    const changeStatus = (id, newStatus) => {
        const updatedUsers = users.map(user => {
            if (user.id === id) {
                return { ...user, status: newStatus };
            }
            return user;
        });

        setusers(updatedUsers);
        localStorage.setItem('_users', JSON.stringify(updatedUsers));
    }

    return (

        <div className="bg-light min-vh-100">
    
            <div className="container py-4">
                <div className="mb-4">
                    <h3 className="fw-bold text-primary">Welcome Back 👋</h3>
                    <p className="text-muted">Here is your dashboard overview</p>
                </div>

                <div className="card mt-5 shadow-sm">
                    <div className="card-header bg-primary text-white fw-bold">
                        Current Appointmentlist
                    </div>
                    <div className="card-body p-0">
                        <Table bordered hover className=" mb-0">
                            <thead className="table-primary">
                                <tr>
                                    <th>#</th>
                                    <th>Full Name</th>
                                    <th>Email</th>
                                    <th>Phone Number</th>
                                    <th>Department</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    users.length > 0 ? (
                                        users.map((user) => (
                                            <tr key={user.id}>
                                                <td>{user.id}</td>
                                                <td>{user.fullName}</td>
                                                <td>{user.email}</td>
                                                <td>{user.phone}</td>
                                                <td>{user.department}</td>
                                                <td>{user.date}</td>
                                                <td className={
                                                    user.status === 'confirmed' ? 'text-info' :
                                                        user.status === 'completed' ? 'text-primary' :
                                                            'text-warning'
                                                }>
                                                    {user.status}
                                                </td>
                                                <td className='d-flex gap-2 flex-column'>
                                                    <div className='d-flex gap-2 w-100 ' >
                                                        <button className='btn btn-danger w-50'
                                                            onClick={() => deleteUser(user.id)}>
                                                            Delete
                                                        </button>
                                                        <button className='btn btn-success w-50'>Update</button>
                                                    </div>
                                                    <div className='d-flex gap-2 w-100 '>
                                                        <button className='btn btn-info w-50'
                                                            onClick={() => changeStatus(user.id, 'confirmed')}>
                                                            Confirm
                                                        </button>
                                                        <button className='btn btn-primary w-50 '
                                                            onClick={() => changeStatus(user.id, 'completed')}>
                                                            Completed
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={8} className='text-center text-danger fs-5'>No Appointments Found</td>
                                        </tr>
                                    )
                                }
                            </tbody>
                        </Table>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard
