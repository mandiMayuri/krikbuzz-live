
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

function AdminUsers() {
    const [users, setUsers] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `${API_URL}/api/admin/users`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Unable to fetch users");
                return;
            }

            setUsers(data.users || []);
            setError("");

        } catch (err) {
            setError("Cannot connect to server");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const deleteUser = async (id, name) => {
        const confirmDelete = window.confirm(
            `Are you sure you want to delete ${name}?`
        );

        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `${API_URL}/api/admin/users/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Unable to delete user");
                return;
            }

            setUsers((previousUsers) =>
                previousUsers.filter((user) => user._id !== id)
            );

            setError("");
            alert("User deleted successfully");

        } catch (err) {
            setError("Cannot connect to server");
        }
    };

    return (
        <div style={{ padding: "30px" }}>
            <h1>👥 Admin User Management</h1>

            <h3>Total Users: {users.length}</h3>

            {loading && <p>Loading users...</p>}

            {error && <p style={{ color: "red" }}>{error}</p>}

            {!loading && !error && (
                <table border="1" cellPadding="12" width="100%">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Joined Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.length > 0 ? (
                            users.map((user) => (
                                <tr key={user._id}>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.role}</td>
                                    <td>
                                        {user.createdAt
                                            ? new Date(user.createdAt).toLocaleDateString()
                                            : "-"}
                                    </td>
                                    <td>
                                        {user.role === "admin" ? (
                                            "Admin account"
                                        ) : (
                                            <button
                                                onClick={() =>
                                                    deleteUser(user._id, user.name)
                                                }
                                                style={{
                                                    backgroundColor: "red",
                                                    color: "white",
                                                    padding: "8px",
                                                    border: "none",
                                                    cursor: "pointer"
                                                }}
                                            >
                                                Delete
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5">No users found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            )}

            <br />

            <Link to="/admin">
                <button>Back to Admin Dashboard</button>
            </Link>
        </div>
    );
}

export default AdminUsers;
