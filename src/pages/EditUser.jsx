import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

function EditUser() {
    const { id } = useParams(); 
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        edit_user_name: "",
        edit_user_email: "",
        edit_user_type: "buyer",
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("token");
        fetch(`http://127.0.0.1:8000/api/users/${id}`, {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Accept": "application/json"
            }
        })
            .then((res) => {
                if (!res.ok) throw new Error("Failed to fetch user data");
                return res.json();
            })
            .then((data) => {
                setFormData({
                    edit_user_name: data.name,
                    edit_user_email: data.email,
                    edit_user_type: data.userType || "buyer",
                });
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setError("Could not load user details.");
                setLoading(false);
            });
    }, [id]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("token");

        try {
            const response = await fetch(`http://127.0.0.1:8000/api/users/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to update user");
            }

            alert("User updated successfully!");
            navigate("/dashboard-users"); 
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
                    <p>Loading user data...</p>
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
                    <Link to="/dashboard-users" className="btn btn-secondary">Back to Users</Link>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />
            <div className="container my-5">
                <h2>Edit User: {formData.edit_user_name}</h2>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="edit_user_name" className="form-label">User Name</label>
                        <input
                            type="text"
                            className="form-control"
                            name="edit_user_name"
                            value={formData.edit_user_name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="edit_user_email" className="form-label">Email</label>
                        <input
                            type="email"
                            className="form-control"
                            name="edit_user_email"
                            value={formData.edit_user_email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="edit_user_type" className="form-label">Type</label>
                        <select
                            className="form-select"
                            name="edit_user_type"
                            value={formData.edit_user_type}
                            onChange={handleChange}
                            required
                        >
                            <option value="buyer">Buyer</option>
                            <option value="seller">Seller</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>

                    <button type="submit" className="btn btn-success me-2">Update User</button>
                    <Link to="/dashboard-users" className="btn btn-secondary">Cancel</Link>
                </form>
            </div>
            <Footer />
        </>
    );
}

export default EditUser;