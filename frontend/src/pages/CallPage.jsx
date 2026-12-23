import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router";
import { AuthContext } from "../context/AuthContext";
import {
    StreamVideo,
    StreamCall,
    StreamTheme,
    SpeakerLayout,
    CallControls
} from "@stream-io/video-react-sdk";

function CallPage() {
    const { callId } = useParams();

    const {
        videoClient,
        isVideoConnecting,
        videoError
    } = useContext(AuthContext);

    const [call, setCall] = useState(null);
    const [isJoining, setIsJoining] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
    if (isVideoConnecting) return;

    if (videoError) {
        setError(videoError.message);
        setIsJoining(false);
        return;
    }

    if (!videoClient) {
        setError("Video client is unavailable.");
        setIsJoining(false);
        return;
    }

    let isActive = true;
    let activeCall;

    const joinVideoCall = async () => {
        try {
            setIsJoining(true);
            setError(null);

            activeCall = videoClient.call("default", callId);

            await activeCall.join({ create: false });

            if (isActive) {
                setCall(activeCall);
            } else {
                await activeCall.leave();
            }

        } catch (error) {
            console.error("Failed to join video call:", error);

            if (isActive) {
                setError(error.message);
            }

        } finally {
            if (isActive) {
                setIsJoining(false);
            }
        }
    };

    joinVideoCall();

    return () => {
        isActive = false;

        if (activeCall) {
            activeCall.leave().catch(console.error);
        }
    };

}, [videoClient, callId, isVideoConnecting, videoError]);

    if (isVideoConnecting || isJoining) {
    return <div>Joining video call...</div>;
}

if (error) {
    return <div>Error: {error}</div>;
}

if (!call) {
    return <div>Unable to join the video call.</div>;
}

return (
    <StreamVideo client={videoClient}>
        <StreamCall call={call}>
            <StreamTheme>
                <div className="h-screen w-full">
                    <SpeakerLayout />
                    <CallControls />
                </div>
            </StreamTheme>
        </StreamCall>
    </StreamVideo>
);
}

export default CallPage;