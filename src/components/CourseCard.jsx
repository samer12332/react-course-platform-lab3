import { useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";

function CourseCard({ id, title, duration, description }) {
    const [isFavorite, setIsFavorite] = useState(false);

    function handleFavorite() {
        setIsFavorite(!isFavorite);
    }

    return (
        <Card className="bg-dark text-light border-light h-100">
            <Card.Body>
                <Card.Title>{title}</Card.Title>

                {duration && <Card.Text>Duration: {duration}</Card.Text>}

                {description && (
                    <Card.Text>Description: {description}</Card.Text>
                )}

                <div className="d-flex gap-2 flex-wrap">
                    <Button
                        as={Link}
                        to={`/courses/${id}`}
                        variant="outline-light"
                    >
                        View Details
                    </Button>

                    <Button onClick={handleFavorite} variant="light">
                        {isFavorite ? "Added To Favorite ❤" : "Add To Favorite"}
                    </Button>
                </div>
            </Card.Body>
        </Card>
    );
}

export default CourseCard;
