import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function HomePage() {

    const { authUser, logout, chatClient, isConnecting, streamError } =
    useContext(AuthContext);

    return (
        <div>
            <h1>Welcome to Streamify, {authUser?.fullName}!</h1>

            <p>
                    Stream Status: {
                        isConnecting
                            ? "Connecting..."
                            : chatClient
                                ? "Connected"
                                : "Disconnected"
                    }
                </p>

                {streamError && (
                    <p>Stream Error: {streamError.message}</p>
                )}

            <button onClick={logout}>
                Logout
            </button>
        </div>
    );
}

export default HomePage;