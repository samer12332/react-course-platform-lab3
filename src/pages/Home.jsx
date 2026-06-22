import { Link } from "react-router-dom";
import { Button } from "react-bootstrap";

function Home() {
    return (
        <div className="text-center">
            <h1>Welcome to React Course Platform</h1>
            <p className="lead">
                Learn programming through our available courses.
            </p>

            <Button as={Link} to="/courses" variant="dark">
                View Courses
            </Button>
        </div>
    );
}

export default Home;
