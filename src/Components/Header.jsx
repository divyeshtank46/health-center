import React from "react";
import { Link, NavLink } from "react-router-dom";

const Header = () => {
    return (
        <header>
            <nav className="navbar navbar-expand-lg bg-primary bg-opacity-10  shadow-sm">
                <div className="container">

                    <NavLink className="navbar-brand fw-bold text-primary" to="/">
                        🏥 Health Center
                    </NavLink>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#mainNavbar"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="mainNavbar">
                        <ul className="navbar-nav ms-auto align-items-lg-center">

                            <li className="nav-item">
                                <NavLink className="nav-link text-dark fw-medium" to="/">
                                    Home
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link text-dark fw-medium" to="/about">About</Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link text-dark fw-medium" to="/dashboard">Dashboard</Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link text-dark fw-medium" to="/doctors">Our Doctors</Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link text-dark fw-medium" to="/login">Login</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link text-dark fw-medium" to="/appointmentlist">Appointment List</Link>
                            </li>

                            <li className="nav-item ms-lg-3">
                                <Link to="/appointment" className="btn btn-primary">
                                    Book Appointment
                                </Link>
                            </li> <li className="nav-item ms-lg-3">
                                <Link to="/signup" className="btn btn-primary">
                                    Register Here
                                </Link>
                            </li>

                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;
