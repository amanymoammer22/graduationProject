import { useState } from "react";
export default function SearchProd({ setKeyword }) {
    const [localKeyword, setLocalKeyword] = useState("");

    const handleSearch = (e) => {
        e.preventDefault();
        setKeyword(localKeyword);
    };

    return (
        <form onSubmit={handleSearch} className="flex gap-2">
            <input
                type="text"
                value={localKeyword}
                onChange={(e) => setLocalKeyword(e.target.value)}
                placeholder="Search products..."
                className="border outline-none focus:border-[var(--MainColor)] p-2 rounded w-full text-black transition"
            />
            <button type="submit" className="bg-[var(--MainColor)] hover:opacity-90 px-4 py-2 rounded text-white font-medium">
                Search
            </button>
        </form>
    );
}
