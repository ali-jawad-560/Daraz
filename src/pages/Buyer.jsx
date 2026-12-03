import Header from "../components/Header.jsx";
import Footer from '../components/Footer.jsx';
import { Link } from "react-router-dom";

function Buyer() {

    const user = JSON.parse(localStorage.getItem("user"));

    return (
        <>
            <Header></Header>
            <div class="container">
                <h1>Welcome, {user.name}</h1>
                <p>Everything of your need</p>
                <p>Shop now</p>
                <Link to={'/products'} class="btn btn-info">Go to Products page</Link><br />
                <Link to={'/orders'} class="btn btn-primary mt-3">Orders</Link>
            </div>
            <Footer></Footer>
        </>
    )
}

export default Buyer;