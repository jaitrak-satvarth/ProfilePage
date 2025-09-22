// // import React from "react";
// // import "./App.css";
// // import Login from "./Login";
// // import Register from "./Register";

// // function App() {
// //   return (
// //     <div>
// //       <Login />
// //       <Register />
// //     </div>
// //   );
// // }

// // export default App;

// import React from "react";
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
// } from "react-router-dom";
// import Register from "./Register";
// import VerifyOTP from "./VerifyOTP";
// import Login from "./Login";
// import Profile from "./Profile";

// function App() {
//   return (
//     <Router>
//       <Link to="/">Register</Link>
//       <Link to="/verify">Login(OTP)</Link>
//       <Link to="/profile">Profile</Link>
//       <Routes>
//         <Route path="/" element={<Navigate to="/api" />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/verify-otp" element={<VerifyOTP />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/profile" element={<Profile />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;


// frontend/src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Register from "./Register";
import Verify from "./VerifyOTP";
import Profile from "./Profile";

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Register</Link> <span>  </span>
        <Link to="/verify">Login(OTP)</Link> <span>  </span>
        <Link to="/profile">Profile</Link> <span>  </span>
      </nav>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/verify" element={<Verify />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}
