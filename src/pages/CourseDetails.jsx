import { useEffect, useState } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import { Alert, Button, Card, Spinner } from "react-bootstrap";
import { getCourseById } from "../services/courseService";

function CourseDetails() {
    const { id } = useParams();
    const location = useLocation();

    const courseFromState = location.state?.course;

    const [course, setCourse] = useState(courseFromState || null);
    const [isLoading, setIsLoading] = useState(!courseFromState);
    const [error, setError] = useState("");

    useEffect(() => {
        if (courseFromState) {
            return;
        }

        let isMounted = true;

        async function loadCourseDetails() {
            try {
                const courseData = await getCourseById(id);
                if (isMounted) {
                    setCourse(courseData);
                }
            } catch (error) {
                console.error(error);
                if (isMounted) {
                    setError("Failed to load course details.");
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        loadCourseDetails();

        return () => {
            isMounted = false;
        };
    }, [id, courseFromState]);

    if (isLoading) {
        return (
            <div className="text-center">
                <Spinner animation="border" />
                <p className="mt-2">Loading course details...</p>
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
        <Card className="bg-dark text-light border-light">
            <Card.Body>
                <Card.Title>{course.title}</Card.Title>

                {course.duration && <Card.Text>{course.duration} </Card.Text>}

                {course.instructor && (
                    <Card.Text>{course.instructor} </Card.Text>
                )}

                <Card.Text>{course.body} </Card.Text>

                <Button as={Link} to="/courses" variant="outline-light">
                    Back to courses
                </Button>
            </Card.Body>
        </Card>
    );
}

export default CourseDetails;
