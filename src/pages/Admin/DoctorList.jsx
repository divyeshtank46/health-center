import { useFormik } from 'formik'
import React, { useEffect, useRef, useState } from 'react'
import { toast } from 'react-toastify'
import { Button, Modal, ModalHeader, ModalBody, Form, FormGroup, Label, Container, Input, Table } from 'reactstrap'
// import { Container, Form, FormGroup, Label, Input, Button } from 'reactstrap';
import * as Yup from 'yup'
const DoctorList = () => {
    const [doctors, setdoctors] = useState([]);
    const loadDataFirstTime = useRef(true);
    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('_doctors')) || [];
        setdoctors(saved);
    }, [])
    useEffect(() => {
        if (loadDataFirstTime.current) {
            loadDataFirstTime.current = false
            return
        }
        localStorage.setItem('_doctors', JSON.stringify(doctors))
    }, [doctors]);
    const [open, setOpen] = useState(false)
    const validationSchema = Yup.object({
        doctorName: Yup.string()
            .required("Enter Your FullName")
            .min(6, "Minimum length is 6"),

        email: Yup.string()
            .required("Email is Required")
            .email("Enter Valid email format"),

        phone: Yup.string()
            .required("Phone Number Is Required")
            .matches(/^[0-9]{10}$/, "Phone number must be 10 digits"),

        Specialization: Yup.string()
            .required("Select Specialization"),

        Qualifications: Yup.string()
            .required("Select Qualifications"),

        dimage: Yup.mixed()
            .required("Doctor image is required")


    });

    const formik = useFormik({
        initialValues: {
            doctorName: "",
            email: "",
            phone: "",
            Specialization: "",
            Qualifications: "",
            dimage: ""
        },
        validationSchema,
        onSubmit: (values, { resetForm }) => {
            values.id = Date.now();
            setdoctors([...doctors, values]);
            resetForm();
            toast.success("Doctor's Detail  Successfully  Added")
            // const appointmentData = {
            //     ...values,
            //     id: Date.now(),
            //     status: "pending", // Automatically set to pending
            //     createdAt: new Date().toISOString() // Add timestamp for tracking
            // };
            console.log(values);
            setOpen(false)
            // setusers([...users, appointmentData]);
            // resetForm();
            // toast.success("Appointment Booked successfully");
            // console.log(appointmentData);
        }
    })
    const deleteDoctor =(id)=>{
        const newDoctorsData = doctors.filter(doctor=>doctor.id !== id);
        setdoctors(newDoctorsData);
        localStorage.setItem('_doctors',JSON.stringify(newDoctorsData));
        toast.success("Doctor Deleted Successfully")
    }
    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h1>Doctor List</h1>
                <Button color="outline-primary" onClick={() => setOpen(true)}>
                    <i className="fas fa-plus me-2"></i>
                    Add Doctor
                </Button>
            </div>
            <Modal isOpen={open} toggle={() => setOpen(false)} centered>
                <ModalHeader toggle={() => setOpen(false)}>
                    <i className="fas fa-plus me-2"></i>
                    Add Doctor
                </ModalHeader>
                <ModalBody>
                    <Form className='p-4'
                        onSubmit={formik.handleSubmit}
                    >
                        <FormGroup className="mb-3">
                            <Label for="doctorName">Doctor Name</Label>
                            <Input
                                type="text"
                                id="doctorName"
                                value={formik.values.doctorName}
                                onChange={formik.handleChange}
                                name='doctorName'
                                placeholder="Enter your doctor Name"
                            />
                            {
                                formik.errors.doctorName && formik.touched.doctorName && (
                                    <span className='text-danger'>{formik.errors.doctorName}</span>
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
                                placeholder="Enter your Doctor's email"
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
                                placeholder="Enter Doctor's phone number"
                            />
                            {
                                formik.errors.phone && formik.touched.phone && (
                                    <span className='text-danger'>{formik.errors.phone}</span>
                                )
                            }
                        </FormGroup>

                        <FormGroup className="mb-3">
                            <Label for="Specialization">Specialization</Label>
                            <Input
                                type="select"
                                id="Specialization"
                                name='Specialization'
                                value={formik.values.Specialization}
                                onChange={formik.handleChange}
                            >
                                <option value="">Select Specialization</option>
                                <option value="Cardiology">Cardiology</option>
                                <option value="General Physician">General Physician</option>
                                <option value="Pediatrics">Pediatrics</option>
                            </Input>
                            {
                                formik.errors.Specialization && formik.touched.Specialization && (
                                    <span className='text-danger'>{formik.errors.Specialization}</span>
                                )
                            }
                        </FormGroup>
                        <FormGroup className='mb-3'>
                            <Label for="Qualifications">
                                Qualifications
                            </Label>
                            <Input
                                type='select'
                                id='Qualifications'
                                name='Qualifications'
                                value={formik.values.Qualifications}
                                onChange={formik.handleChange}
                            >

                                <option value="">Select Qualification</option>
                                <option value="MBBS">MBBS</option>
                                <option value="MD">MD</option>
                                <option value="MS">MS</option>
                                <option value="BAMS">BAMS</option>
                                <option value="BHMS">BHMS</option>
                                <option value="BDS">BDS</option>
                                <option value="DM">DM</option>
                            </Input>
                            {
                                formik.errors.Qualifications && formik.touched.Qualifications && (
                                    <span className='text-danger'>{formik.errors.Qualifications}</span>
                                )
                            }
                        </FormGroup>
                        <FormGroup>
                            <Label>Add Doctor's Image</Label>
                            <Input
                                type="file"
                                name="dimage"
                                id="dimage"
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (!file) return;

                                    const reader = new FileReader();
                                    reader.onloadend = () => {
                                        formik.setFieldValue("dimage", reader.result);
                                    };
                                    reader.readAsDataURL(file);
                                }}
                                onBlur={formik.handleBlur}
                            />
                        </FormGroup>
                        <Button color="primary" type="submit">Add Doctor</Button>
                    </Form>
                </ModalBody>
            </Modal>
            <Container>
                <Table bordered hover responsive>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Specialization</th>
                            <th>Qualification</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            doctors.length > 0 ? (
                                doctors.map((doctor) => (
                                    <tr key={doctor.id}>
                                        <td>{doctor.id}</td>
                                        <td>
                                            {doctor.dimage ? (
                                                <img
                                                    src={doctor.dimage}
                                                    alt="Doctor"
                                                    width="50"
                                                    height="50"
                                                    className="rounded"
                                                />
                                            ) : (
                                                "No Image"
                                            )}
                                        </td>
                                        <td>Dr. {doctor.doctorName}</td>
                                        <td>{doctor.email}</td>
                                        <td>{doctor.phone}</td>
                                        <td>{doctor.Specialization}</td>
                                        <td>{doctor.Qualifications}</td>
                                        <td className='d-flex gap-2'>
                                            <button className='btn btn-danger'  onClick={() => deleteDoctor(doctor.id)}>Delete</button>
                                            <button className='btn btn-success'>Update</button>

                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={7} className='text-center'>No Doctors Found </td>
                                </tr>
                            )
                        }
                    </tbody>
                </Table>
            </Container>
        </div>
    )
}

export default DoctorList
