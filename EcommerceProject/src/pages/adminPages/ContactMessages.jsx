 import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { FaEnvelope, FaTimes } from "react-icons/fa";
import { backendUrlApi, useAuthStore } from "../../store";

export default function ContactMessages() {
  
    const [inquiries, setInquiries] = useState([]);
    const [selected, setSelected] = useState(null);
    const [reply, setReply] = useState("");
    const { token } = useAuthStore();

    useEffect(() => {
        const fetchInquiries = async () => {
            try {
                const res = await axios.get(`${backendUrlApi}api/v1/contacts`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setInquiries(res.data.data || res.data);
            } catch (error) {
                console.error("Error fetching inquiries:", error);
            }
        };
        fetchInquiries();
    }, [token]);

    const sendReply = async (id) => {
        if (!reply.trim()) return alert("Please write a reply first.");
        try {
            await axios.post(
                `${backendUrlApi}api/v1/contacts/reply/${id}`,
                { replyMessage: reply },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            toast.success("Reply sent successfully!");
            setReply("");
           
            const res = await axios.get(`${backendUrlApi}api/v1/contacts`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setInquiries(res.data.data || res.data);
        } catch (error) {
            console.error("Error sending reply:", error);
            toast.error(error.response?.data?.message || "Failed to send reply");
        }
    };

    return (
        <div className="p-4 sm:p-6 bg-[var(--gb-cart)] min-h-screen">
            <div className="w-11/12 sm:w-4/5 mx-auto flex items-center justify-between mb-6 bg-white rounded-2xl shadow-md p-4">
                <h2 className="text-2xl font-semibold text-gray-800">User Inquiries</h2>
            </div>

            <div className="w-11/12 sm:w-4/5 overflow-x-auto mx-auto">
                <table className="w-full bg-white shadow-md rounded-2xl overflow-hidden">
                    <thead>
                        <tr className="bg-gray-100 text-gray-700 uppercase text-sm">
                            <th className="p-4 text-left">Name</th>
                            <th className="p-4 text-center">Email</th>
                            <th className="p-4 text-left">Date</th>
                            <th className="p-4 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {inquiries.map((inq, i) => (
                            <tr key={inq._id} className={`transition hover:bg-gray-50 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
                                <td className="p-4 font-medium text-gray-800 whitespace-nowrap">
                                    {inq.firstName} {inq.lastName}
                                </td>
                                <td className="p-4 text-gray-600 text-center break-all">{inq.email}</td>
                                <td className="p-4 text-left text-sm text-gray-600">{new Date(inq.createdAt).toLocaleString()}</td>
                                <td className="p-4 text-center">
                                    <button onClick={() => setSelected(inq)} className="p-2 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-full transition" title="View & Reply">
                                        <FaEnvelope size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {inquiries.length === 0 && (
                            <tr>
                                <td colSpan="4" className="text-center p-6 text-gray-500 italic">
                                    No inquiries yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {selected && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4  font-header">
                    <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-6 relative animate-fadeIn">
                        <button onClick={() => setSelected(null)} className="absolute top-3 right-4 text-gray-500 hover:text-black">
                            <FaTimes size={18} />
                        </button>

                        <h3 className="text-xl font-semibold mb-3 text-gray-800">User Message</h3>

                        <div className="space-y-1 text-sm text-gray-700">
                            <p>
                                <strong>Name:</strong> {selected.firstName} {selected.lastName}
                            </p>
                            <p>
                                <strong>Email:</strong> {selected.email}
                            </p>
                            <p className="text-xs text-gray-500">Sent on: {new Date(selected.createdAt).toLocaleString()}</p>

                            <div className="bg-gray-100 p-3 rounded mt-2">
                                <strong>Message:</strong> <br /> {selected.message}
                            </div>
                        </div>

                        {selected.adminReplies?.length > 0 && (
                            <div className="mt-4 bg-green-50 border border-green-200 p-3 rounded-lg">
                                <h4 className="font-semibold text-green-800 mb-1">Previous Replies:</h4>
                                {selected.adminReplies.map((r, index) => (
                                    <div key={index} className="text-sm text-gray-700 border-t border-green-100 pt-2 mt-2">
                                        <p>{r.message}</p>
                                        <p className="text-xs text-gray-500 mt-1">Sent: {new Date(r.date).toLocaleString()}</p>
                                    </div>
                                ))}
                            </div>
                        )}

                        <textarea
                            className="border w-full p-2 rounded mt-4 text-gray-700"
                            rows="3"
                            placeholder="Write your reply..."
                            value={reply}
                            onChange={(e) => setReply(e.target.value)}></textarea>

                        <button onClick={() => sendReply(selected._id)} className="mt-4 bg-[var(--MainColor)] hover:bg-[var(--havericon)] text-white px-4 py-2 rounded-lg w-full  transition">
                            Send Reply
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
