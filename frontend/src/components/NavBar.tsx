import logo from "../assets/images/logo.png";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import type { CartItem } from "../types/appTypes";

interface NavBarProps {
    cart?: CartItem[];
}

export default function NavBar({ cart = [] }: NavBarProps) {
    const {
        currentUser,
        isAuthenticated,
        handleLogout
    } = useAuth();

    const itemCount = cart.reduce(
        (total, item) => total + item.checkoutQuantity, 0
    );

    return (
        <nav className="NavBar">
            <div className="NavLogo">
                <Link to="/">
                    <img
                        src={logo}
                        alt="Thrift Happens Logo"
                    />
                </Link>
            </div>

            <h1>Thrift Happens</h1>
            <Link to="/browse">
                Browse inventory
            </Link>

            {!isAuthenticated && (
                <>
                    <Link to="/login">Login</Link>
                    <Link to="/register">Register</Link>
                </>
            )}
            {currentUser?.role === "customer" &&
                <Link to="/shop">Shop</Link>
            }
            {currentUser?.role === "customer" && (
                <div className="CartCounter">
                    <span>Cart Items: {itemCount}</span>
                </div>
            )}
            {currentUser?.role === "admin" &&
                <Link to="/admin">Inventory Config</Link>
            }
            {isAuthenticated && (
                <>
                    <span>Welcome {currentUser?.username}</span>
                    <button onClick={handleLogout}>Logout</button>
                </>
            )}
        </nav>
    );
}