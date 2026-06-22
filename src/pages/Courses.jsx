import { useEffect, useState } from "react";
import { Row, Col, Container, Form, Alert, Button } from "react-bootstrap";
import CourseCard from "../components/CourseCard";

function Courses() {
    const [searchInput, setSearchInput] = useState("");
    const [searchTerm, setSearchTerm] = useState("");

    const courses = [
        { id: 1, title: "React Basics", duration: "12h" },
        { id: 2, title: "React Router", duration: "8h" },
        { id: 3, title: "React Hooks", duration: "10h" },
    ];

    useEffect(() => {
        console.log("Courses Page Mounted");

        return () => {
            console.log("Courses Page Unmounted");
        };
    }, []);

    useEffect(() => {
        console.log("Current search term: ", searchTerm);
    }, [searchTerm]);

    function handleSearch(event) {
        event.preventDefault();
        setSearchTerm(searchInput);
    }

    const filteredCourses = courses.filter((course) =>
        course.title.toLowerCase().includes(searchTerm.trim().toLowerCase()),
    );

    return (
        <Container>
            <h1 className="text-center mb-4">Courses</h1>

            <Form onSubmit={handleSearch} className="mb-4">
                <div className="d-flex gap-2">
                    <Form.Control
                        type="text"
                        placeholder="Search courses..."
                        value={searchInput}
                        onChange={(event) => setSearchInput(event.target.value)}
                    />

                    <Button type="submit" variant="dark">
                        Search
                    </Button>
                </div>
            </Form>

            {filteredCourses.length === 0 ? (
                <Alert variant="warning" className="text-center">
                    No courses found.
                </Alert>
            ) : (
                <Row className="g-4">
                    {filteredCourses.map((course) => (
                        <Col md={4} key={course.id}>
                            <CourseCard
                                id={course.id}
                                title={course.title}
                                duration={course.duration}
                            />
                        </Col>
                    ))}
                </Row>
            )}
        </Container>
    );
}

export default Courses;
