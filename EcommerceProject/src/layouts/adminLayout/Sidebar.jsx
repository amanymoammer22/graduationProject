import { FaBars } from "react-icons/fa";
import AdminLinkItem from "../../pages/adminPages/AdminLinkItem";
import Logo from "../../components/Logo";
import { useNavigate } from "react-router-dom";
import useAuth from "../../Auth/useAuth";


export default function Sidebar() {
     const { logout } = useAuth(); 
    const navigate = useNavigate();
    const handleLogout = () => {
        logout();
          navigate("/login");
    };

    return (
        <div className="drawer sticky top-0 z-10 font-header font-extrabold">
            <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content bg-[var(--gb-cart)] p-5 ">
                {/* Page content here */}
                <label htmlFor="my-drawer-4" className="drawer-button  bg-[var(--gb-cart)] ">
                    <FaBars size={30} color="var(--MainColor)" />
                </label>
            </div>
            <div className="drawer-side ">
                <label htmlFor="my-drawer-4" aria-label="close sidebar" className="drawer-overlay">
                    {" "}
                </label>

                <ul className="text-base-content min-h-full w-60 p-4 bg-[var(--gb-cart)] flex flex-col items-center font-extrabold">
                    {/* Sidebar content here */}
                    <li>
                        <div className="flex flex-col items-center mt-8">
                            <Logo />
                            <h2 className="text-2xl font-bold text-black mt-5">Admin panel</h2>
                        </div>
                    </li>
                    <hr className="w-full my-4 border text-[var(--MainColor)] font-bold" />
                    <li className=" w-full p-2 rounded-2xl mt-5">
                        <AdminLinkItem>dashboard</AdminLinkItem>
                    </li>
                    <li className="w-full p-2 rounded-2xl ">
                        <AdminLinkItem>products</AdminLinkItem>
                    </li>
                    <li className=" w-full p-2 rounded-2xl ">
                        <AdminLinkItem>orders</AdminLinkItem>
                    </li>
                    <li className=" w-full p-2 rounded-2xl ">
                        <AdminLinkItem>Users </AdminLinkItem>
                    </li>
                    <li className="w-full p-2 rounded-2xl ">
                        <AdminLinkItem>Discount </AdminLinkItem>
                    </li>
                    <li className="w-full p-2 rounded-2xl ">
                        <AdminLinkItem>Notification </AdminLinkItem>
                    </li>
                    <hr className="w-full my-4 border text-[var(--MainColor)] font-bold" />
                    <li className="w-full p-2 rounded-2xl mt-5 text-center hover:bg-[var(--MainColor)]">
                        <button onClick={handleLogout} className=" text-black text-xl font-bold ">
                            logout
                        </button>
                    </li>
                </ul>
            </div>
        </div>
    );
}