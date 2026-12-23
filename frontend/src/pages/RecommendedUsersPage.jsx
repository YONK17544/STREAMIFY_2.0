import { useState, useEffect } from "react";
import { axiosInstance } from "../lib/axios.js";

function RecommendedUsersPage() {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
    const fetchRecommendedUsers = async () => {
        try {
            const response = await axiosInstance.get("/users/recommended");
            setUsers(response.data.users);
        } catch (error) {
            setError(
                error.response?.data?.message || "Failed to load recommended users."
            );
        } finally {
            setIsLoading(false);
        }
    };

    fetchRecommendedUsers();
}, []);

    const handleSendFriendRequest = async (userId) => {
    try {
        await axiosInstance.post(`/users/${userId}/friend-request`);

        alert("Friend request sent successfully!");
    } catch (error) {
        alert(
            error.response?.data?.message ||
            "Failed to send friend request."
        );
    }
};

    if (isLoading) {
    return <p>Loading recommended users...</p>;
}

if (error) {
    return <p>{error}</p>;
}

return (
    <div>
        <h1>People You May Know</h1>

        {users.length === 0 ? (
            <p>No recommended users available.</p>
        ) : (
            users.map((user) => (
                <div key={user._id}>
                    <img
                        src={user.profilePic}
                        alt={user.fullName}
                        width="100"
                    />

                    <h2>{user.fullName}</h2>

                    <p>{user.bio || "No bio available."}</p>

                    <p>Native Language: {user.nativeLanguage}</p>

                    <p>Learning: {user.learningLanguage}</p>

                    <p>Location: {user.location}</p>

                    <button onClick={() => handleSendFriendRequest(user._id)}>
                        Send Friend Request
                    </button>
                </div>
            ))
        )}
    </div>
);
}

export default RecommendedUsersPage;