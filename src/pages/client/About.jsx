import React from 'react';
import { Container, Row, Col } from 'reactstrap';
import Aboutbg from '../../assets/about-bg.jpg';

const About = () => {
    return (
        <div className="bg-light py-5"> {/* Set page background to light and add vertical padding */}
            <Container>
                <Row className="align-items-center">
                    <Col md={6}>
                        <h2 className="mb-4">About Our Health Center</h2>
                        <p>
                            Our Health Center provides top-notch medical services with experienced staff and modern equipment.
                            We are dedicated to ensuring your health and wellness.
                        </p>
                        <p>
                            Our mission is to offer compassionate care for patients of all ages with advanced treatment facilities.
                        </p>
                    </Col>
                    <Col md={6}>
                        <img
                            src={Aboutbg}
                            alt="Health Center"
                            className="img-fluid rounded shadow" 
                            style={{ maxHeight: '500px', objectFit: 'cover', width: '100%' }} 
                        />
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default About;
