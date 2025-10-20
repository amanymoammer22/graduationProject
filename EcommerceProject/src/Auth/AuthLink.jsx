import { FaSignInAlt, FaSignOutAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function AuthLink({ isLoggedIn, handleLogout }) {
    return (
        <div className="flex items-center space-x-[5px] capitalize cursor-pointer transition duration-200 hover:text-[var(--havericon)]">
            {isLoggedIn ? (
                <>
                    <FaSignOutAlt size={25} className="transition duration-300 text-[var(--MainColor)]" />
                    <button onClick={handleLogout} className="transition duration-200 ">
                        logout
                    </button>
                </>
            ) : (
                <>
                    <FaSignInAlt size={25} className="transition duration-200 text-[var(--MainColor)]" />
                    <Link to="/login" className="transition duration-200 ">
                        login
                    </Link>
                </>
            )}
        </div>
    );
}
