import { useEffect, useState } from "react";
import { Row, Col, Spinner, Alert } from "react-bootstrap";
import CourseCard from "../components/CourseCard";
import { getCourses } from "../services/courseService";

function CoursesList() {
    const [courses, setCourses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let isMounted = true;

        async function loadCourses() {
            try {
                const coursesData = await getCourses();
                if (isMounted) {
                    setCourses(coursesData);
                }
            } catch (error) {
                console.error(error);
                if (isMounted) {
                    setError("Failed to load courses");
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        loadCourses();

        return () => {
            isMounted = false;
        };
    }, []);

    if (isLoading) {
        return (
            <div className="text-center">
                <Spinner animation="border" />
                <p className="mt-2">Loading courses...</p>
            </div>
        );
    }

    if (error) {
        return (
            <Alert variant="danger" className="text-center">
                {error}
            </Alert>
        );
    }

    return (
        <Row className="g-4">
            {courses.map((course) => (
                <Col md={6} lg={4} key={course.id}>
                    <CourseCard
                        id={course.id}
                        title={course.title}
                        description={course.description}
                    />
                </Col>
            ))}
        </Row>
    );
}

export default CoursesList;
