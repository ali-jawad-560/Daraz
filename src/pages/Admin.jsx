import Header from "../components/Header.jsx";
import Footer from '../components/Footer.jsx';
import { Link } from "react-router-dom";

function Admin() {
    return (
        <>
            <Header></Header>
            <div class="container">
                <h1>Welcome, Admin</h1>
                <p>See latest updates</p>
                <Link to={'/dashboard'} class="btn btn-warning">Dashboard</Link>
            </div>
            <Footer></Footer>
        </>
    )
}

export default Admin;