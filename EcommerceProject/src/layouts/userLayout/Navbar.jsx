import { FaBars, FaRegHeart, FaShoppingCart, FaSignOutAlt, FaTimes } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../../components/Logo";
import LinkItem from "../../components/ui/LinkItem";
import { useState } from "react";
import useAuth from "../../Auth/useAuth";
import AuthLink from "../../Auth/AuthLink";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { isLoggedIn, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout(); 
        setMenuOpen(false); 
        navigate("/login", { replace: true });
        console.log("logout success");
    };

    return (
        <div
            className="fixed top-0 left-0 w-full bg-white z-50 shadow-md mx-auto px-4 sm:px-4 lg:px-6 py-[24px] flex items-center justify-between border
             border-[#FFE5E5] backdrop-blur-md bg-opacity-90 font-header text-xl">
            {/* Logo */}
            <div className="flex space-x-[48px] font-langar">
                <Logo />
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center space-x-[40px] [font-family:var(--header-font)]">
                <LinkItem>home</LinkItem>
                <LinkItem>product</LinkItem>
                <LinkItem>about</LinkItem>
                <LinkItem>contact</LinkItem>
            </div>

            {/* Right Side (Icons + Auth) */}
            <div className="flex items-center space-x-[15px] [font-family:var(--header-font)]">
                {/* Wishlist */}
                <div className="hidden sm:flex">
                    <Link to="/Wishlist" className="transition duration-300">
                        <FaRegHeart size={25} className="text-[var(--MainColor)]" />
                    </Link>
                </div>

                {/* Auth Links */}
                <AuthLink isLoggedIn={isLoggedIn} handleLogout={handleLogout} />

                {/* Cart */}
                <div className="hidden sm:flex items-center space-x-[5px] capitalize cursor-pointer transition duration-200 hover:text-[var(--havericon)]">
                    <Link to="/CartPage" className="flex gap-1 transition duration-200 ">
                        <FaShoppingCart size={25} className="transition duration-200 text-[var(--MainColor)]" />
                        cart
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden flex items-center">
                    <button type="button" onClick={() => setMenuOpen(!menuOpen)}>
                        {menuOpen ? <FaTimes size={25} color="var(--MainColor)" /> : <FaBars size={25} color="var(--MainColor)" />}
                    </button>
                </div>

                {/* Mobile Dropdown */}
                <div
                    className={`z-10 absolute top-[80px] right-2.5 min-w-16 rounded-2xl bg-white/80 border border-[var(--MainColor)] overflow-hidden flex flex-col items-center space-y-3 p-3 shadow-lg md:hidden transition-all duration-500 ease-in-out
                    ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5 pointer-events-none"}`}>
                    <LinkItem>home</LinkItem>
                    <LinkItem>product</LinkItem>
                    <LinkItem>about</LinkItem>
                    <LinkItem>contact</LinkItem>

                    {/* Cart + Wishlist */}
                    <div className="flex items-center space-x-[5px] capitalize cursor-pointer transition duration-200 hover:text-[var(--havericon)]">
                        <FaShoppingCart size={25} className="text-[var(--MainColor)]" />
                        <Link to="/CartPage" className="transition duration-300">
                            cart
                        </Link>
                    </div>
                    <Link to="/Wishlist">
                        <FaRegHeart size={25} className="text-[var(--MainColor)]" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
