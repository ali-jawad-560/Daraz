import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

function EditProduct() {
    const { name, productId } = useParams(); // Destructure both parameters matching the route path
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        sellerProduct: "",
        sellerProductPrice: "",
        sellerProductImage: null,
    });

    const [currentImage, setCurrentImage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch existing product data using both parameters
    useEffect(() => {
        const token = localStorage.getItem("token");
        fetch(`http://127.0.0.1:8000/api/product/edit/${productId}`, {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Accept": "application/json"
            }
        })
            .then((res) => {
                if (!res.ok) throw new Error("Failed to fetch product data");
                return res.json();
            })
            .then((data) => {
                setFormData({
                    sellerProduct: data.name || "",
                    sellerProductPrice: data.price || "",
                    sellerProductImage: null,
                });
                setCurrentImage(data.image ? `http://127.0.0.1:8000/storage/${data.image}` : null);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setError("Could not load product details.");
                setLoading(false);
            });
    }, [name, productId]);

    const handleChange = (e) => {
        if (e.target.name === "sellerProductImage") {
            setFormData({ ...formData, sellerProductImage: e.target.files[0] });
        } else {
            setFormData({ ...formData, [e.target.name]: e.target.value });
        }
    };

    const userStr = localStorage.getItem("user");
    const user = userStr ? JSON.parse(userStr) : null;
    const userType = user?.userType || localStorage.getItem("userType");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("token");

        const data = new FormData();
        data.append("sellerProduct", formData.sellerProduct);
        data.append("sellerProductPrice", formData.sellerProductPrice);
        if (formData.sellerProductImage) {
            data.append("sellerProductImage", formData.sellerProductImage);
        }

        try {
            const response = await fetch(`http://127.0.0.1:8000/api/product/update/${productId}`, {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json"
                },
                body: data
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to update product");
            }

            alert("Product updated successfully!");

            // Check user role to determine where to redirect
            // Or pull from your Auth context/state

            if (userType === "admin") {
                navigate("/dashboard-products");
            } else {
                navigate(`/products`);
            }

        } catch (err) {
            console.error("Update error:", err);
            alert(err.message);
        }
    };

    if (loading) {
        return (
            <>
                <Header />
                <div className="container mt-5 text-center">
                    <p>Loading product data...</p>
                </div>
                <Footer />
            </>
        );
    }

    if (error) {
        return (
            <>
                <Header />
                <div className="container mt-5 text-center text-danger">
                    <p>{error}</p>
                    <Link to={`/seller/${name}`} className="btn btn-secondary">Back to Profile</Link>
                </div>
                <Footer />
            </>
        );
    }

    const username = JSON.parse(localStorage.getItem("user"));

    return (
        <>
            <Header />
            <div className="container my-5">
                <h2>Edit Product: {formData.sellerProduct}</h2>

                <form onSubmit={handleSubmit} encType="multipart/form-data">
                    <div className="mb-3">
                        <label htmlFor="sellerProduct" className="form-label">Product Name</label>
                        <input
                            type="text"
                            className="form-control"
                            name="sellerProduct"
                            value={formData.sellerProduct}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="sellerProductPrice" className="form-label">Price ($)</label>
                        <input
                            type="number"
                            step="0.01"
                            className="form-control"
                            name="sellerProductPrice"
                            value={formData.sellerProductPrice}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="sellerProductImage" className="form-label">Product Image</label>
                        {currentImage && (
                            <div className="mb-2">
                                <img src={currentImage} alt="Current product" style={{ width: "100px", height: "100px", objectFit: "cover" }} className="rounded border" />
                            </div>
                        )}
                        <input
                            type="file"
                            className="form-control"
                            name="sellerProductImage"
                            accept="image/png, image/jpeg, image/jpg"
                            onChange={handleChange}
                        />
                        <small className="text-muted">Leave blank to keep the current image.</small>
                    </div>

                    <button type="submit" className="btn btn-success me-2">Update Product</button>
                    {userType === 'seller' && (
                        <Link to={`/seller/${user.username}`} className="btn btn-secondary">Cancel</Link>

                    )}
                    {userType === 'admin' && (
                        <Link to={`/dashboard-products`} className="btn btn-secondary">Cancel</Link>

                    )}
                </form>
            </div>
            <Footer />
        </>
    );
}

export default EditProduct;