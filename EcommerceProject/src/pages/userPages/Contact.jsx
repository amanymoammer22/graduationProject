import React, { useState } from "react";
import axios from "axios";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { backendUrlApi } from "../../store";

export default function Contact() {

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      await axios.post(`${backendUrlApi}api/v1/contacts`, formData);
      setStatus("success");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
      <section className=" font-header mt-16 min-h-screen bg-[var(--gb-cart)] flex flex-col items-center justify-center py-10 px-5 [font-family:var(--header-font)]">
          <div className="text-center mb-10">
              <h1 className="text-3xl font-extrabold mb-2">Contact Us</h1>
              <p className="text-base text-[#000000a2]">
                  We'd love to hear from you. Get in touch with us for any questions about our <br /> Palestinian heritage products or cultural inquiries.
              </p>
          </div>
          <div className="grid md:grid-cols-2 gap-10 w-full max-w-5xl">
              {/* Contact Form */}
              <div className="bg-white p-8 rounded-xl shadow-md">
                  <h2 className="text-xl font-extrabold mb-4">Send us a Message</h2>

                  <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                          <input
                              type="text"
                              name="firstName"
                              placeholder="*First Name"
                              value={formData.firstName}
                              onChange={handleChange}
                              required
                              className="w-full border rounded p-2 focus:border-none outline-none focus:ring-2 focus:ring-[var(--MainColor)]"
                          />
                          <input
                              type="text"
                              name="lastName"
                              placeholder="*Last Name"
                              value={formData.lastName}
                              onChange={handleChange}
                              required
                              className="w-full border rounded p-2 focus:border-none outline-none focus:ring-2 focus:ring-[var(--MainColor)]"
                          />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                          <input
                              type="email"
                              name="email"
                              placeholder="*Email Address"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              className="w-full border rounded p-2 focus:border-none outline-none focus:ring-2 focus:ring-[var(--MainColor)]"
                          />
                          <input
                              type="text"
                              name="phone"
                              placeholder="*Phone"
                              value={formData.phone}
                              onChange={handleChange}
                              className="w-full border rounded p-2 focus:border-none outline-none focus:ring-2 focus:ring-[var(--MainColor)]"
                          />
                      </div>

                      <input
                          type="text"
                          name="subject"
                          placeholder="*Subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          className="w-full border rounded p-2 focus:border-none outline-none focus:ring-2 focus:ring-[var(--MainColor)]"
                      />

                      <textarea
                          name="message"
                          rows="5"
                          placeholder="*Your Message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          className="w-full border rounded p-2 focus:border-none outline-none focus:ring-2 focus:ring-[var(--MainColor)]"></textarea>

                      <button
                          type="submit"
                          className="w-full bg-[var(--MainColor)] text-white py-2 text-xl rounded hover:bg-[var(--havericon)] transition font-extrabold"
                          disabled={status === "loading"}>
                          {status === "loading" ? "Sending..." : "Sent Message"}
                      </button>

                      {status === "success" && <p className="text-green-600 mt-2">✅ Message sent successfully!</p>}
                      {status === "error" && <p className="text-red-600 mt-2">❌ Failed to send message.</p>}
                  </form>
              </div>

              {/* Contact Info */}
              <div className="space-y-6">
                  <div className="bg-white p-6 rounded-xl shadow-md">
                      <h3 className="text-lg font-extrabold mb-2">Contact Information</h3>
                      <p className="flex items-center gap-2">📍 Gaza, Palestine, Khan Younis</p>
                      <p className="flex items-center gap-2">✉️ turathna_ps@gmail.com</p>
                      <p className="flex items-center gap-2">📞 +972 592 414 577</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-md">
                      <h3 className="text-lg font-bold mb-2">Follow Us</h3>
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
              </div>
          </div>
      </section>
  );
}