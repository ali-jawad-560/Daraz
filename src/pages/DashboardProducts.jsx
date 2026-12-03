import Header from "../components/Header.jsx";
import Footer from '../components/Footer.jsx';
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function DashboardProducts() {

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

    const handleDelete = async (productId) => {
        if (!window.confirm("Are you sure you want to delete this product?")) return;

        const token = localStorage.getItem("token");
        try {
            const response = await fetch(`http://127.0.0.1:8000/api/product/delete/${productId}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json"
                }
            });

            if (!response.ok) {
                throw new Error("Failed to delete product");
            }

            fetchProducts(); // Refresh list after deletion
        } catch (err) {
            console.error("Error deleting product:", err);
            alert("Could not delete product.");
        }
    }

    return (
        <>
            <Header />

            <div class="container-fluid px-5 mt-4">
                <h1>Dashboard</h1>
                <h4>Products:</h4>
                <table class="table table-hover">
                    <thead>
                        <tr>
                            <th scope="col">ID</th>
                            <th scope="col">Name</th>
                            <th scope="col">Price</th>
                            <th scope="col">Image</th>
                            <th scope="col">Seller</th>
                            <th scope="col">Created</th>
                            <th scope="col">Last Updated</th>
                            <th scope="col">Edit</th>
                            <th scope="col">Remove</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((p) => (
                            <tr key={p.id}>
                                <th scope="row">{p.id}</th>
                                <td>{p.name}</td>
                                <td>{p.price}</td>
                                <td>
                                    {p.image?.startsWith("http")
                                        ? new URL(p.image).pathname
                                        : p.image}
                                </td>
                                <td>{p.seller_name}</td>
                                <td>{formatDate(p.created_at)}</td>
                                <td>{formatDate(p.updated_at)}</td>
                                <td>
                                    <Link to={`/product/edit/${p.id}`} className="btn btn-sm btn-success">Edit</Link>
                                </td>
                                <td><button className="btn btn-sm btn-danger" onClick={() => handleDelete(p.id)}>Delete</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <Link to={'/dashboard'} class="btn btn-secondary">Return to Dashboard</Link>
            </div>

            <Footer />
        </>
    )
}

export default DashboardProducts;