import { useState, useContext } from "react";
import { axiosInstance } from "../lib/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router";

function OnboardingPage() {

    const [fullName, setFullName] = useState("");
    const [bio, setBio] = useState("");
    const [nativeLanguage, setNativeLanguage] = useState("");
    const [learningLanguage, setLearningLanguage] = useState("");
    const [location, setLocation] = useState("");

    const { setAuthUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
    e.preventDefault();

    const onboardingData = {
        fullName,
        bio,
        nativeLanguage,
        learningLanguage,
        location
    };

    try {
        const response = await axiosInstance.put(
            "/auth/onboarding",
            onboardingData
        );

        setAuthUser(response.data.user);
        navigate("/home");

    } catch (error) {
        console.error(
            "Onboarding failed:",
            error.response?.data?.message || error.message
        );
    }
};

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                />

                <textarea
                    placeholder="Tell us about yourself"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Native Language"
                    value={nativeLanguage}
                    onChange={(e) => setNativeLanguage(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Language You Want to Learn"
                    value={learningLanguage}
                    onChange={(e) => setLearningLanguage(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Your Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                />

                <button type="submit">Complete Profile</button>
            </form>
        </div>
    );
}

export default OnboardingPage;