import { signInWithEmailAndPassword,GoogleAuthProvider, getAuth, signInWithPopup } from 'firebase/auth'
import { useFormik } from 'formik'
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { Container, Form, FormGroup, Input, Label } from 'reactstrap'
import * as Yup from 'yup'
import app from '../FireBase/Firebase'
// import {  } from 'firebase/auth'

const Login = () => {
    const auth = getAuth(app);
    const navigate = useNavigate()
    const validationSchema = Yup.object({
        email: Yup.string().email("Enter Email in valid Format").required("Email is required"),
        password: Yup.string().required("Password Is Required").min(6, "Minimum length is 6 ")
    })
    const formik = useFormik({
        initialValues: {
            email: "",
            password: ""
        }, validationSchema,
        onSubmit: (values) => {
            signInWithEmailAndPassword(auth, values.email, values.password).then(() => {
                toast.success("Login Successful");
                navigate('/');
            }).catch((error) => {
                toast.error("Login Failed: " + error.message);
            })


            //     const users = JSON.parse(localStorage.getItem('users')) || [];

            //     const validUser = users.find(
            //         (user) =>
            //             user.email === values.email &&
            //             user.password === values.password
            //     );

            //     if (validUser) {
            //         localStorage.setItem('isLoggedIn', 'true');
            //         localStorage.setItem('currentUser', JSON.stringify(validUser));

            //         toast.success('Login Successful');
            //         navigate('/');
            //     } else {
            //         toast.error('Invalid Email or Password');
            //     }
        }

        // onSubmit:(values)=>{
        //     const savedUser = JSON.parse(localStorage.getItem('users'));
        //     if(
        //         savedUser && savedUser.email === values.email && savedUser.password === values.password
        //     ){
        //         localStorage.setItem('isLoggedIn','true')
        //         toast.success('Login Successful')
        //         navigate('/');
        //     }
        //     else{
        //         toast.error("Invalid Email Or Password")
        //     }
        //     console.log(values);

        // }
    });
    const GoogleLogin = async () => {
        const provider = new GoogleAuthProvider();
        try {
            await signInWithPopup(auth, provider);
            toast.success("Google SignIn Successful");
            navigate('/');
        }
        catch (error) {
            toast.error("Error signing up with Google:" + error.message);
        }
    }
    return (
        <>
            <Container className=' d-flex justify-content-center align-items-center vh-100 flex-column w-100'>
                <Form onSubmit={formik.handleSubmit} className='bg-light border boder-2  rounded p-4 px-4 py-4 w-50 '>

                    <h2 className='text-center'>Login</h2>
                    {/* <FormGroup className='form-floating  '>
                        <Input type='text' placeholder='Name' />
                        <Label>Name</Label>
                    </FormGroup> */}
                    <FormGroup className='form-floating '>
                        <Input type='Email' value={formik.values.email} onChange={formik.handleChange} placeholder='Email' name='email' />
                        <Label>Email</Label>
                        {
                            formik.touched.email && formik.errors.email && (<span className='text-danger'>{formik.errors.email}</span>)
                        }
                    </FormGroup>
                    <FormGroup className='form-floating '>
                        <Input type='password' value={formik.values.password} onChange={formik.handleChange} placeholder='Password' name='password' />
                        <Label>Password</Label>
                        {
                            formik.touched.password && formik.errors.password && (<span className='text-danger'>{formik.errors.password}</span>)
                        }
                    </FormGroup>
                    <FormGroup className='text-center'>
                        <button type='submit' className='btn btn-primary w-50 text-center'>
                            Login
                        </button>
                    </FormGroup>
                    <div className='text-end'>
                        <p>Create Account <Link to={'/signup'}>signup here</Link></p>
                    </div>
                </Form>
                <p>OR</p>
                <div className='text-center'>
                    <button className='btn w-100 btn-danger w-50  ' onClick={GoogleLogin}>
                        <i className="fa-brands fa-google"></i> Sign In with Google
                    </button>
                </div>
            </Container>
        </>
    )
}

export default Login
