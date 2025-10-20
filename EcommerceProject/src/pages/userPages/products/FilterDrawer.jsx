 import { useState } from "react";
import { FaFileAlt, FaFilter, FaTimes } from "react-icons/fa";

export default function FilterDrawer({ minPrice, maxPrice, setMin, setMax, sizes, setSizes, toggleSize, onApply, onClear, SIZES }) {
    const [open, setOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="fixed bottom-5 right-5 z-30 lg:hidden 
                   bg-[var(--MainColor)] text-white p-3 rounded-full shadow-lg">
                <FaFilter size={20} />
            </button>

            {/*   */}
            {open && <div onClick={() => setOpen(false)} className="fixed inset-0 bg-black opacity-45 z-20 lg:hidden"></div>}

          
            <div
                className={`mt-20 fixed top-0 right-0 h-full w-72 bg-[#efefe8] p-5 z-30 shadow-lg 
                    transform transition-transform duration-300 
                    ${open ? "translate-x-0" : "translate-x-full"} 
                    lg:hidden`}>
          
                <button onClick={() => setOpen(false)} className=" absolute top-6 right-4 text-gray-600 hover:text-black">
                    <FaTimes size={20} />
                </button>

                <div className="mt-10">
                    <FilterContent
                        minPrice={minPrice}
                        maxPrice={maxPrice}
                        setMin={setMin}
                        setMax={setMax}
                        sizes={sizes}
                        setSizes={setSizes}
                        toggleSize={toggleSize}
                        onApply={onApply}
                        onClear={onClear}
                        SIZES={SIZES}
                    />
                </div>
            </div>

            {/* Sidebar */}
            <aside
                className="hidden lg:block bg-[#efefe8] rounded-2xl p-5 
                   sticky top-20 h-max shadow-[0_6px_18px_rgba(0,0,0,.08)] w-[300px]">
                <FilterContent
                    minPrice={minPrice}
                    maxPrice={maxPrice}
                    setMin={setMin}
                    setMax={setMax}
                    sizes={sizes}
                    setSizes={setSizes}
                    toggleSize={toggleSize}
                    onApply={onApply}
                    onClear={onClear}
                    SIZES={SIZES}
                />
            </aside>
        </>
    );
}

/*    */
function FilterContent({
  minPrice,
  maxPrice,
  setMin,
  setMax,
  sizes,
  toggleSize,
    onApply,
    onClear,
  SIZES,
}) {
  return (
      <>
          <h3 className="text-xl sm:text-2xl mb-4 font-header font-extrabold">Price Range</h3>

          {/* Range slider */}
          <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-500 mb-2 font-header">
              <span>0$</span>
              <input type="range" min="0" max="500" step="1" value={Math.min(minPrice, maxPrice)} onChange={(e) => setMin(+e.target.value)} className="flex-1 accent-[#b30d0d]" />
              <span>500$</span>
          </div>

          {/* Min / Max inputs */}
          <div className="flex items-center gap-2 mb-4 font-header">
              <input
                  type="number"
                  placeholder="min"
                  value={minPrice}
                  onChange={(e) => setMin(+e.target.value)}
                  className="w-20 sm:w-[90px] h-9 rounded-full border border-neutral-300 px-3 outline-none text-sm"
              />
              <span className="text-neutral-500">-</span>
              <input
                  type="number"
                  placeholder="max"
                  value={maxPrice}
                  onChange={(e) => setMax(+e.target.value)}
                  className="w-20 sm:w-[90px] h-9 rounded-full border border-neutral-300 px-3 outline-none text-sm"
              />
          </div>

          {/* Sizes */}
          {SIZES && SIZES.length > 0 && (
              <>
                  <h4 className="text-base sm:text-lg mb-2 font-header font-extrabold">Size</h4>
                  <ul className="mb-4 space-y-1 text-sm sm:text-base font-header">
                      {SIZES.map((s) => (
                          <li key={s}>
                              <label className="flex items-center gap-2">
                                  <input type="checkbox" checked={sizes.has(s)} onChange={() => toggleSize(s)} />
                                  <span>{s}</span>
                              </label>
                          </li>
                      ))}
                  </ul>
              </>
          )}

          {/* Buttons */}

          <button
              onClick={onApply}
              className="w-full font-header h-10 sm:h-11 rounded-xl bg-[var(--MainColor)] text-white 
                   shadow-[0_6px_18px_rgba(0,0,0,.08)] hover:bg-transparent  hover:border hover:border-[var(--MainColor)] hover:text-[var(--MainColor)] 
                   text-sm sm:text-base">
              Apply Filter
          </button>

          <button
              onClick={onClear}
              className=" font-header w-full h-10 sm:h-11 rounded-xl border border-[var(--MainColor)] text-[var(--MainColor)] 
                   mt-2 hover:bg-[#b30d0d18] text-sm sm:text-base">
              Clear All filters
          </button>
      </>
  );
}
