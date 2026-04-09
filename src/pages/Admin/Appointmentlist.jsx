import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify/unstyled';
import { Container, Table } from 'reactstrap'

const Appointmentlist = () => {
    const [users, setusers] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        const userData = JSON.parse(localStorage.getItem('_users')) || [];
        setusers(userData);
    }, [])
    // useEffect(() => {
    //     localStorage.setItem("_users", JSON.stringify(users));
    // }, [users]);
    const deleteUser = (id) => {
        const newUsersData = users.filter(user => user.id !== id);
        setusers(newUsersData);
        localStorage.setItem('_users', JSON.stringify(newUsersData));
        toast.success("Appointment deleted successfully");
    }

    return (
        <Container className="my-5">
            <h3 className="mb-3">Appointment List</h3>

            <Table bordered hover>
                <thead>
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
                                    <td className=
                                        {user.status === "confirmed" ? 'text-info' :
                                            user.status === "completed" ? 'text-primary' :
                                                'text-warning'
                                        }


                                    >{user.status}</td>
                                    <td className='d-flex gap-2'>
                                        <button className='btn btn-danger' onClick={() => deleteUser(user.id)}>Delete</button>
                                        <button className='btn btn-success'>Update</button>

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
        </Container>
    )
}

export default Appointmentlist
