import { Link, useLocation } from "react-router-dom";

export default function LinkItem({ children }) {
  const location = useLocation();
  const path = location.pathname;
  const pageName = path == "/" ? "home" : path.replace("/", "");
  return (
      <Link
          to={children === "home" ? "/" : `/${children}`}
          className={`text-xl font-normal capitalize font-header relative transition duration-300
      ${
          children === pageName
              ? "text-[var(--MainColor)] after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2 after:-bottom-1 after:w-full after:h-[2px] after:bg-[var(--MainColor)]"
              : "text-black hover:text-[var(--MainColor)] hover:after:w-full after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2 after:-bottom-1 after:w-0 after:h-[2px] after:bg-[var(--MainColor)] after:transition-all after:duration-500"
      }
`}>
          {children}
      </Link>
  );
}
