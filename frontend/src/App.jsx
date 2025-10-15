// import { Route, Routes, Navigate } from "react-router-dom";
// import Authentication from "./pages/Authentication/Authentication";
// import HomePage from "./pages/Homepage/HomePage";
// import Message from "./pages/Message/Message";
// import { useDispatch, useSelector } from "react-redux";
// import { getProfileAction } from "./Redux/Auth/auth.action";
// import { useEffect } from "react";

// const App = () => {
//   const dispatch = useDispatch();
//   const auth = useSelector(store => store.auth);

//   useEffect(() => {
//     const token = localStorage.getItem("jwt");
//     if (token && !auth.user && !auth.loading) {
//       dispatch(getProfileAction()); 
//     }
//   }, [dispatch, auth.user]);

//   return (
//     <Routes>
//       {/* Protected Routes */}
//       <Route
//         path="/home"
//         element={auth.user ? <HomePage /> : <Navigate to="/" />}
//       />
//       <Route
//         path="/message"
//         element={auth.user ? <Message /> : <Navigate to="/" />}
//       />
//       {/* Auth Route */}
//       <Route path="/*" element={auth.user ? <Navigate to="/home" /> : <Authentication />} />
//       {/* Catch-all */}
//       <Route path="*" element={<Navigate to="/" />} />
//     </Routes>
//   );
// };

// export default App;

















import { Routes, Route, Navigate } from "react-router-dom";
import Authentication from "./pages/Authentication/Authentication";
import HomePage from "./pages/Homepage/HomePage";
import Reels from "./components/Reels/Reels";
import CreateReelsForm from "./components/Reels/CreateReelsForm";
import Profile from "./pages/Profile/Profile";
import Message from "./pages/Message/Message";
import { useDispatch, useSelector } from "react-redux";
import { getProfileAction } from "./Redux/Auth/auth.action";
import { useEffect } from "react";

const App = () => {
  const dispatch = useDispatch();
  const auth = useSelector((store) => store.auth);

  useEffect(() => {
    const token = localStorage.getItem("jwt");
    if (token && !auth.user && !auth.loading) {
      dispatch(getProfileAction());
    }
  }, [dispatch, auth.user, auth.loading]);

  return (
    <Routes>
      {/* Public Route */}
      <Route
        path="/"
        element={auth.user ? <Navigate to="/home" /> : <Authentication />}
      />

      {/* Protected Routes */}
      <Route path="/*" element={auth.user ? <HomePage /> : <Navigate to="/" />}>
        <Route path="home" element={<div>Home Page Content</div>} />
        <Route path="reels" element={<Reels />} />
        <Route path="create-reels" element={<CreateReelsForm />} />
        {/* <Route path="profile/:id" element={<Profile />} /> */}
        <Route path="profile" element={<Profile />} />
        <Route path="message" element={<Message />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default App;
