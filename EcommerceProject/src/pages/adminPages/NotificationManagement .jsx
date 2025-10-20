
import { useState } from "react";
import axios from "axios";
import useAuth from "../../Auth/useAuth";
import { backendUrlApi } from "../../store";
import { Link } from "react-router-dom";
export default function NotificationManagement() {

  const { token } = useAuth();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      await axios.post(
        `${backendUrlApi}api/v1/contacts/send`,
        { subject, message },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStatus("success");
      setSubject("");
      setMessage("");
      setTimeout(() => setStatus(""), 4000);
    } catch (err) {
      console.error(err);
      setStatus("error");
      setTimeout(() => setStatus(""), 4000);
    }
  };

  return (
      <div className="min-h-screen bg-[var(--gb-cart)] flex flex-col items-center p-4 md:p-8  font-header">
          <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg p-6 md:p-10 mt-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
                  <div className="flex flex-col gap-3 items-center mb-4 md:mb-0">
                      <h1 className="text-2xl md:text-3xl font-bold text-gray-700 mb-3 md:mb-0">📢 Notification Management</h1>
                      <p className="text-gray-500 text-sm md:text-base">Send messages to all subscribed users</p>
                  </div>
                  <Link to="/admin/contactMessages">
                      <button className="px-6 py-2 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 transition">View Inquiries</button>
                  </Link>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6 bg-gray-50 p-6 rounded-xl shadow-inner">
                  <div>
                      <label className="block mb-2 text-sm font-medium text-gray-700">Subject</label>
                      <input
                          type="text"
                          placeholder="Enter message subject..."
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                          required
                      />
                  </div>

                  <div>
                      <label className="block mb-2 text-sm font-medium text-gray-700">Message</label>
                      <textarea
                          rows="8"
                          placeholder="Write your message to all subscribers..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition"
                          required
                      />
                  </div>

                  <button
                      type="submit"
                      disabled={status === "loading"}
                      className={`w-full md:w-auto px-6 py-3 rounded-lg font-semibold text-white transition mx-2 ${
                          status === "loading" ? "bg-blue-400 cursor-not-allowed" : "bg-[var(--MainColor)] hover:bg-[var(--havericon)]"
                      }`}>
                      {status === "loading" ? "Sending..." : "Send to All Subscribers"}
                  </button>

                  {status === "success" && <p className="text-green-700 bg-green-100 px-4 py-2 rounded-md text-center md:inline-block ">✅ Message sent successfully!</p>}
                  {status === "error" && <p className="text-red-700 bg-red-100 px-4 py-2 rounded-md text-center md:inline-block">❌ Failed to send message.</p>}
              </form>
          </div>
      </div>
  );
}

