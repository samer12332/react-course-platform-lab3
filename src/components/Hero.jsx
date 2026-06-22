import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";

function Hero() {
    return (
        <section className="bg-dark text-light border border-light text-center py-5 my-5">
            <Container>
                <h1 className="mb-4">Learn React The Right Way</h1>

                <p className="mb-4">Build Modern User Interfaces with React</p>

                <Button variant="outline-light">Start Learning</Button>
            </Container>
        </section>
    );
}

export default Hero;
