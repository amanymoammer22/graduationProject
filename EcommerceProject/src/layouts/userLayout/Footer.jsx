import { FaFacebookF, FaInstagram, FaWhatsapp, FaWhatsappSquare } from "react-icons/fa";

export default function Footer() {
return (
    <footer className="bg-[#1B1B16]  text-white font-header m-auto px-4 sm:px-6 lg:px-14 py-[20px] ">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 md:gap-20 mb-8 lg:mx-12 p-6 md:p-12 lg:p-0">
            <div>
                <h6 className="footer-title text-lg font-semibold mb-3">About Us</h6>
                <p className="text-lg leading-relaxed  ">We are dedicated to preserving and promoting Palestinian cultural heritage through authentic handcrafted products made by skilled artisans.</p>
                <div className="flex space-x-4 mt-4">
                    <a
                        href="#"
                        className="w-8 h-8 text-black bg-white flex items-center justify-center rounded-full hover:text-[var(--MainColor)] transform transition duration-300 hover:scale-110 hover:rotate-6">
                        <FaFacebookF size={20} />
                    </a>
                    <a
                        href="#"
                        className="w-8 h-8 text-black bg-white flex items-center justify-center rounded-full hover:text-[var(--MainColor)] transform transition duration-300 hover:scale-110 hover:rotate-6">
                        <FaWhatsapp size={20} />
                    </a>
                    <a
                        href="#"
                        className="w-8 h-8 text-black bg-white flex items-center justify-center rounded-full hover:text-[var(--MainColor)] transform transition duration-300 hover:scale-110 hover:rotate-6">
                        <FaInstagram size={20} />
                    </a>
                </div>
            </div>
            <div>
                <h6 className="footer-title text-lg font-semibold mb-3">Quick Links</h6>
                <ul className="space-y-2 text-base">
                    <li>
                        <a href="#" className="link link-hover">
                            Home
                        </a>
                    </li>
                    <li>
                        <a href="#" className="link link-hover">
                            Products
                        </a>
                    </li>
                    <li>
                        <a href="#" className="link link-hover">
                            About Us
                        </a>
                    </li>
                    <li>
                        <a href="#" className="link link-hover">
                            Cultural Heritage
                        </a>
                    </li>
                    <li>
                        <a href="#" className="link link-hover">
                            Artisan Story
                        </a>
                    </li>
                    <li>
                        <a href="#" className="link link-hover">
                            Contact
                        </a>
                    </li>
                </ul>
            </div>

            <div>
                <h6 className="footer-title text-lg font-semibold mb-3 ">Contact Us</h6>
                <ul className="space-y-2 text-lg">
                    <li>📍 Gaza, Palestine</li>
                    <li>✉ turathna_ps@gmail.com</li>
                    <li>☎ +972 592 414 577</li>
                </ul>
            </div>
        </div>

        <hr className="border-gray-300 mb-6" />

        <div className="sm:w-2/3 w-full mx-auto text-center bg-[#ffffff13]">
            <p className="text-lg text-gray-100 p-3">© {new Date().getFullYear()} Turathna. All rights reserved.</p>
        </div>
    </footer>
);

}

