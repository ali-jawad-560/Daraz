import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

function Header() {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");
    const [cartCount, setCartCount] = useState(0); // 1. Add cart count state

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/search?search=${encodeURIComponent(searchTerm)}`);
        }
    };
    
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get("search") || "";

    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");
    const user = userStr ? JSON.parse(userStr) : null;
    const userType = user?.userType || localStorage.getItem("userType");

    // 2. Fetch cart data and compute total quantity purely on the frontend
    const fetchCartCount = () => {
        if (!token || userType !== "buyer") return;

        fetch("http://127.0.0.1:8000/api/cart", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Accept": "application/json"
            }
        })
            .then((response) => response.json())
            .then((data) => {
                if (data && Array.isArray(data.cartItems)) {
                    // Compute count on frontend using reduce
                    const totalCount = data.cartItems.reduce((sum, item) => sum + item.quantity, 0);
                    setCartCount(totalCount);
                }
            })
            .catch((error) => console.error("Error fetching cart count:", error));
    };

    useEffect(() => {
        fetchCartCount();
    }, [token, userType]);

    const handleLogout = async (e) => {
        e.preventDefault();
        try {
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
            localStorage.removeItem("token");
            localStorage.removeItem("userType");
            localStorage.removeItem("user");
            navigate("/auth");
        }
    };

    const getProfileRoute = () => {
        if (!user || !user.name) return "/";
        const encodedName = encodeURIComponent(user.name);
        
        if (userType === "admin") return `/admin/${encodedName}`;
        if (userType === "seller") return `/seller/${encodedName}`;
        if (userType === "buyer") return `/buyer/${encodedName}`;
        return "/";
    };

    
    return (
        <>
            <div className="container-fluid" style={{ backgroundColor: "grey" }}>
                <header className="d-flex flex-wrap justify-content-center py-3 border-bottom">
                    <Link
                        to={'/'}
                        className="d-flex align-items-center mb-3 mb-md-0 me-md-auto link-body-emphasis text-decoration-none"
                    >
                        <span className="fs-4" style={{ color: "whitesmoke" }}>Daraz</span>
                    </Link>

                    <form onSubmit={handleSearchSubmit} className="d-flex" role="search">
                        <input 
                            className="form-control me-2" 
                            type="search" 
                            name="search" 
                            placeholder="Search" 
                            aria-label="Search" 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </form>

                    <ul className="nav nav-pills align-items-center">
                        <li className="nav-item">
                            <Link to={'/'} className="nav-link" aria-current="page" style={{ color: "whitesmoke" }}>Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link to={'/about'} className="nav-link" style={{ color: "whitesmoke" }}>About</Link>
                        </li>
                        <li className="nav-item">
                            <Link to={'/products'} className="nav-link" style={{ color: "whitesmoke" }}>Products</Link>
                        </li>

                        {token ? (
                            <>
                            {userType === 'buyer' && (
                                <li className="nav-item" style={{paddingTop: "4px"}}>
                                    <Link to="/cart" className="nav-link" style={{color: "whitesmoke"}}>
                                        <i className="bi bi-cart position-relative">
                                            {cartCount > 0 && (
                                                <span 
                                                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary"
                                                    style={{ fontSize: "0.6rem" }}
                                                >
                                                    {cartCount}
                                                </span>
                                            )}
                                        </i>
                                    </Link>
                                </li>
                            )}
                            <li className="nav-item dropdown text-end mt-2 mb-2">
                                <a
                                    href="#dropdown"
                                    className="d-block link-body-emphasis text-decoration-none dropdown-toggle"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    <i className="bi bi-person" style={{ color: "whitesmoke" }}></i>
                                </a>
                                <ul className="dropdown-menu dropdown-menu-end text-small mt-2 shadow">
                                    <li>
                                        <Link className="dropdown-item" to={getProfileRoute()}>
                                            Profile
                                        </Link>
                                    </li>
                                    <li>
                                        <hr className="dropdown-divider" />
                                    </li>
                                    <li>
                                        <button className="dropdown-item" onClick={handleLogout}>
                                            Logout
                                        </button>
                                    </li>
                                </ul>
                            </li>
                            </>
                        ) : (
                            <li className="nav-item">
                                <Link to={'/auth'} className="nav-link" style={{ color: "whitesmoke" }}>Login</Link>
                            </li>
                        )}
                    </ul>
                </header>
            </div>
        </>
    );
}

export default Header;