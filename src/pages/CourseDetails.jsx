import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { Alert, Button, Card, Spinner } from "react-bootstrap";

function CourseDetails() {
    const { id } = useParams();

    const [course, setCourse] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchCourseDetails() {
            try {
                const response = await axios.get(
                    `https://jsonplaceholder.typicode.com/posts/${id}`,
                );

                setCourse(response.data);
            } catch (error) {
                console.error("Axios error:", error);
                setError("Failed to load course details.");
            } finally {
                setIsLoading(false);
            }
        }

        fetchCourseDetails();
    }, [id]);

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

                <Card.Text>{course.body}</Card.Text>

                <Button as={Link} to="/courses" variant="outline-light">
                    Back to courses
                </Button>
            </Card.Body>
        </Card>
    );
}

export default CourseDetails;
