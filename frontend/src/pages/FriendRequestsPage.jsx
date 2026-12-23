import { useState, useEffect } from "react";
import { axiosInstance } from "../lib/axios.js";

function FriendRequestsPage() {
    const [requests, setRequests] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
    const fetchFriendRequests = async () => {
        try {
            const response = await axiosInstance.get("/users/friend-requests");
            setRequests(response.data.friendRequests);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load friend requests."
            );
        } finally {
            setIsLoading(false);
        }
    };

    fetchFriendRequests();
}, []);

    const handleAcceptRequest = async (userId) => {
    try {
        await axiosInstance.put(`/users/${userId}/accept`);

        setRequests((prevRequests) =>
            prevRequests.filter((request) => request._id !== userId)
        );

        alert("Friend request accepted!");
    } catch (error) {
        alert(
            error.response?.data?.message ||
            "Failed to accept friend request."
        );
    }
};

    const handleRejectRequest = async (userId) => {
        try {
            await axiosInstance.delete(`/users/${userId}/reject`);

            setRequests((prevRequests) =>
                prevRequests.filter((request) => request._id !== userId)
            );

            alert("Friend request rejected.");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to reject friend request."
            );
        }
    };

    if (isLoading) {
    return <p>Loading friend requests...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (requests.length === 0) {
        return <p>You have no pending friend requests.</p>;
    }

    return (
    <div>
        <h1>Friend Requests</h1>

        {requests.map((request) => (
            <div key={request._id}>
                <img
                    src={request.profilePic}
                    alt={request.fullName}
                    width="100"
                />

                <h2>{request.fullName}</h2>

                <p>{request.bio || "No bio available."}</p>

                <p>Native Language: {request.nativeLanguage}</p>

                <p>Learning: {request.learningLanguage}</p>

                <button onClick={() => handleAcceptRequest(request._id)}>
                    Accept
                </button>

                <button onClick={() => handleRejectRequest(request._id)}>
                    Reject
                </button>
            </div>
        ))}
    </div>
);
}

export default FriendRequestsPage;