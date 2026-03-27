import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/auth/LoginPage.jsx"
import RegisterPage from "./pages/auth/RegisterPage.jsx"
import NotFoundPage from "./pages/Quizes/NotFoundPage.jsx";
import DashboardPage from "./pages/dashboard/DashboradPage.jsx";
import { OrbitProgress } from 'react-loading-indicators';
import DocumentListPage from "./pages/Documents/DocumentListPage.jsx";
import DocumentDetailPage from "./pages/Documents/DocumentDetailPage.jsx";
import FlashCardPage from "./pages/FlashCard/FlashCardPage.jsx";
import FlashCardListPage from "./pages/FlashCard/FlashCardListPage.jsx";
import QuizeTakePage from "./pages/Quizes/QuizeTakePage.jsx";
import QuizeResultPage from "./pages/Quizes/QuizeResultPage.jsx";
import ProfilePage from "./pages/Profiles/ProfilePage.jsx";
import ProtectedRoute from "./components/auth/ProtectedRoute.jsx";

const App = () => {
  const isAuthenticated = false;
  const isLoading = false;

  if(isLoading){
    return <div className="flex items-center justify-center h-screen"><OrbitProgress color="#32cd32" /></div>
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element= {isAuthenticated ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace /> } />
        <Route path="/login" element= {<LoginPage/>} />
        <Route path ="/register" element = {<RegisterPage/>} />

        <Route element={<ProtectedRoute/>}>
          <Route path="/dashboard" element = {<DashboardPage/>}/>
          <Route path= "/documents" element = {<DocumentListPage/>}/>
          <Route path= "/documents/:id" element = {<DocumentDetailPage/>} />
          <Route path = "/flashcard" element = {<FlashCardListPage/>} />
          <Route path= "/document/:id/flashcard" element= {<FlashCardPage/>}/>
          <Route path= "/quize/:id" element={<QuizeTakePage/>} />
          <Route path= "/quize/:id/result" element={<QuizeResultPage/>} />
          <Route path= "/profile" element={<ProfilePage/>} />
        </Route>

        <Route path="*" element = {<NotFoundPage/>}/>
      </Routes>
    </Router>
  );
}

export default App;