import { Link, useNavigate } from "react-router-dom";

function Footer() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");
    const user = userStr ? JSON.parse(userStr) : null;
    const userType = user?.userType || localStorage.getItem("userType");

    const handleLogout = async () => {
        try {
            // Optional: Call backend logout route to revoke token from database
            await fetch("http://127.0.0.1:8000/api/logout", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json"
                }
            });
        } catch (err) {
            console.error("Logout error:", err);
        } finally {
            // Always clear local storage and redirect even if backend request fails
            localStorage.removeItem("token");
            navigate("/auth");
        }
    };

    const getProfileRoute = () => {
        if (userType === "admin") return "/dashboard";
        if (userType === "seller") return "/seller";
        if (userType === "buyer") return "/buyer";
        return "/"; // Fallback if userType is undefined
    };

    return (
        <>
            <div className="container">
                <footer className="py-3 my-4">
                    <ul className="nav justify-content-center border-bottom pb-3 mb-3">
                        <li className="nav-item"><Link to={'/'} className="nav-link px-2 text-body-secondary">Home</Link></li>
                        <li className="nav-item"><Link to={'/about'} className="nav-link px-2 text-body-secondary">About</Link></li>
                        <li className="nav-item"><Link to={'/products'} className="nav-link px-2 text-body-secondary">Products</Link></li>
                        {token ? (
                            <>
                                <li className="nav-item">
                                    <button
                                        onClick={handleLogout}
                                        className="nav-link btn btn-link px-2 text-body-secondary"
                                        style={{ color: "whitesmoke", textDecoration: "none" }}
                                    >
                                        Logout
                                    </button>
                                </li>
                                {userType === 'buyer' && (
                                    <li className="nav-item"><Link to={'/cart'} className="nav-link px-2 text-body-secondary">Cart</Link></li>

                                )}
                            </>
                        ) : (
                            <li className="nav-item"><Link to={'/auth'} className="nav-link px-2 text-body-secondary" style={{ textDecoration: "none" }}>Login</Link></li>
                        )}

                    </ul>
                    <p className="text-center text-body-secondary">© 2026 Company, Inc</p>
                </footer>
            </div>
        </>
    );
}

export default Footer;
