import React, { useEffect, useState } from "react";
import axios from "axios";
import useAuth from "../../../Auth/useAuth";
import { backendUrlApi } from "../../../store";
import Pagination from "../Pagination";
import UserAct from "./UserAct";
import CreateUserModal from "./CreateUserModal";
import EditUserModal from "./EditUserModal";
import { FaUserPlus } from "react-icons/fa";
import ResetPasswordModal from "./ResetPasswordModal";
import DeleteUserModal from "./DeleteUserModal";


export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [openEdit, setOpenEdit] = useState(false)
    const [openDelete, setOpenDelete] = useState(false);
    const [openReset, setOpenReset] = useState(false);
    const [activeUser, setActiveUser] = useState(null);

  // pagination + search
  const [page, setPage] = useState(1);
    const [limit] = useState(10);
  const [pagesCount, setPagesCount] = useState(1);
  const [query, setQuery] = useState("");

  // modals
    const [openCreate, setOpenCreate] = useState(false);
    const { token } = useAuth();

    function handleUserAction(type, user) {
        if (type === "edit") {
            setActiveUser(user);
            setOpenEdit(true);
        } else if (type === "reset") {
            setActiveUser(user);
            setOpenReset(true); 
        } else if (type === "delete") {
            setActiveUser(user);
            setOpenDelete(true);
        }
    }

    async function fetchUsers() {
    setLoading(true);
    setError(null);
    try {
        const res = await axios.get(`${backendUrlApi}api/v1/users`, {
            params: { page, limit, keyword: query },
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        const payload = res.data;
        const list = res.data?.data ?? [];
         console.log("API Response:", res.data.data);
         console.log("Users:", list);
        setUsers(list);

        // pagesCount
        if (payload?.paginationResult?.numberOfPages) {
            setPagesCount(payload.paginationResult.numberOfPages);
        } else {
            setPagesCount(1);
        }

    } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || err.message || " Something went wrong" );
    } finally {
        setLoading(false);
    }
}

      useEffect(() => {
          fetchUsers();
          // eslint-disable-next-line
      }, [page , query]);

  return (
      <div className="min-h-screen p-10 bg-[var(--gb-cart)] text-gray-800 font-header">
          <div className="flex sm:items-center justify-between mb-4 p-8 md:p-4 bg-white rounded-2xl flex-col sm:flex-row gap-4 ">
              <h1 className="text-3xl font-extrabold text-black">User Management</h1>
              <div className="flex md:items-center gap-4 sm:flex-row flex-col ">
                  <div className="">
                      <input
                          value={query}
                          onChange={(e) => {
                              setQuery(e.target.value);
                              setPage(1);
                          }}
                          placeholder="Search by user name, email, or phone..."
                          className="border rounded-full px-4 py-2 w-72 text-sm bg-gray-50"
                      />
                  </div>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-md flex items-center gap-2 hover:bg-blue-700" onClick={() => setOpenCreate(true)}>
                      <FaUserPlus size={16} />
                      Create new user
                  </button>
              </div>
          </div>

          <div className="p-6 bg-white max-w-8xl mx-auto rounded-2xl shadow-lg overflow-hidden">
              {loading && <div className="text-sm text-gray-500 mb-4">Loading...</div>}
              {error && <div className="text-red-500 mb-4">{error}</div>}

              <div className="overflow-x-auto">
                  <table className="w-full text-left">
                      <thead className="text-xs text-gray-500 border-b">
                          <tr>
                              <th className="py-3 px-4">NAME</th>
                              <th className="py-3 px-4">EMAIL</th>
                              <th className="py-3 px-4">PHONE</th>
                              <th className="py-3 px-4">PERMISSIONS</th>
                              <th className="py-3 px-4">STATUS</th>
                              <th className="py-3 px-4"> </th>
                          </tr>
                      </thead>
                      <tbody>
                          {users.length === 0 && !loading ? (
                              <tr>
                                  <td colSpan={6} className="p-6 text-center text-gray-400">
                                      No users
                                  </td>
                              </tr>
                          ) : (
                              users.map((u) => (
                                  <tr key={u._id || u.id} className="hover:bg-slate-50">
                                      <td className="py-4 px-4">{(u.firstName || "") + " " + (u.secondName || "")}</td>
                                      <td className="py-4 px-4 text-gray-600">{u.email}</td>
                                      <td className="py-4 px-4 text-gray-600">{u.phone || "—"}</td>
                                      <td className="py-4 px-4">{u.role || "Worker"}</td>
                                      <td className="py-4 px-4">
                                          <span className={`inline-block w-3 h-3 rounded-full ${u.active ? "bg-green-400 " : "bg-red-400"}`}></span>
                                      </td>
                                      <td className="py-4 px-4 text-right">
                                          <UserAct
                                              user={u}
                                              onAction={(type, user) => {
                                                  if (type === "edit") {
                                                      handleUserAction("edit", user);
                                                  } else if (type === "reset") {
                                                      handleUserAction("reset", user);
                                                  } else if (type === "delete") {
                                                      handleUserAction("delete", user);
                                                  }
                                              }}
                                          />
                                      </td>
                                  </tr>
                              ))
                          )}
                      </tbody>
                  </table>
              </div>

              {/* pagination */}
              <Pagination page={page} pagesCount={pagesCount} setPage={setPage} />
          </div>

          {/* Create Modal */}
          <CreateUserModal open={openCreate} onClose={() => setOpenCreate(false)} onCreated={(newUser) => setUsers((prev) => [newUser.data, ...prev])} />
          <EditUserModal
              open={openEdit}
              onClose={() => setOpenEdit(false)}
              user={activeUser}
              onUpdated={(updatedUser) => {
                  setUsers((prev) => prev.map((u) => (u._id === updatedUser.data._id ? updatedUser.data : u)));
              }}
          />
          <ResetPasswordModal open={openReset} onClose={() => setOpenReset(false)} user={activeUser} />
          <DeleteUserModal
              open={openDelete}
              onClose={() => setOpenDelete(false)}
              user={activeUser}
              onDeleted={(deletedId) => {
                  setUsers((prev) => prev.filter((u) => u._id !== deletedId));
              }}
          />
      </div>
  );
}

