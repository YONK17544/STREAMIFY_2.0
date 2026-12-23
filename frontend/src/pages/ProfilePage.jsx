import { useContext, useState} from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { axiosInstance } from "../lib/axios.js";


function ProfilePage() {
    const { authUser, setAuthUser } = useContext(AuthContext);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
    fullName: authUser.fullName || "",
    bio: authUser.bio || "",
    nativeLanguage: authUser.nativeLanguage || "",
    learningLanguage: authUser.learningLanguage || "",
    location: authUser.location || "",
    profilePic: authUser.profilePic || ""
});

    const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
        ...prevData,
        [name]: value
    }));
};

   const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        const response = await axiosInstance.put(
            "/users/profile",
            formData
        );

        setAuthUser(response.data.user);
        setIsEditing(false);

    } catch (error) {
        console.error(
            "Profile update failed:",
            error.response?.data?.message || error.message
        );
    }
};

    const handleCancel = () => {
    setFormData({
        fullName: authUser.fullName || "",
        bio: authUser.bio || "",
        nativeLanguage: authUser.nativeLanguage || "",
        learningLanguage: authUser.learningLanguage || "",
        location: authUser.location || "",
        profilePic: authUser.profilePic || ""
    });

    setIsEditing(false);
};

    return (
        <>
        {isEditing ? (
   <form onSubmit={handleSubmit}>
        <h2>Edit Your Profile</h2>

        <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
        />

        <textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
        />

        <input
            type="text"
            name="nativeLanguage"
            value={formData.nativeLanguage}
            onChange={handleChange}
        />

        <input
            type="text"
            name="learningLanguage"
            value={formData.learningLanguage}
            onChange={handleChange}
        />

        <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
        />

        <button type="submit">Save Changes</button>
        <button type="button" onClick={handleCancel}>
            Cancel
        </button>
    </form>
) : (
    <div>
        {/* Keep your existing profile display here */}
        <div>
            <img
                src={authUser.profilePic}
                alt="Profile"
                width="120"
            />

            <h2>{authUser.fullName}</h2>

            <p>{authUser.email}</p>

            <p>Bio: {authUser.bio || "No bio added yet."}</p>

            <p>Native Language: {authUser.nativeLanguage || "Not specified"}</p>

            <p>Learning Language: {authUser.learningLanguage || "Not specified"}</p>

            <p>Location: {authUser.location || "Not specified"}</p>

            <button onClick={() => setIsEditing(true)}>
                Edit Profile
            </button>
        </div>
    </div>
)}
        
        </>
        
    );
}

export default ProfilePage;