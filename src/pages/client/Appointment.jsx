
import { useFormik } from 'formik';
import React, { useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { Container, Form, FormGroup, Label, Input, Button } from 'reactstrap';
import * as Yup from 'yup'  

const Appointment = () => {
    const [users, setusers] = useState([]);
    const loadDataFirstTime = useRef(true);

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('_users')) || [];
        setusers(saved);
    }, [])

    useEffect(() => {
        if (loadDataFirstTime.current) {
            loadDataFirstTime.current = false;
            return;
        }
        localStorage.setItem("_users", JSON.stringify(users))
    }, [users])

    const validationSchema = Yup.object({
        fullName: Yup.string().required("Enter Your FullName").min(6, "Minimum length is 6"),
        email: Yup.string().required("Email is Required").email("Enter Valid email format"),
        phone: Yup.string().required().matches(/^[0-9]{10}$/, "Phone number must be 10 digits"),
        department: Yup.string().required("Select department"),
        date: Yup.date().required('Select Date')
    })

    const formik = useFormik({
        initialValues: {
            fullName: "",
            email: "",
            phone: "",
            department: "",
            date: "",
        },
        validationSchema,
        onSubmit: (values, { resetForm }) => {
            const appointmentData = {
                ...values,
                id: Date.now(),
                status: "pending", // Automatically set to pending
                createdAt: new Date().toISOString() // Add timestamp for tracking
            };

            setusers([...users, appointmentData]);
            resetForm();
            toast.success("Appointment Booked successfully");
            console.log(appointmentData);
        }
    })

    return (
        <Container className="my-5">
            <h2 className="text-primary mb-4 text-center">Book an Appointment</h2>
            <Form onSubmit={formik.handleSubmit}>
                <FormGroup className="mb-3">
                    <Label for="fullName">Full Name</Label>
                    <Input
                        type="text"
                        id="fullName"
                        value={formik.values.fullName}
                        onChange={formik.handleChange}
                        name='fullName'
                        placeholder="Enter your full name"
                    />
                    {
                        formik.errors.fullName && formik.touched.fullName && (
                            <span className='text-danger'>{formik.errors.fullName}</span>
                        )
                    }
                </FormGroup>

                <FormGroup className="mb-3">
                    <Label for="email">Email</Label>
                    <Input
                        type="email"
                        id="email"
                        name="email"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        placeholder="Enter your email"
                    />
                    {
                        formik.errors.email && formik.touched.email && (
                            <span className='text-danger'>{formik.errors.email}</span>
                        )
                    }
                </FormGroup>

                <FormGroup className="mb-3">
                    <Label for="phone">Phone Number</Label>
                    <Input
                        type="tel"
                        id="phone"
                        name='phone'
                        value={formik.values.phone}
                        onChange={formik.handleChange}
                        placeholder="Enter your phone number"
                    />
                    {
                        formik.errors.phone && formik.touched.phone && (
                            <span className='text-danger'>{formik.errors.phone}</span>
                        )
                    }
                </FormGroup>

                <FormGroup className="mb-3">
                    <Label for="department">Select Department</Label>
                    <Input
                        type="select"
                        id="department"
                        name='department'
                        value={formik.values.department}
                        onChange={formik.handleChange}
                    >
                        <option value="">Select Department</option>
                        <option value="Cardiology">Cardiology</option>
                        <option value="General Physician">General Physician</option>
                        <option value="Pediatrics">Pediatrics</option>
                    </Input>
                    {
                        formik.errors.department && formik.touched.department && (
                            <span className='text-danger'>{formik.errors.department}</span>
                        )
                    }
                </FormGroup>

                <FormGroup className="mb-3">
                    <Label for="date">Preferred Date</Label>
                    <Input
                        type="date"
                        id="date"
                        name='date'
                        value={formik.values.date}
                        onChange={formik.handleChange}
                    />
                    {
                        formik.errors.date && formik.touched.date && (
                            <span className='text-danger'>{formik.errors.date}</span>
                        )
                    }
                </FormGroup>

                <Button color="primary" type="submit">Book Appointment</Button>
            </Form>
        </Container>
    );
};

export default Appointment;