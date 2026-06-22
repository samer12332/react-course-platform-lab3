import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function Layout() {
    return (
        <div className="min-vh-100 d-flex flex-column">
            <Header />

            <main className="container my-5 flex-grow-1">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}

export default Layout;
