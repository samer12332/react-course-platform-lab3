import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Alert, Button, Form } from "react-bootstrap";
import { addCourse } from "../services/courseService";

function AddCourse() {
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm();

    async function onSubmit(data) {
        setSuccessMessage("");
        setErrorMessage("");

        try {
            const createdCourse = await addCourse(data);

            setSuccessMessage("Course added successfully.");
            reset();

            navigate(`/courses/${createdCourse.id}`, {
                state: {
                    course: createdCourse,
                },
            });
        } catch (error) {
            console.error(error);
            setErrorMessage("Failed to add course.");
        }
    }

    return (
        <div>
            <h2 className="text-center mb-4">Add Course</h2>

            {successMessage && (
                <Alert variant="success" className="text-center">
                    {successMessage}
                </Alert>
            )}

            {errorMessage && (
                <Alert variant="danger" className="text-center">
                    {errorMessage}
                </Alert>
            )}

            <Form onSubmit={handleSubmit(onSubmit)}>
                <Form.Group className="mb-3">
                    <Form.Label>Title</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter course title"
                        {...register("title", {
                            required: "Title is required.",
                            minLength: {
                                value: 3,
                                message: "Title must be at least 3 characters.",
                            },
                        })}
                    />
                    {errors.title && (
                        <p className="text-danger mt-1">
                            {errors.title.message}
                        </p>
                    )}
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Duration</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Example: 12h"
                        {...register("duration", {
                            required: "Duration is required.",
                        })}
                    />
                    {errors.duration && (
                        <p className="text-danger mt-1">
                            {errors.duration.message}
                        </p>
                    )}
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Instructor</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter instructor name"
                        {...register("instructor", {
                            required: "Instructor is required.",
                            minLength: {
                                value: 3,
                                message:
                                    "Instructor must be at least 3 characters.",
                            },
                        })}
                    />
                    {errors.instructor && (
                        <p className="text-danger mt-1">
                            {errors.instructor.message}
                        </p>
                    )}
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Description</Form.Label>
                    <Form.Control
                        as="textarea"
                        rows={4}
                        placeholder="Enter course description"
                        {...register("description", {
                            required: "Description is required.",
                            minLength: {
                                value: 10,
                                message:
                                    "Description must be at least 10 characters.",
                            },
                        })}
                    />
                    {errors.description && (
                        <p className="text-danger mt-1">
                            {errors.description.message}
                        </p>
                    )}
                </Form.Group>

                <Button type="submit" variant="dark" disabled={isSubmitting}>
                    {isSubmitting ? "Adding..." : "Add Course"}
                </Button>
            </Form>
        </div>
    );
}

export default AddCourse;
