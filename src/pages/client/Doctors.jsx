import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, CardBody, CardTitle, CardText } from 'reactstrap';
import '../../assets/css/Doctors.css';

const Doctors = () => {
    const [doctors, setDoctors] = useState([]);

    useEffect(() => {
        const doctorsData = JSON.parse(localStorage.getItem('_doctors')) || [];
        setDoctors(doctorsData);
    }, []);

    // Function to handle image loading errors
    const handleImageError = (e) => {
        e.target.src = "https://cdn-icons-png.flaticon.com/512/3304/3304567.png";
        e.target.className = "doctor-image-half";
    };

    return (
        <Container fluid className="doctors-page py-5">
            <div className="page-header text-center mb-5">
                <h1 className="display-4 text-primary font-weight-bold">Our Medical Team</h1>
                <p className="lead text-muted">Meet our team of experienced and dedicated healthcare professionals</p>
                <div className="header-divider mx-auto"></div>
            </div>

            <Container>
                <Row>
                    {doctors.length === 0 ? (
                        <Col className="text-center py-5">
                            <h3 className="text-muted">No doctors found</h3>
                            <p className="text-muted">Please add doctors to see them listed here.</p>
                        </Col>
                    ) : (
                        doctors.map((doctor) => (
                            <Col key={doctor.id} lg={4} md={6} className="mb-4">
                                <Card className="doctor-card h-100 shadow-sm border-0">
                                    {/* Image takes 50% of card height */}
                                    <div className="card-half-image">
                                        <img 
                                            src={doctor.dimage || "https://cdn-icons-png.flaticon.com/512/3304/3304567.png"} 
                                            alt={doctor.doctorName}
                                            className="doctor-image-half"
                                            onError={handleImageError}
                                            loading="lazy"
                                        />
                                        <div className="specialization-badge">
                                            {doctor.Specialization}
                                        </div>
                                    </div>
                                    
                                    {/* Card body takes remaining 50% */}
                                    <CardBody className="card-half-body d-flex flex-column">
                                        <CardTitle tag="h3" className="text-primary font-weight-bold mb-3">
                                            {doctor.doctorName.startsWith('Dr.') ? doctor.doctorName : `Dr. ${doctor.doctorName}`}
                                        </CardTitle>
                                        
                                        <div className="doctor-info mb-3">
                                            <div className="info-item d-flex align-items-center mb-2">
                                                <i className="fas fa-graduation-cap text-primary mr-2"></i>
                                                <CardText className="mb-0">{doctor.Qualifications}</CardText>
                                            </div>
                                            
                                            <div className="info-item d-flex align-items-center mb-2">
                                                <i className="fas fa-envelope text-primary mr-2"></i>
                                                <CardText className="mb-0">
                                                    <a href={`mailto:${doctor.email}`} className="text-dark">
                                                        {doctor.email}
                                                    </a>
                                                </CardText>
                                            </div>
                                            
                                            <div className="info-item d-flex align-items-center">
                                                <i className="fas fa-phone text-primary mr-2"></i>
                                                <CardText className="mb-0">
                                                    <a href={`tel:${doctor.phone}`} className="text-dark">
                                                        {doctor.phone}
                                                    </a>
                                                </CardText>
                                            </div>
                                        </div>
                                        
                                        <div className="mt-auto">
                                            <button className="btn btn-primary btn-block appointment-btn">
                                                <i className="fas fa-calendar-check mr-2"></i>
                                                Book Appointment
                                            </button>
                                        </div>
                                    </CardBody>
                                </Card>
                            </Col>
                        ))
                    )}
                </Row>
            </Container>
        </Container>
    );
};

export default Doctors;