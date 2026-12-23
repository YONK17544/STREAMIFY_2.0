import { useState, useEffect } from "react";
import { axiosInstance } from "../lib/axios.js";

function FriendsPage() {
    const [friends, setFriends] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
    const fetchFriends = async () => {
        try {
            const response = await axiosInstance.get("/users/friends");
            setFriends(response.data.friends);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load friends."
            );
        } finally {
            setIsLoading(false);
        }
    };

    fetchFriends();
}, []);

    if (isLoading) {
        return <p>Loading friends...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (friends.length === 0) {
        return <p>You haven't added any friends yet.</p>;
    }

   return (
    <div>
        <h1>My Friends</h1>

        {friends.map((friend) => (
            <div key={friend._id}>
                <img
                    src={friend.profilePic}
                    alt={friend.fullName}
                    width="100"
                />

                <h2>{friend.fullName}</h2>

                <p>{friend.bio || "No bio available."}</p>

                <p>Native Language: {friend.nativeLanguage}</p>

                <p>Learning: {friend.learningLanguage}</p>

                <p>Location: {friend.location}</p>
            </div>
        ))}
    </div>
);

}

export default FriendsPage;