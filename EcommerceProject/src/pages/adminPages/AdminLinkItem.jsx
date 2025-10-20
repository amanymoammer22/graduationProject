import { Link, useLocation } from "react-router-dom";

export default function AdminLinkItem({ children }) {
    const location = useLocation();
    const decodedPath = decodeURIComponent(location.pathname);
    let pageName = decodedPath === "/admin" ? "dashboard" : decodedPath.replace("/admin/", "").toLowerCase();
    pageName = pageName.replace(/\s+/g, "");
    const normalizedChildren = children.toLowerCase().replace(/\s+/g, "");

    return (
        <Link
            to={normalizedChildren === "dashboard" ? "/admin" : `/admin/${normalizedChildren}`}
            className={`block text-2xl  font-extrabold font-header capitalize transition duration-300 p-2 rounded-2xl w-full text-center
        ${normalizedChildren === pageName ? "bg-[var(--MainColor)] text-black " : "text-black hover:bg-[var(--MainColor)]"}
      `}>
            {children}
        </Link>
    );
}