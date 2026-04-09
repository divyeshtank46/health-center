import { useFormik } from 'formik'
import React from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Container, Form, FormGroup, Input, Label } from 'reactstrap'
import * as Yup from 'yup'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import app from '../FireBase/Firebase';
const auth = getAuth(app);
const Signup = () => {
    const navigate = useNavigate()
    const validationSchema = Yup.object({
        name: Yup.string().required("Name is Required").min(3, "Minimum length is 3"),
        email: Yup.string().email("Enter Email in Valid format").required("email is required"),
        password: Yup.string().required("Password is required").min(6, "Minimum length is 6 "),

    })
    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            password: "",
        },
        validationSchema,
        onSubmit: (values) => {
            createUserWithEmailAndPassword(auth, values.email, values.password).then((userCredential) => {
                // Signed in 
                // const user = userCredential.user;       
                toast.success("Sign Up Successful");
                navigate('/login');
            })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    toast.error(errorMessage);
                });
            // const users = JSON.parse(localStorage.getItem('users')) || [];

            // const userExists = users.find(
            //     (user) => user.email === values.email
            // );

            // if (userExists) {
            //     toast.error("User already exists");
            //     return;
            // }

            // users.push({
            //     id: Date.now(),
            //     ...values,
            // });

            // localStorage.setItem('users', JSON.stringify(users));
            // toast.success("Sign Up Successful");
            // navigate('/login');
        }
    });

    // const formik = useFormik({
    //     initialValues: {
    //         name: "",
    //         email: "",
    //         password: "",
    //     }, validationSchema,

    //     onSubmit: (values) => {
    //         localStorage.setItem('user', JSON.stringify(values));
    //         toast.success("Sign Up Successful");
    //         navigate('/login');
    //         console.log(values);

    //     }

    // })
    const GoogleLogin = async () => {
        const provider = new GoogleAuthProvider();
        try{
            await signInWithPopup(auth, provider);
            toast.success("Google SignIn Successful");
            navigate('/');
        }
        catch(error){
            toast.error("Error signing up with Google:" + error.message);
        }
    }
    return (

        < >
            <Container className=' d-flex justify-content-center align-items-center vh-100 flex-column w-100'>
                <Form onSubmit={formik.handleSubmit} className='bg-light border boder-2  rounded p-4 px-4 py-4 w-50 '>
                    <h2 className='text-center'>SignUP</h2>
                    <FormGroup className='form-floating  '>
                        <Input type='text' placeholder='Name' value={formik.values.name} onChange={formik.handleChange} name='name' />
                        <Label>Name</Label>
                        {
                            formik.touched.name && formik.errors.name && (<span className='text-danger'>{formik.errors.name}</span>)
                        }
                    </FormGroup>
                    <FormGroup className='form-floating '>
                        <Input type='Email' placeholder='Email' value={formik.values.email} onChange={formik.handleChange} name='email' />
                        <Label>Email</Label>
                        {
                            formik.touched.email && formik.errors.email && (<span className='text-danger'>{formik.errors.email}</span>)
                        }
                    </FormGroup>
                    <FormGroup className='form-floating '>
                        <Input type='password' placeholder='Password' name='password' value={formik.values.password} onChange={formik.handleChange} />
                        <Label>Password</Label>
                        {
                            formik.touched.password && formik.errors.password && (<span className='text-danger'>{formik.errors.password}</span>)
                        }
                    </FormGroup>
                    <FormGroup className='text-center'>
                        <button type='submit' className='btn btn-primary w-50 text-center'>
                            Signup
                        </button>
                    </FormGroup>
                    <div className='text-end'>
                        <p>Already have account ? <Link to={'/login'}>login here</Link></p>
                    </div>


                </Form>
                <p>OR</p>
                <div className='text-center'>
                    <button className='btn w-100 btn-danger w-50  ' onClick={GoogleLogin}>
                        <i class="fa-brands fa-google"></i> Sign In with Google
                    </button>
                </div>

            </Container>
        </>
    )
}

export default Signup
