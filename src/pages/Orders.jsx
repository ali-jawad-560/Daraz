import Header from "../components/Header.jsx";
import Footer from '../components/Footer.jsx';
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Orders() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const token = localStorage.getItem("token");

        fetch("http://127.0.0.1:8000/api/orders", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Accept": "application/json"
            }
        })
            .then((response) => response.json())
            .then((data) => {
                // Ensure data is an array before setting state
                setOrders(Array.isArray(data) ? data : []);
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
                <h1>Order History</h1>
                <table className="table table-hover">
                    <thead>
                        <tr>
                            <th scope="col">Order ID</th>
                            <th scope="col">User</th>
                            <th scope="col">Total Amount</th>
                            <th scope="col">Shipping Amount</th>
                            <th scope="col">Payment Status</th>
                            <th scope="col">Date</th>
                            <th scope="col">View</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((o) => (
                            <tr key={o.id}>
                                <th scope="row">{o.id}</th>
                                <td>{o.buyer_id}</td>
                                <td>{o.total_amount}</td>
                                <td>{o.shipping_amount}</td>
                                <td>{o.payment_status}</td>
                                <td>{formatDate(o.created_at)}</td>
                                <td>
                                    <Link to={`/order/${o.id}`} className="btn btn-success">View</Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <Link to={`/buyer/${user.name}`}  className="btn btn-secondary">Return to Profile</Link>
            </div>

            <Footer />
        </>
    );
}

export default Orders;