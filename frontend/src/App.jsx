import { Routes, Route, Navigate } from "react-router";

import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignUpPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import OnboardingPage from "./pages/OnBoardingPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import RecommendedUsersPage from "./pages/RecommendedUsersPage.jsx";
import FriendRequestsPage from "./pages/FriendRequestsPage.jsx";
import FriendsPage from "./pages/FriendsPage.jsx";
import NotificationsPage from "./pages/NotificationsPage.jsx";
import ChatPage from "./pages/ChatPage.jsx";
import CallPage from "./pages/CallPage.jsx";

import ProtectedRoute from "./components/ProtectedRoute.jsx";
import PublicRoute from "./components/PublicRoute.jsx";

function App() {
    return (
        <Routes>

            <Route path="/" element={<Navigate to="/home" replace />} />

            {/* Public routes */}
            <Route
                path="/login"
                element={
                    <PublicRoute>
                        <LoginPage />
                    </PublicRoute>
                }
            />

            <Route
                path="/signup"
                element={
                    <PublicRoute>
                        <SignupPage />
                    </PublicRoute>
                }
            />

            {/* Protected routes */}
            <Route
                path="/home"
                element={
                    <ProtectedRoute>
                        <HomePage />
                    </ProtectedRoute>
                }
            />

            <Route path="/onboarding" element={
                    <ProtectedRoute requireOnboarding={false}>
                        <OnboardingPage />
                    </ProtectedRoute>
                } />

            <Route path="/profile" element={
                    <ProtectedRoute>
                        <ProfilePage />
                    </ProtectedRoute>
                } />
            
            <Route
                    path="/recommended"
                    element={
                        <ProtectedRoute>
                            <RecommendedUsersPage />
                        </ProtectedRoute>
                    }
                />
            <Route
                path="/friend-requests"
                element={
                    <ProtectedRoute>
                        <FriendRequestsPage />
                    </ProtectedRoute>
                }
/>
            <Route
                    path="/friends"
                    element={
                        <ProtectedRoute>
                            <FriendsPage />
                        </ProtectedRoute>
                    }
                />

            <Route
                    path="/notifications"
                    element={
                        <ProtectedRoute>
                            <NotificationsPage />
                        </ProtectedRoute>
                    }
                />
            
            <Route 
                    path="/chat" 
                    element={
                        <ProtectedRoute>
                            <ChatPage />
                        </ProtectedRoute>
                    } />
            <Route
                path="/call/:callId"
                element={
                    <ProtectedRoute>
                        <CallPage />
                    </ProtectedRoute>
                }
            />

        </Routes>
    );
}

export default App;