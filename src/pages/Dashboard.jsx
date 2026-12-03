import Header from "../components/Header.jsx";
import Footer from '../components/Footer.jsx';
import { Link } from "react-router-dom";

function Dashboard() {

    const user = JSON.parse(localStorage.getItem("user"));

    return (
        <>
            <Header></Header>
            <div className="container">
                <h1>Dashboard</h1>
                <p>Admin controls</p>
            </div>
            <div className="container">
                <Link to={'/dashboard-users'} className="btn btn-info" style={{ marginRight: '10px' }}>Users</Link>
                <Link to={'/dashboard-products'} className="btn btn-info" style={{ marginRight: '10px' }}>Products</Link>
                <Link to={'/dashboard-sales'} className="btn btn-info">Sales</Link>
                <br />
                <Link to={`/admin/${user.name}`} className="btn btn-secondary mt-3">Back To Profile</Link>
            </div>
            <Footer></Footer>
        </>
    )
}

export default Dashboard;