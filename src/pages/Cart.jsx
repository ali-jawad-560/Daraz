import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Cart() {
    const [cartItems, setCartItems] = useState([]);
    const [totalAmount, setTotalAmount] = useState(0);
    const [loading, setLoading] = useState(true);

    const fetchCart = async () => {
        const token = localStorage.getItem("token");
        try {
            const response = await fetch("http://127.0.0.1:8000/api/cart", {
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json"
                }
            });
            const data = await response.json();
            if (response.ok) {
                setCartItems(data.cartItems);
                setTotalAmount(data.totalAmount);
            }
        } catch (err) {
            console.error("Error fetching cart:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const handleCartAction = async (endpoint, method = "POST") => {
        const token = localStorage.getItem("token");
        try {
            const response = await fetch(`http://127.0.0.1:8000/api${endpoint}`, {
                method: method,
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json"
                }
            });
            if (response.ok) {
                fetchCart(); // Refresh cart list and totals
            }
        } catch (err) {
            console.error("Error updating cart:", err);
        }
    };

    if (loading) {
        return (
            <>
                <Header />
                <div className="container mt-5 text-center">
                    <p>Loading cart...</p>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />

            <div className="container my-5">
                <h3>Your Cart ({cartItems.length})</h3>

                {cartItems.length === 0 ? (
                    <p>No items added yet.</p>
                ) : (
                    <>
                        <div className="row row-cols-1 row-cols-md-3 g-4">
                            {cartItems.map((item) => (
                                <div className="col" key={item.id}>
                                    <div className="card h-100 shadow-sm border-dark">
                                        {item.image && (
                                            <img
                                                src={item.image}
                                                className="card-img-top"
                                                alt={item.name}
                                                style={{ height: "200px", objectFit: "contain", marginTop: "20px" }}
                                            />
                                        )}
                                        <div className="card-body">
                                            <h5 className="card-title">{item.name}</h5>
                                            <p className="card-text">${item.price}</p>
                                            <p className="card-text">Quantity: {item.quantity}</p>
                                            <p className="card-text">Subtotal: ${item.subtotal}</p>

                                            <div className="d-flex align-items-center gap-2 mb-3">
                                                <button
                                                    onClick={() => handleCartAction(`/cart/increment/${item.id}`)}
                                                    className="btn btn-primary"
                                                >
                                                    +
                                                </button>
                                                <button
                                                    onClick={() => handleCartAction(`/cart/decrement/${item.id}`)}
                                                    className="btn btn-secondary"
                                                >
                                                    -
                                                </button>
                                            </div>

                                            <button
                                                onClick={() => handleCartAction(`/cart/remove/${item.id}`, "DELETE")}
                                                className="btn btn-danger"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="text-center mt-4 p-3 border rounded shadow-sm">
                            <h4>
                                Total Amount: <span className="text-success">${totalAmount}</span>
                            </h4>
                        </div>

                        <div className="text-center mt-4 d-flex justify-content-center">
                            <Link to="/payment" className="btn btn-info me-3 px-4" style={{ color: "black", textDecoration: "none" }}>
                                Pay
                            </Link>
                            <button
                                onClick={() => handleCartAction("/cart/clear", "DELETE")}
                                className="btn btn-warning"
                            >
                                Clear Cart
                            </button>
                        </div>
                    </>
                )}
            </div>

            <Footer />
        </>
    );
}

export default Cart;