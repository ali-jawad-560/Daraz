import Header from "../components/Header.jsx";
import Footer from '../components/Footer.jsx';
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function Order() {
    const { id } = useParams(); // Grabs order ID from URL /order/:id
    const [orderItems, setOrderItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");

        fetch(`http://127.0.0.1:8000/api/orders/${id}`, {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Accept": "application/json"
            }
        })
            .then((response) => response.json())
            .then((data) => {
                setOrderItems(Array.isArray(data) ? data : []);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
                setLoading(false);
            });
    }, [id]);

    return (
        <>
            <Header />

            <div className="container my-4">
                <h1>Order # {id}</h1>
                
                {loading ? (
                    <p>Loading order details...</p>
                ) : orderItems.length === 0 ? (
                    <p>No items found for this order.</p>
                ) : (
                    orderItems.map((o) => (
                        <div className="card mb-3 shadow-sm" key={o.id}>
                            <div className="card-body">
                                <h5 className="card-title">Item ID: <span>{o.id}</span></h5>
                                <p className="card-text"><strong>Product:</strong> {o.product_id}</p>
                                <p className="card-text"><strong>Seller:</strong> {o.seller_id}</p>
                                <p className="card-text"><strong>Quantity:</strong> {o.quantity}</p>
                                <p className="card-text"><strong>Price at Purchase:</strong> ${o.price_at_purchase}</p>
                                <p className="card-text"><strong>Subtotal:</strong> ${o.quantity * o.price_at_purchase}</p>
                            </div>
                        </div>
                    ))
                )}

                <Link to={'/orders'} className="btn btn-secondary mt-3">Back To Orders</Link>
            </div>

            <Footer />
        </>
    );
}

export default Order;