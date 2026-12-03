import Header from "../components/Header.jsx";
import Footer from '../components/Footer.jsx';
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Seller() {
    const user = JSON.parse(localStorage.getItem("user")) || {};
    const [productCount, setProductCount] = useState(0);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) return;

        // Fetching from your existing endpoint which filters products by the logged-in seller
        fetch("http://127.0.0.1:8000/api/products", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Accept": "application/json"
            }
        })
            .then((res) => res.json())
            .then((data) => {
                // If data is an array, its length is the total products added by this specific seller
                if (Array.isArray(data)) {
                    setProductCount(data.length);
                }
            })
            .catch((err) => console.error("Error fetching product count:", err));
    }, []);

    return (
        <>
            <Header />
            <div className="container my-4">
                <h1>Welcome, {user.name || "Seller"}</h1>
                <p className="fw-bold">Total products added: {productCount}</p>
                <Link to={'/seller/add-product'} className="btn btn-info me-2">Add New Product</Link>
                <Link to={'/seller/sales'} className="btn btn-primary">Sales Records</Link>
            </div>
            <Footer />
        </>
    );
}

export default Seller;