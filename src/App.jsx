import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Layout from "./components/Layout";

import Home from "./pages/Home";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

import CoursesLayout from "./pages/CoursesLayout";
import CoursesList from "./pages/CoursesList";
import CourseDetails from "./pages/CourseDetails";
import AddCourse from "./pages/AddCourse";

function App() {
    const location = useLocation();

    useEffect(() => {
        switch (true) {
            case location.pathname === "/":
                document.title = "Home | React Course Platform";
                break;

            case location.pathname === "/about":
                document.title = "About | React Course Platform";
                break;

            case location.pathname === "/courses":
                document.title = "Courses | React Course Platform";
                break;

            case location.pathname === "/courses/add":
                document.title = "Add Course | React Course Platform";
                break;

            case location.pathname.startsWith("/courses/"):
                document.title = "Course Details | React Course Platform";
                break;

            default:
                document.title = "404 | React Course Platform";
        }
    }, [location.pathname]);

    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="about" element={<About />} />

                <Route path="courses" element={<CoursesLayout />}>
                    <Route index element={<CoursesList />} />
                    <Route path="add" element={<AddCourse />} />
                    <Route path=":id" element={<CourseDetails />} />
                </Route>

                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
}

export default App;
