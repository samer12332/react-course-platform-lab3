import apiClient from "../api/apiClient";

export async function getCourses() {
    const response = await apiClient.get("/posts");
    return response.data.slice(0, 10);
}

export async function getCourseById(id) {
    const response = await apiClient.get(`/posts/${id}`);
    return response.data;
}

export async function addCourse(courseData) {
    const response = await apiClient.post("/posts", {
        title: courseData.title,
        duration: courseData.duration,
        instructor: courseData.instructor,
        body: courseData.description,
    });

    return response.data;
}
