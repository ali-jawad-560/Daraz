import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";

function ProductCard() {
    const [loadingId, setLoadingId] = useState(null);

    const [products, setProducts] = useState([]);
    const fetchProducts = () => {
        const token = localStorage.getItem("token");

        fetch("http://127.0.0.1:8000/api/products", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Accept": "application/json"
            }
        })
            .then((response) => response.json())
            .then((data) => {
                setProducts(Array.isArray(data) ? data : []);
            })
            .catch((error) => console.error("Error fetching data:", error));
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const addToCart = async (productId) => {
        const token = localStorage.getItem("token");
        setLoadingId(productId);

        try {
            const response = await fetch(`http://127.0.0.1:8000/api/cart/add/${productId}`, {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                }
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to add to cart");
            }

            alert("Product added to cart!");
        } catch (error) {
            console.error("Error adding to cart:", error);
            alert(error.message);
        } finally {
            setLoadingId(null);
        }
    };
    const token = localStorage.getItem("token");
    const deleteProduct = async (productId) => {

        setLoadingId(productId);

        try {
            const response = await fetch(`http://127.0.0.1:8000/api/product/delete/${productId}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                }
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to delete product");
            }

            alert("Product Deleted Successfully!");
            fetchProducts();
        } catch (error) {
            console.error("Error deleting product:", error);
            alert(error.message);
        } finally {
            setLoadingId(null);
        }
    };

    const userStr = localStorage.getItem("user");
    const user = userStr ? JSON.parse(userStr) : null;
    const userType = user?.userType || localStorage.getItem("userType");
    return (
        <div className="container my-4">
            <div className="row row-cols-1 row-cols-md-3 g-4">
                {products.map((p) => (
                    <div className="col" key={p.id}>
                        <div className="card h-100 shadow-sm">
                            <img
                                src={
                                    p.image
                                        ? (p.image.startsWith("http") ? p.image : `http://127.0.0.1:8000/storage/${p.image}`)
                                        : ""
                                }
                                className="card-img-top"
                                alt={p.name}
                            />
                            <div className="card-body">
                                <h5 className="card-title">{p.name}</h5>
                                <p className="card-text">${p.price}</p>
                                <p className="card-text">{p.seller_name}</p>
                                <div className="mb-2">
                                    {p.seller_name === 'DGN' && (
                                        <>
                                            <i className="bi bi-star-fill" style={{ color: "yellow" }}></i>
                                            <i className="bi bi-star-fill" style={{ color: "yellow" }}></i>
                                            <i className="bi bi-star-fill" style={{ color: "yellow" }}></i>
                                            <i className="bi bi-star-fill" style={{ color: "yellow" }}></i>
                                            <i className="bi bi-star" style={{ color: "yellow" }}></i>
                                        </>
                                    )}
                                    {p.seller_name === 'SparkTech' && (
                                        <>
                                            <i className="bi bi-star-fill" style={{ color: "yellow" }}></i>
                                            <i className="bi bi-star-fill" style={{ color: "yellow" }}></i>
                                            <i className="bi bi-star-fill" style={{ color: "yellow" }}></i>
                                            <i className="bi bi-star-fill" style={{ color: "yellow" }}></i>
                                            <i className="bi bi-star-fill" style={{ color: "yellow" }}></i>
                                        </>
                                    )}
                                </div>


                                {token ? (
                                    <>
                                        {userType === "buyer" && (
                                            <button
                                                type="button"
                                                className="btn btn-success"
                                                onClick={() => addToCart(p.id)}
                                                disabled={loadingId === p.id}
                                            >
                                                {loadingId === p.id ? "Adding..." : "Add to Cart"}
                                            </button>
                                        )}

                                        {(userType === "seller" || userType === "admin") && (
                                            <>
                                                <Link
                                                    to={`/product/edit/${p.id}`}
                                                    className="btn btn-success"
                                                >
                                                    Edit Product
                                                </Link>
                                                <br />
                                                <button
                                                    className="btn btn-danger mt-2"
                                                    onClick={() => deleteProduct(p.id)}
                                                    disabled={loadingId === p.id}
                                                >
                                                    {loadingId === p.id ? "Deleting..." : "Delete Product"}
                                                </button>
                                            </>
                                        )}
                                    </>
                                ) : (
                                    <Link to={'/auth'} className="btn btn-success">
                                        Add to Cart
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductCard;