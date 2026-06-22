import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import CourseCard from "./CourseCard";

function CourseSection() {
    return (
        <section className="my-5">
            <Container>
                <h2 className="text-center text-dark fw-bold display-6 mb-4">
                    Courses
                </h2>

                <Row className="g-4">
                    <Col md={4}>
                        <CourseCard />
                    </Col>

                    <Col md={4}>
                        <CourseCard />
                    </Col>

                    <Col md={4}>
                        <CourseCard />
                    </Col>
                </Row>
            </Container>
        </section>
    );
}

export default CourseSection;
