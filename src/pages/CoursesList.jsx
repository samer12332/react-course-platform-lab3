import { useEffect, useState } from "react";
import axios from "axios";
import { Row, Col, Spinner, Alert } from "react-bootstrap";
import CourseCard from "../components/CourseCard";

function CoursesList() {
    const [courses, setCourses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchCourses() {
            try {
                const response = await axios.get(
                    "https://jsonplaceholder.typicode.com/posts",
                );

                setCourses(response.data.slice(0, 10));
            } catch (error) {
                console.error("Axios error", error);
                if (error.response) {
                    setError(
                        `Failed to load courses. Status: ${error.response.status}`,
                    );
                } else if (error.request) {
                    setError(
                        "Failed to load courses. No response from server.",
                    );
                } else {
                    setError(`Failed to load courses. ${error.message}`);
                }
            } finally {
                setIsLoading(false);
            }
        }

        fetchCourses();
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
