export default function Button({ value }) {
    return (
        <button
            className="flex items-center justify-center gap-3 
                w-[150px] sm:w-[180px] lg:w-[200px] h-[50px] sm:h-[55px] lg:h-[60px] py-2 px-4 bg-[var(--MainColor)] text-white 
                text-base sm:text-lg lg:text-2xl font-normal rounded-[10px] transition duration-300 
                hover:bg-transparent hover:text-[var(--MainColor)] border-2 border-[var(--MainColor)]">
            {value}
        </button>
    );
    
}
