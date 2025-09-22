// // // // src/components/Register.js
// // // import React, { useState } from "react";
// // // import { Link } from "react-router-dom";

// // // function Register() {
// // //   const [name, setName] = useState("");
// // //   const [email, setEmail] = useState("");
// // //   const [password, setPassword] = useState("");

// // //   const handleSubmit = (e) => {
// // //     e.preventDefault();
// // //     // Handle registration logic, e.g., send data to API
// // //     console.log("Registration attempt:", { name, email, password });
// // //   };

// // //   return (
// // //     <div>
// // //       <h2>Register</h2>
// // //       <form onSubmit={handleSubmit}>
// // //         <input
// // //           type="text"
// // //           placeholder="Name"
// // //           value={name}
// // //           onChange={(e) => setName(e.target.value)}
// // //         />
// // //         <input
// // //           type="email"
// // //           placeholder="Email"
// // //           value={email}
// // //           onChange={(e) => setEmail(e.target.value)}
// // //         />
// // //         <input
// // //           type="password"
// // //           placeholder="Password"
// // //           value={password}
// // //           onChange={(e) => setPassword(e.target.value)}
// // //         />
// // //         <button type="submit">Register</button>
// // //       </form>
// // //       <p>
// // //         Already have an account? <Link to="/login">Login</Link>
// // //       </p>
// // //     </div>
// // //   );
// // // }

// // // export default Register;

// // import React, { useState } from "react";
// // function Register() {
// //   const [formdata, setformdata] = useState({});
// //   function handlechange(event) {
// //     const { name, value } = event.target;
// //     setformdata({ ...formdata, [name]: value });
// //   }
// //   function handlesubmit(e) {
// //     e.preventDefault();

// //     const emailregex = /^([a-zA-Z0-9._-]+@[a-zA-Z]+\.[a-zA-Z]{2,4}$)/;
// //     const passregex = /(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z]).{8,}/;
// //     if (!emailregex.test(formdata.eid)) {
// //       alert("Please enter a valid Email ID");
// //     } else if (!passregex.test(formdata.pass)) {
// //       alert(
// //         "Password must contain atleast 8 characters ( Atleast 1 digit, 1 lowercase & 1 uppercase alphabets )"
// //       );
// //     } else if (formdata.pass !== formdata.cpass) {
// //       alert("password and confirm password must be same");
// //     } else {
// //       alert("Your form has been submitted.\nEmail: " + formdata.eid);
// //     }
// //   }
// //   return (
// //     <div>
// //       <form onSubmit={handlesubmit}>
// //         <label>Email Id:</label>
// //         <input type="email" name="eid" onChange={handlechange} />
// //         <br />
// //         <label>Password:</label>
// //         <input type="password" name="pass" onChange={handlechange} />
// //         <br />
// //         <label>Confirm Password:</label>
// //         <input type="password" name="cpass" onChange={handlechange} />
// //         <br />
// //         <button type="submit">Submit</button> <br />
// //       </form>
// //     </div>
// //   );
// // }
// // export default Register;

// import React, { useState } from "react";
// import { useNavigate } from 'react-router-dom';
// import { registerUser } from "./api";

// function Register() {
//   const [form, setForm] = useState({ username: "", email: "", password: "", confirmPassword: "" });
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({...form, [e.target.name]: e.target.value});
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
//       alert("Enter valid email");
//       return;
//     }
//     // if (form.password.length < 8) {
//     //   alert("Password must be at least 8 characters");
//     //   return;
//     // }
//     if (form.password !== form.confirmPassword) {
//       alert("Passwords do not match");
//       return;
//     }
//     const result = await registerUser({
//       username: form.username,
//       email: form.email,
//       password: form.password
//     });
//     if (result.message) {
//       alert(result.message);
//       // Go to verify OTP page, passing username maybe
//       navigate("/verify-otp", { state: { username: form.username } });
//     } else {
//       alert("Registration failed: " + (result.error || "Unknown error"));
//     }
//   };

//   return (
//     <div>
//       <h2>Register</h2>
//       <form onSubmit={handleSubmit}>
//         <input name="username" placeholder="Username" value={form.username} onChange={handleChange} required />
//         <input name="email" placeholder="Email" type="email" value={form.email} onChange={handleChange} required />
//         <input name="password" placeholder="Password" type="password" value={form.password} onChange={handleChange} required />
//         <input name="confirmPassword" placeholder="Confirm Password" type="password" value={form.confirmPassword} onChange={handleChange} required />
//         <button type="submit">Register</button>
//       </form>
//     </div>
//   );
// }

// export default Register;

// frontend/src/pages/Register.jsx
import React, { useState } from "react";
import API from "./api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    localStorage.setItem("username", username);
    setMessage("Registering...");
    try {
      await API.post("register/", { username, email, password });
      setMessage(
        "Registered. OTP sent to your email (check server console in dev)."
      );
      navigate("/verify"); // go to OTP verify page
    } catch (err) {
      console.error(err);
      const detail = err.response?.data || err.message;
      setMessage(typeof detail === "string" ? detail : JSON.stringify(detail));
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={submit}>
        <input
          placeholder="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          placeholder="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          placeholder="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Register</button>
      </form>
      <div>{message}</div>
    </div>
  );
}
