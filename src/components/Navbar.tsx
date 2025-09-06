import { Link } from "react-router-dom";

export const Navbar = () => {
    return (
        <nav style={{ 
        padding: "1rem",
        background: "#f0f0f0", 
        display: "flex",
        justifyContent: "flex-start",
        gap: "1.5rem"
        }}>
            <Link to="/">Home</Link>
            <Link to="/users" >users</Link>
            <Link to="/posts">Posts</Link>
        </nav>

    );
};