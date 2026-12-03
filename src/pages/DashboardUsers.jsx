import Header from "../components/Header.jsx";
import Footer from '../components/Footer.jsx';
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function DashboardUsers() {
    const [users, setUsers] = useState([]);

    const fetchUsers = () => {
        const token = localStorage.getItem("token");

        fetch("http://127.0.0.1:8000/api/users", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Accept": "application/json"
            }
        })
            .then((response) => response.json())
            .then((data) => {
                setUsers(Array.isArray(data) ? data : []);
            })
            .catch((error) => console.error("Error fetching data:", error));
    };

    useEffect(() => {
        fetchUsers();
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

    const handleStatusToggle = async (userId) => {
        const token = localStorage.getItem("token");
        try {
            const response = await fetch(`http://127.0.0.1:8000/api/users/${userId}/toggle-status`, {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                }
            });

            if (!response.ok) {
                throw new Error("Failed to update status");
            }

            fetchUsers();
        } catch (err) {
            console.error("Error toggling status:", err);
            alert("Could not update status.");
        }
    };

    // --- Delete User Function ---
    const handleDelete = async (userId) => {
        if (!window.confirm("Are you sure you want to delete this user?")) return;

        const token = localStorage.getItem("token");
        try {
            const response = await fetch(`http://127.0.0.1:8000/api/users/${userId}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json"
                }
            });

            if (!response.ok) {
                throw new Error("Failed to delete user");
            }

            fetchUsers(); // Refresh list after deletion
        } catch (err) {
            console.error("Error deleting user:", err);
            alert("Could not delete user.");
        }
    };

    return (
        <>
            <Header />
            <div className="container mt-4">
                <h1>Dashboard</h1>
                <h4>Users:</h4>
                <table className="table table-hover">
                    <thead>
                        <tr>
                            <th scope="col">ID</th>
                            <th scope="col">Name</th>
                            <th scope="col">Email</th>
                            <th scope="col">Type</th>
                            <th scope="col">Status</th>
                            <th scope="col">Toggle</th>
                            <th scope="col">Created</th>
                            <th scope="col">Last Updated</th>
                            <th scope="col">Edit</th>
                            <th scope="col">Remove</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((u) => (
                            <tr key={u.id}>
                                <th scope="row">{u.id}</th>
                                <td>{u.name}</td>
                                <td>{u.email}</td>
                                <td>{u.userType}</td>
                                <td>{u.status}</td>
                                <td>
                                    <div className="form-check form-switch d-flex align-items-center gap-2">
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            role="switch"
                                            id={`switch-${u.id}`}
                                            checked={u.status ? true : false}
                                            onChange={() => handleStatusToggle(u.id)}
                                        />
                                    </div>
                                </td>
                                <td>{formatDate(u.created_at)}</td>
                                <td>{formatDate(u.updated_at)}</td>
                                <td>
                                    <Link to={`/user/edit/${u.id}`} className="btn btn-success">Edit</Link>
                                </td>
                                <td>
                                    <button
                                        className="btn btn-danger"
                                        onClick={() => handleDelete(u.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <Link to={'/dashboard'} className="btn btn-secondary">Return to Dashboard</Link>
            </div>
            <Footer />
        </>
    );
}

export default DashboardUsers;