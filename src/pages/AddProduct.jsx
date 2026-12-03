import Header from "../components/Header.jsx";
import Footer from '../components/Footer.jsx';
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function AddProduct() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        sellerProduct: "",
        sellerProductPrice: "",
        sellerProductImage: null,
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        if (e.target.type === "file") {
            setFormData({ ...formData, sellerProductImage: e.target.files[0] });
        } else {
            setFormData({ ...formData, [e.target.name]: e.target.value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const token = localStorage.getItem("token");
        const data = new FormData();
        data.append("sellerProduct", formData.sellerProduct);
        data.append("sellerProductPrice", formData.sellerProductPrice);
        if (formData.sellerProductImage) {
            data.append("sellerProductImage", formData.sellerProductImage);
        }

        try {
            const response = await fetch("http://127.0.0.1:8000/api/products", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json"
                },
                body: data
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to add product");
            }

            alert("Product added successfully!");
            navigate("/seller/add-product");

        } catch (err) {
            console.error("Error adding product:", err);
            setError(err.message);
        } finally {
            setLoading(false);
        }

        sellerProduct = "";
        sellerProductPrice = "";
        sellerProductImage = "";
    };

    const user = JSON.parse(localStorage.getItem("user"));

    return (
        <>
            <Header />

            <div className="container mt-4">
                <h1>Add New Product</h1>

                {error && <div className="alert alert-danger">{error}</div>}

                <form onSubmit={handleSubmit} encType="multipart/form-data">
                    <div className="mb-3">
                        <label htmlFor="sellerProduct" className="form-label">
                            Product name
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="sellerProduct"
                            name="sellerProduct"
                            value={formData.sellerProduct}
                            onChange={handleChange}
                            placeholder="Enter your product name"
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="sellerProductPrice" className="form-label">
                            Product price
                        </label>
                        <input
                            type="number"
                            className="form-control"
                            id="sellerProductPrice"
                            name="sellerProductPrice"
                            value={formData.sellerProductPrice}
                            onChange={handleChange}
                            placeholder="Enter your product price"
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="sellerProductImage" className="form-label">
                            Product image
                        </label>
                        <input
                            type="file"
                            accept=".jpg, .jpeg, .png"
                            className="form-control"
                            id="sellerProductImage"
                            name="sellerProductImage"
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button className="btn btn-danger mb-4" type="submit" disabled={loading}>
                        {loading ? "Adding Product..." : "Add Product"}
                    </button>
                </form>

                <Link to={`/seller/${user.name}`} className="btn btn-secondary">Return To Profile</Link>
            </div>

            <Footer />
        </>
    );
}

export default AddProduct;