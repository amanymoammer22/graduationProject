import { FaEdit, FaTrash } from "react-icons/fa";

export default function UserAct({ user, onAction }) {
    return (
        <div className="dropdown dropdown-center">
            <label tabIndex={0} className="btn btn-ghost btn-sm">
                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 256 256" height="20px" width="20px" xmlns="http://www.w3.org/2000/svg">
                    <path d="M128,100a28,28,0,1,0,28,28A28,28,0,0,0,128,100Zm0,48a20,20,0,1,1,20-20A20,20,0,0,1,128,148ZM48,100a28,28,0,1,0,28,28A28,28,0,0,0,48,100Zm0,48a20,20,0,1,1,20-20A20,20,0,0,1,48,148Zm160-48a28,28,0,1,0,28,28A28,28,0,0,0,208,100Zm0,48a20,20,0,1,1,20-20A20,20,0,0,1,208,148Z"></path>
                </svg>
            </label>
            <ul tabIndex={0} className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-52">
                <li>
                    <button onClick={() => onAction("edit", user)}>
                        <FaEdit />
                        Edit
                    </button>
                </li>
                <li>
                    <button onClick={() => onAction("reset", user)}>🔒 Reset password</button>
                </li>
                <li>
                    <button className="text-red-600" onClick={() => onAction("delete", user)}>
                        <FaTrash /> Delete
                    </button>
                </li>
            </ul>
        </div>
    );
}

