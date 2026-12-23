import { useState, useEffect } from "react";
import { axiosInstance } from "../lib/axios.js";

function NotificationsPage() {
    const [notifications, setNotifications] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
    const fetchNotifications = async () => {
        try {
            const response = await axiosInstance.get("/users/notifications");
            setNotifications(response.data.notifications);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load notifications."
            );
        } finally {
            setIsLoading(false);
        }
    };

    fetchNotifications();
}, []);
    
    const handleMarkAsRead = async (notificationId) => {
        try {
            const response = await axiosInstance.patch(
                `/users/notifications/${notificationId}/read`
            );

            setNotifications((prevNotifications) =>
                prevNotifications.map((notification) =>
                    notification._id === notificationId
                        ? response.data.notification
                        : notification
                )
            );

        } catch (error) {
            console.error(
                "Failed to mark notification as read:",
                error.response?.data?.message || error.message
            );
        }
    };
    
    if (isLoading) {
    return <p>Loading notifications...</p>;
}

if (error) {
    return <p>{error}</p>;
}

if (notifications.length === 0) {
    return <p>You have no notifications.</p>;
}

    return (
    <div>
        <h1>Notifications</h1>

        {notifications.map((notification) => (
            <div key={notification._id}>
                <img
                    src={notification.sender.profilePic}
                    alt={notification.sender.fullName}
                    width="60"
                />

                <h3>{notification.sender.fullName}</h3>

                <p>
                    {notification.type === "friend_request"
                        ? "Sent you a friend request."
                        : "Accepted your friend request."}
                </p>

                <p>
                    Status: {notification.read ? "Read" : "Unread"}
                </p>

                {!notification.read && (
                <button onClick={() => handleMarkAsRead(notification._id)}>
                    Mark as Read
                </button>
)}
            </div>
        ))}
    </div>
);
}

export default NotificationsPage;