import Header from "../components/Header.jsx";
import Footer from '../components/Footer.jsx';
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function DashboardSale() {
    const { id: orderId } = useParams();
    const [soldItems, setSoldItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("token");

        fetch(`http://127.0.0.1:8000/api/sale/${orderId}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Accept": "application/json"
            }
        })
            .then((response) => {
                if (!response.ok) throw new Error("Failed to fetch sale record details");
                return response.json();
            })
            .then((data) => {
                setSoldItems(Array.isArray(data) ? data : []);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching sale data:", err);
                setError("Could not load sale record.");
                setLoading(false);
            });
    }, [orderId]);

    if (loading) {
        return (
            <>
                <Header />
                <div className="container my-5 text-center">
                    <p>Loading sale record...</p>
                </div>
                <Footer />
            </>
        );
    }

    if (error) {
        return (
            <>
                <Header />
                <div className="container my-5 text-center text-danger">
                    <p>{error}</p>
                    <Link to="/seller" className="btn btn-secondary">Return to Profile</Link>
                </div>
                <Footer />
            </>
        );
    }

    const buyerName = soldItems.length > 0 ? soldItems[0].buyer_name : 'Unknown';

    return (
        <>
            <Header />

            <div className="container my-4">
                <h1>Sale Record</h1>
                <h2>Order #{orderId} Sold Items</h2>
                <p className="text-muted">
                    Buyer: <strong>{buyerName}</strong>
                </p>

                {soldItems.length > 0 ? (
                    soldItems.map((soldItem) => (
                        <div className="card mb-3 shadow-sm" key={soldItem.id}>
                            <div className="card-body">
                                <p className="card-title">
                                    <strong>Product: </strong>
                                    {soldItem.product_name}
                                </p>
                                <p className="card-text">
                                    <strong>Quantity Sold:</strong> {soldItem.quantity}
                                </p>
                                <p className="card-text">
                                    <strong>Unit Price:</strong> ${Number(soldItem.price_at_purchase).toFixed(2)}
                                </p>
                                <p className="card-text">
                                    <strong>Total Earnings:</strong> ${(soldItem.quantity * soldItem.price_at_purchase).toFixed(2)}
                                </p>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No items found for you in this order.</p>
                )}

                <Link to="/dashboard-sales" className="btn btn-secondary mt-3">
                    Return to Profile
                </Link>
            </div>

            <Footer />
        </>
    );
}

export default DashboardSale;