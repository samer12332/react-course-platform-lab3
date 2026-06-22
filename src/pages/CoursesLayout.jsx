import { NavLink, Outlet } from "react-router-dom";

function CoursesLayout() {
    return (
        <div>
            <h1 className="text-center mb-4">Courses</h1>

            <nav className="d-flex justify-content-center gap-3 mb-4">
                <NavLink
                    to="/courses"
                    end
                    className={({ isActive }) =>
                        isActive ? "btn btn-dark" : "btn btn-outline-dark"
                    }
                >
                    Courses List
                </NavLink>

                <NavLink
                    to="/courses/add"
                    className={({ isActive }) =>
                        isActive ? "btn btn-dark" : "btn btn-outline-dark"
                    }
                >
                    Add Course
                </NavLink>
            </nav>

            <Outlet />
        </div>
    );
}

export default CoursesLayout;
