import React from 'react'
import { Link } from 'react-router-dom'
import newsimage from '../assets/news-image.jpg'

const Footer = () => {
    return (
        <footer className="bg-primary bg-opacity-90 text-white pt-5 pb-3">
            <div className="container">
                <div className="row gy-4">

                    <div className="col-md-4">
                        <h4 className="fw-bold mb-3">Contact Info</h4>
                        <p className="text-white-50">
                            Fusce at libero iaculis, venenatis augue quis,
                            pharetra lorem.
                        </p>
                        <p className="mb-1">
                            <i className="fa fa-phone me-2 text-warning" />
                            010-070-0170
                        </p>
                        <p>
                            <i className="fa fa-envelope me-2 text-warning" />
                            <a
                                href="mailto:info@company.com"
                                className="text-white text-decoration-none"
                            >
                                info@company.com
                            </a>
                        </p>
                    </div>

                    <div className="col-md-4">
                        <h4 className="fw-bold mb-3">Latest News</h4>

                        <div className="d-flex mb-3">
                            <img
                                src={newsimage}
                                className="rounded-circle me-3"
                                width="70"
                                height="70"
                                alt="news"
                            />
                            <div>
                                <h6 className="mb-0">Amazing Technology</h6>
                                <small className="text-white-50">March 08, 2018</small>
                            </div>
                        </div>

                        <div className="d-flex">
                            <img
                                src={newsimage}
                                className="rounded-circle me-3"
                                width="70"
                                height="70"
                                alt="news"
                            />
                            <div>
                                <h6 className="mb-0">New Healing Process</h6>
                                <small className="text-white-50">February 20, 2018</small>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <h4 className="fw-bold mb-3">Opening Hours</h4>

                        <p className="mb-1">
                            Monday - Friday
                            <span className="float-end text-warning">
                                06:00 AM - 10:00 PM
                            </span>
                        </p>
                        <p className="mb-1">
                            Saturday
                            <span className="float-end text-warning">
                                09:00 AM - 08:00 PM
                            </span>
                        </p>
                        <p>
                            Sunday
                            <span className="float-end text-warning">Closed</span>
                        </p>

                        <div className="d-flex gap-3 mt-3">
                            <a
                                href="https://facebook.com"
                                className="btn btn-light btn-sm rounded-circle"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <i className="fab fa-facebook-f text-primary"></i>

                                {/* <i className="fa fa-facebook text-primary " /> */}
                            </a>
                            <a href="#" className="btn btn-light btn-sm rounded-circle">
                                <i className="fab fa-twitter text-primary"></i>
                            </a>
                            <a href="#" className="btn btn-light btn-sm rounded-circle">
                                <i className="fab fa-instagram text-primary"></i>
                            </a>
                        </div>
                    </div>

                    <div className="col-12 border-top border-light mt-4 pt-3">
                        <div className="row align-items-center">
                            <div className="col-md-6 text-center text-md-start">
                                <small className="text-white-50">
                                    © 2024 Your Company | Design: Tooplate
                                </small>
                            </div>

                            <div className="col-md-6 text-center text-md-end">
                                <Link className="text-white me-3 text-decoration-none" to="#">
                                    Departments
                                </Link>
                                <Link className="text-white me-3 text-decoration-none" to="#">
                                    Careers
                                </Link>
                                <Link className="text-white text-decoration-none" to="#">
                                    Insurance
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </footer>
    )
}

export default Footer
