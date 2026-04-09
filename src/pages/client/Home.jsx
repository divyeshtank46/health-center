import React from 'react'
import { Link } from 'react-router-dom'
import newsimage1 from '../../assets/news-image1.jpg'
import newsimage2 from '../../assets/news-image2.jpg'
import newsimage3 from '../../assets/news-image3.jpg'
import authorIImage from '../../assets/author-image.jpg'
import '../../assets/css/home.css'

const Home = () => {
    return (
        <main>
            <section id="news" className="py-5 bg-light">
                <div className="container">

                    <div className="row mb-4">
                        <div className="col text-center">
                            <h2 className="fw-bold mt-5">Latest News</h2>
                            <p className="text-muted">Stay updated with our latest articles</p>
                        </div>
                    </div>

                    <div className="row g-4">

                        <div className="col-md-4 col-sm-6">
                            <div className="card news-card h-100 shadow-sm">
                                <img src={newsimage1} className="card-img-top" alt="news" />
                                <div className="card-body">
                                    <small className="text-muted">March 08, 2018</small>
                                    <h5 className="card-title mt-2">
                                        <Link to="#" className="text-decoration-none text-dark">
                                            About Amazing Technology
                                        </Link>
                                    </h5>
                                    <p className="card-text">
                                        Maecenas risus neque, placerat volutpat tempor ut.
                                    </p>
                                </div>
                                <div className="card-footer bg-white border-0">
                                    <div className="d-flex align-items-center">
                                        <img
                                            src={authorIImage}
                                            alt="author"
                                            style={{
                                                width: '36px',
                                                height: '36px',
                                                borderRadius: '50%',
                                                objectFit: 'cover',
                                                display: 'block',
                                                border: '1px solid #ddd',
                                                marginRight: '8px'
                                            }}
                                        />
                                        <div>
                                            <h6 style={{ margin: 0 }}>Jeremie Carlson</h6>
                                            <small className="text-muted">CEO / Founder</small>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>

                        <div className="col-md-4 col-sm-6">
                            <div className="card news-card h-100 shadow-sm">
                                <img src={newsimage2} className="card-img-top" alt="news" />
                                <div className="card-body">
                                    <small className="text-muted">February 20, 2018</small>
                                    <h5 className="card-title mt-2">
                                        <Link to="#" className="text-decoration-none text-dark">
                                            Introducing a new healing process
                                        </Link>
                                    </h5>
                                    <p className="card-text">
                                        Fusce vel sem finibus, rhoncus massa non.
                                    </p>
                                </div>
                                <div className="card-footer bg-white border-0">
                                    <div className="d-flex align-items-center">
                                        <img
                                            src={authorIImage}
                                            alt="author"
                                            style={{
                                                width: '36px',
                                                height: '36px',
                                                borderRadius: '50%',
                                                objectFit: 'cover',
                                                display: 'block',
                                                border: '1px solid #ddd',
                                                marginRight: '8px'
                                            }}
                                        />
                                        <div>
                                            <h6 style={{ margin: 0 }}>Jeremie Carlson</h6>
                                            <small className="text-muted">CEO / Founder</small>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>

                        <div className="col-md-4 col-sm-6">
                            <div className="card news-card h-100 shadow-sm">
                                <img src={newsimage3} className="card-img-top" alt="news" />
                                <div className="card-body">
                                    <small className="text-muted">January 27, 2018</small>
                                    <h5 className="card-title mt-2">
                                        <Link to="#" className="text-decoration-none text-dark">
                                            Review Annual Medical Research
                                        </Link>
                                    </h5>
                                    <p className="card-text">
                                        Vivamus non nulla semper diam cursus maximus.
                                    </p>
                                </div>
                                <div className="card-footer bg-white border-0">
                                    <div className="d-flex align-items-center">
                                        <img
                                            src={authorIImage}
                                            alt="author"
                                            style={{
                                                width: '36px',
                                                height: '36px',
                                                borderRadius: '50%',
                                                objectFit: 'cover',
                                                display: 'block',
                                                border: '1px solid #ddd',
                                                marginRight: '8px'
                                            }}
                                        />
                                        <div>
                                            <h6 style={{ margin: 0 }}>Jeremie Carlson</h6>
                                            <small className="text-muted">CEO / Founder</small>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Home
