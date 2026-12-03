import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

// Initialize Stripe with your public key from .env (Vite uses VITE_ prefix)
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_KEY);

function CheckoutForm() {
    const stripe = useStripe();
    const elements = useElements();
    const navigate = useNavigate();

    const [summary, setSummary] = useState({ totalAmount: 0, shippingAmount: 0, netTotal: 0 });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("token");
        // Fetch order summary totals from Laravel backend
        fetch("http://127.0.0.1:8000/api/payment-details", {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Accept": "application/json"
            }
        })
            .then(res => res.json())
            .then(data => setSummary(data))
            .catch(err => console.error("Error loading summary:", err));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!stripe || !elements) return;

        setLoading(true);
        setError(null);

        // 1. Create Payment Method via Stripe.js
        const cardElement = elements.getElement(CardElement);
        const { paymentMethod, error: stripeError } = await stripe.createPaymentMethod({
            type: 'card',
            card: cardElement,
        });

        if (stripeError) {
            setError(stripeError.message);
            setLoading(false);
            return;
        }

        // 2. Send PaymentMethod ID to Laravel Backend
        const token = localStorage.getItem("token");
        try {
            const response = await fetch("http://127.0.0.1:8000/api/process-payment", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json"
                },
                body: JSON.stringify({ paymentMethod: paymentMethod.id })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Payment failed");
            }

            alert("Payment successful!");
            window.location.reload("/payment");

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="row justify-content-center align-items-center mt-5 w-100">
            <div className="card" style={{ width: "50%" }}>
                <div className="card-body">
                    {error && <div className="alert alert-danger">{error}</div>}

                    <div className="p-3 bg-light bg-opacity-10">
                        <h6 className="card-title mb-3">Order Summary</h6>

                        <div className="d-flex justify-content-between mb-1 small">
                            <span>Subtotal</span>
                            <span>${summary.totalAmount}</span>
                        </div>

                        <div className="d-flex justify-content-between mb-1 small">
                            <span>Shipping</span>
                            <span>${summary.shippingAmount}</span>
                        </div>

                        <hr />

                        <div className="d-flex justify-content-between mb-3 small">
                            <span>TOTAL</span>
                            <strong>${summary.netTotal}</strong>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="form-control p-3 mb-3" style={{ background: "#fff" }}>
                                <CardElement options={{ style: { base: { fontSize: '16px' } } }} />
                            </div>

                            <button className="btn btn-primary w-100 mt-2" type="submit" disabled={!stripe || loading}>
                                {loading ? "Processing..." : "Pay"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Payment() {
    return (
        <>
            <Header />
            <Elements stripe={stripePromise}>
                <CheckoutForm />
            </Elements>
            <Footer />
        </>
    );
}

export default Payment;