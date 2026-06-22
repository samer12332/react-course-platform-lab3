import { Link } from "react-router-dom";
import { Button } from "react-bootstrap";

function NotFound() {
    return (
        <div className="text-center">
            <h1>404 - Page Not Found</h1>

            <p className="lead">The page you are looking for does not exist.</p>

            <Button as={Link} to="/" variant="dark">
                Back Home
            </Button>
        </div>
    );
}

export default NotFound;
