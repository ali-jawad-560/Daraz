import Header from "../components/Header.jsx";
import Footer from '../components/Footer.jsx';
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Auth() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("login");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Login Form State
    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    });

    // Register Form State
    const [registerData, setRegisterData] = useState({
        name: "",
        email: "",
        userType: "buyer",
        password: "",
        confirmPassword: ""
    });

    // Handle Login Inputs
    const handleLoginChange = (e) => {
        setLoginData({ ...loginData, [e.target.id === "loginEmail" ? "email" : "password"]: e.target.value });
    };

    // Handle Register Inputs
    const handleRegisterChange = (e) => {
        const { id, value } = e.target;
        let fieldName = "";
        if (id === "name") fieldName = "name";
        if (id === "registerEmail") fieldName = "email";
        if (id === "registerUserType") fieldName = "userType";
        if (id === "registerPassword") fieldName = "password";
        if (id === "confirmPassword") fieldName = "confirmPassword";

        setRegisterData({ ...registerData, [fieldName]: value });
    };

    const redirectUserByType = (user) => {
    const userName = user?.name ? encodeURIComponent(user.name) : "profile";
    
    switch (user?.userType) {
        case "admin":
            navigate(`/admin/${userName}`);
            break;
        case "seller":
            navigate(`/seller/${userName}`);
            break;
        case "buyer":
        default:
            navigate(`/buyer/${userName}`);
            break;
    }
};

    // Submit Login to Laravel API
    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const response = await fetch("http://127.0.0.1:8000/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(loginData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Invalid login credentials");
            }

            // Store Token & User Data
            localStorage.setItem("token", data.access_token);
            localStorage.setItem("user", JSON.stringify(data.user));

            alert("Login successful!");

            // Redirect based on role returned from Laravel
            redirectUserByType(data.user);

        } catch (err) {
            console.error("Login error:", err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Submit Registration to Laravel API
    const handleRegisterSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        if (registerData.password !== registerData.confirmPassword) {
            setError("Passwords do not match");
            setLoading(false);
            return;
        }

        try {
            const response = await fetch("http://127.0.0.1:8000/api/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    name: registerData.name,
                    email: registerData.email,
                    userType: registerData.userType,
                    password: registerData.password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Registration failed");
            }

            // Store Token & User Data
            localStorage.setItem("token", data.access_token);
            localStorage.setItem("user", JSON.stringify(data.user));

            alert("Account created successfully!");

            // Redirect based on selected role
            window.location.reload("/auth");

        } catch (err) {
            console.error("Signup error:", err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Header />
            <div className="container">
                <div className="row justify-content-center align-items-center min-vh-100">
                    <div className="col-12 col-sm-10 col-md-8 col-lg-6">
                        <div className="card shadow border-0">
                            <div className="card-body p-4">
                                <h2 className="text-center mb-4">Daraz</h2>

                                {error && <div className="alert alert-danger">{error}</div>}

                                {/* Tabs Navigation */}
                                <ul className="nav nav-pills nav-fill mb-4">
                                    <li className="nav-item">
                                        <button
                                            className={`nav-link ${activeTab === "login" ? "active" : ""}`}
                                            onClick={() => { setActiveTab("login"); setError(null); }}
                                            type="button"
                                        >
                                            Login
                                        </button>
                                    </li>
                                    <li className="nav-item">
                                        <button
                                            className={`nav-link ${activeTab === "signup" ? "active" : ""}`}
                                            onClick={() => { setActiveTab("signup"); setError(null); }}
                                            type="button"
                                        >
                                            Sign Up
                                        </button>
                                    </li>
                                </ul>

                                <div className="tab-content">
                                    {/* ================= LOGIN ================= */}
                                    {activeTab === "login" && (
                                        <div className="tab-pane fade show active">
                                            <form onSubmit={handleLoginSubmit}>
                                                <div className="mb-3">
                                                    <label htmlFor="loginEmail" className="form-label">Email</label>
                                                    <input
                                                        type="email"
                                                        className="form-control"
                                                        id="loginEmail"
                                                        placeholder="Enter your email"
                                                        value={loginData.email}
                                                        onChange={handleLoginChange}
                                                        required
                                                    />
                                                </div>

                                                <div className="mb-3">
                                                    <label htmlFor="loginPassword" className="form-label">Password</label>
                                                    <input
                                                        type="password"
                                                        className="form-control"
                                                        id="loginPassword"
                                                        placeholder="Enter your password"
                                                        value={loginData.password}
                                                        onChange={handleLoginChange}
                                                        required
                                                    />
                                                </div>

                                                <div className="d-grid">
                                                    <button type="submit" className="btn btn-primary" disabled={loading}>
                                                        {loading ? "Logging in..." : "Login"}
                                                    </button>
                                                </div>
                                            </form>
                                        </div>
                                    )}

                                    {/* ================= SIGN UP ================= */}
                                    {activeTab === "signup" && (
                                        <div className="tab-pane fade show active">
                                            <form onSubmit={handleRegisterSubmit}>
                                                <div className="mb-3">
                                                    <label htmlFor="name" className="form-label">Name</label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        id="name"
                                                        placeholder="Enter your name"
                                                        value={registerData.name}
                                                        onChange={handleRegisterChange}
                                                        required
                                                    />
                                                </div>

                                                <div className="mb-3">
                                                    <label htmlFor="registerEmail" className="form-label">Email</label>
                                                    <input
                                                        type="email"
                                                        className="form-control"
                                                        id="registerEmail"
                                                        placeholder="Enter your email"
                                                        value={registerData.email}
                                                        onChange={handleRegisterChange}
                                                        required
                                                    />
                                                </div>

                                                <div className="mb-3">
                                                    <label htmlFor="registerUserType" className="form-label">Select Role</label>
                                                    <select
                                                        id="registerUserType"
                                                        className="form-select"
                                                        value={registerData.userType}
                                                        onChange={handleRegisterChange}
                                                    >
                                                        <option value="buyer">Buyer</option>
                                                        <option value="seller">Seller</option>
                                                    </select>
                                                </div>

                                                <div className="mb-3">
                                                    <label htmlFor="registerPassword" className="form-label">Password</label>
                                                    <input
                                                        type="password"
                                                        className="form-control"
                                                        id="registerPassword"
                                                        placeholder="Create a password"
                                                        value={registerData.password}
                                                        onChange={handleRegisterChange}
                                                        required
                                                    />
                                                </div>

                                                <div className="mb-3">
                                                    <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                                                    <input
                                                        type="password"
                                                        className="form-control"
                                                        id="confirmPassword"
                                                        placeholder="Confirm your password"
                                                        value={registerData.confirmPassword}
                                                        onChange={handleRegisterChange}
                                                        required
                                                    />
                                                </div>

                                                <div className="d-grid">
                                                    <button type="submit" className="btn btn-success" disabled={loading}>
                                                        {loading ? "Creating Account..." : "Create Account"}
                                                    </button>
                                                </div>
                                            </form>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default Auth;