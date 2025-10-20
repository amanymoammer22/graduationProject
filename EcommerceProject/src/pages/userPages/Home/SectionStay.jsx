
import { useState } from "react";
import axios from "axios";
import { backendUrlApi } from "../../../store";
import toast from "react-hot-toast";
export default function SectionStay() {

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async () => {
    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(`${backendUrlApi}api/v1/contacts/subscribe`, { email });

      toast.success(res.data.message || "Subscribed successfully!");
      setEmail("");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
      <div
          className="m-5 min-h-[350px] sm:min-h-[400px] lg:h-[480px] mx-auto px-4 sm:px-6 lg:px-8 py-[30px]
        flex items-center justify-center 
        bg-[url('/imageHome/sectionStay.jpg')] bg-cover bg-center font-header">
          <div
              className="w-full max-w-[900px] flex flex-col gap-6 items-center justify-center text-center 
          p-6 sm:p-10 bg-white/50 rounded-[30px] sm:rounded-[40px] lg:rounded-[50px]">
              <h1 className="text-xl sm:text-3xl lg:text-4xl font-medium text-black">Stay Connected</h1>
              <p className="text-sm sm:text-base lg:text-xl text-[#000000ab] leading-relaxed font-light max-w-[550px] mx-auto">
                  Subscribe to our newsletter to receive updates on new products, cultural stories, and exclusive offers.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
                  <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full sm:w-[300px] lg:w-[400px] h-[50px] sm:h-[55px] lg:h-[60px] 
              px-4 py-2 border border-gray-300 rounded-lg 
              focus:outline-none focus:border-[var(--MainColor)] shadow-lg"
                  />
                  <button
                      onClick={handleSubscribe}
                      className="flex items-center justify-center gap-3 w-[150px] sm:w-[180px] lg:w-[200px] h-[50px] sm:h-[55px] lg:h-[60px] py-2 px-4 bg-[var(--MainColor)] text-white 
                       text-base sm:text-lg lg:text-2xl font-normal rounded-[10px] transition duration-300
                         border-2 border-[var(--MainColor)] hover:opacity-80">
                      {loading ? "Subscribing..." : "Subscribe"}
                  </button>
              </div>
          </div>
      </div>
  );
}

