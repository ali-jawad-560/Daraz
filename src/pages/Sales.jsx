import Header from "../components/Header.jsx";
import Footer from '../components/Footer.jsx';
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Sales() {
    const [sales, setSales] = useState([]);

    useEffect(() => {
        const token = localStorage.getItem("token");

        fetch("http://127.0.0.1:8000/api/sales", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Accept": "application/json"
            }
        })
            .then((response) => response.json())
            .then((data) => {
                setSales(Array.isArray(data) ? data : []);
            })
            .catch((error) => console.error("Error fetching data:", error));
    }, []);

    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        return new Date(dateString).toLocaleString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit",
        });
    };

    const user = JSON.parse(localStorage.getItem("user"));

    return (
        <>
            <Header />

            <div className="container mt-4">
                <h1>Sales History</h1>
                <table className="table table-hover align-middle">
                    <thead>
                        <tr>
                            <th scope="col">Order Item ID</th>
                            <th scope="col">Seller Name</th>
                            <th scope="col">Product Name</th>
                            <th scope="col">Order ID</th>
                            <th scope="col">Quantity</th>
                            <th scope="col">Price At Purchase</th>
                            <th scope="col">Date</th>
                            <th scope="col">View</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sales.length > 0 ? (
                            sales.map((s) => (
                                <tr key={s.id}>
                                    <th scope="row">{s.id}</th>
                                    <td>{s.seller_name}</td>
                                    <td>{s.product_name}</td>
                                    <td>{s.order_id}</td>
                                    <td>{s.quantity}</td>
                                    <td>${Number(s.price_at_purchase).toFixed(2)}</td>
                                    <td>{formatDate(s.created_at)}</td>
                                    <td>
                                        <Link to={`/seller/sale/${s.order_id}`} className="btn btn-sm btn-info">View</Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="8" className="text-center">No sales history found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
                <Link to={`/seller/${user.name}`} className="btn btn-secondary">Return to Profile</Link>
            </div>
            <Footer />
        </>
    );
}

export default Sales;