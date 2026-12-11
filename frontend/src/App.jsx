import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Upload from "./pages/Upload.jsx";
import Search from "./pages/Search.jsx";
import RTIDetail from "./pages/RTIDetail.jsx";
import DuplicateChecker from "./pages/DuplicateChecker.jsx";
import DraftRTI from "./pages/DraftRTI.jsx";
import Browse from "./pages/Browse.jsx";
import Login from "./pages/Login.jsx";
import Profile from "./pages/Profile.jsx";
import Departments from "./pages/Departments.jsx";
import About from "./pages/About.jsx";
import BookSessionPage from "./pages/BookSessionPage.jsx";
import ExtensionPrivacy from "./pages/ExtensionPrivacy.jsx";
import Admin from "./pages/Admin.jsx";
import AdminUploads from "./pages/AdminUploads.jsx";
import AdminImport from "./pages/AdminImport.jsx";
import { AuthProvider } from "./contexts/AuthContext.jsx";
import { LanguageProvider } from "./contexts/LanguageContext.jsx";
import { trackPageview } from "./lib/analytics.js";

// SPA page views — skips admin pages so internal use does not pollute data.
function PageViewTracker() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!pathname.startsWith("/admin")) trackPageview(pathname);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <BrowserRouter>
          <PageViewTracker />
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="upload" element={<Upload />} />
              <Route path="search" element={<Search />} />
              <Route path="rti/:id" element={<RTIDetail />} />
              <Route path="check" element={<DuplicateChecker />} />
              <Route path="file-rti" element={<DuplicateChecker />} />
              <Route path="draft-rti" element={<DraftRTI />} />
              <Route path="browse" element={<Browse />} />
              <Route path="login" element={<Login />} />
              <Route path="profile" element={<Profile />} />
              <Route path="departments" element={<Departments />} />
              <Route path="about" element={<About />} />
              <Route path="book-session" element={<BookSessionPage />} />
              <Route path="extension-privacy" element={<ExtensionPrivacy />} />
              <Route path="admin" element={<Admin />} />
              <Route path="admin/entries" element={<AdminUploads />} />
              <Route path="admin/import" element={<AdminImport />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </AuthProvider>
  );
}
