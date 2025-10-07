import { Routes, Route, Navigate } from "react-router";
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import NotificationPage from './pages/NotificationPage';
import CallPage from './pages/CallPage';
import ChatPage from './pages/ChatPage';
import OnboardingPage from './pages/OnboardingPage';
import toast, { Toaster } from 'react-hot-toast';
import PageLoader from "./components/PageLoader";
import useAuthUser from "./hooks/useAuthUser";
import Layout from "./components/Layout";
import useThemeStore from "./store/useThemeStore";
import Friends from "./pages/Friends";
import { useAppStore } from "./store/useAppStore";
import { useEffect } from "react";





const App = () => {
  const { isLoading, authUser } = useAuthUser();
  const isAuthenticated = Boolean(authUser);
  const isOnboarded = authUser?.isOnboarded;
  const { theme, setTheme } = useThemeStore();
  const { currentPage } = useAppStore();
  useEffect(() => {
    document.title = `LangLearn | ${currentPage}`;
  }, [currentPage]);


  // if (isLoading) {
  //   return <div className="h-screen flex items-center justify-center"></div>;
  // }
  if (isLoading) {
    return <PageLoader />;
  }

  return (
    <div data-theme={theme}>
      {/* <button onClick={()=>setTheme(theme==="light"? "dark":"light")}>theme</button> */}

      <Routes>
        <Route path="/" element={isAuthenticated && isOnboarded ? (<Layout showSidebar={true}><HomePage /></Layout>) : (<Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />)} />
        <Route path="/signup" element={!isAuthenticated ? <SignUpPage /> : <Navigate to={isOnboarded ? "/" : "/onboarding"} />} />
        <Route path="/login" element={
          !isAuthenticated ? <LoginPage /> : <Navigate to={isOnboarded ? "/" : "/onboarding"} />} />
        <Route
          path="/notifications"
          element={isAuthenticated && isOnboarded ?
            (<Layout showSidebar={true}>
              <NotificationPage />
            </Layout>)
            : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )}
        />
        <Route path="/call/:id"
          element={isAuthenticated && isOnboarded ? (
            <CallPage />
          ) : (
            <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
          )} />
        <Route path="/chat/:id" element={
          isAuthenticated && isOnboarded ?
            (<Layout showSidebar={false}>
              <ChatPage />
            </Layout>)
            :
            (<Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />)
        } />
        <Route path="/onboarding" element={isAuthenticated ? (!isOnboarded ? (<OnboardingPage />) : <Navigate to="/" />) : (<Navigate to="/login" />)} />
        <Route path="/friends/" element={
          isAuthenticated && isOnboarded ?
            (<Layout showSidebar={true}>
              <Friends />
            </Layout>)
            :
            (<Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />)
        } />
      </Routes>
      <Toaster />
    </div>
  )
}
export default App;