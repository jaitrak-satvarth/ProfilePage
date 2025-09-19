// // src/components/Register.js
// import React, { useState } from "react";
// import { Link } from "react-router-dom";

// function Register() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Handle registration logic, e.g., send data to API
//     console.log("Registration attempt:", { name, email, password });
//   };

//   return (
//     <div>
//       <h2>Register</h2>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           placeholder="Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />
//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />
//         <button type="submit">Register</button>
//       </form>
//       <p>
//         Already have an account? <Link to="/login">Login</Link>
//       </p>
//     </div>
//   );
// }

// export default Register;

import React, { useState } from "react";
function Register() {
  const [formdata, setformdata] = useState({});
  function handlechange(event) {
    const { name, value } = event.target;
    setformdata({ ...formdata, [name]: value });
  }
  function handlesubmit(e) {
    e.preventDefault();

    const emailregex = /^([a-zA-Z0-9._-]+@[a-zA-Z]+\.[a-zA-Z]{2,4}$)/;
    const passregex = /(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z]).{8,}/;
    if (!emailregex.test(formdata.eid)) {
      alert("Please enter a valid Email ID");
    } else if (!passregex.test(formdata.pass)) {
      alert(
        "Password must contain atleast 8 characters ( Atleast 1 digit, 1 lowercase & 1 uppercase alphabets )"
      );
    } else if (formdata.pass !== formdata.cpass) {
      alert("password and confirm password must be same");
    } else {
      alert("Your form has been submitted.\nEmail: " + formdata.eid);
    }
  }
  return (
    <div>
      <form onSubmit={handlesubmit}>
        <label>Email Id:</label>
        <input type="email" name="eid" onChange={handlechange} />
        <br />
        <label>Password:</label>
        <input type="password" name="pass" onChange={handlechange} />
        <br />
        <label>Confirm Password:</label>
        <input type="password" name="cpass" onChange={handlechange} />
        <br />
        <button type="submit">Submit</button> <br />
      </form>
    </div>
  );
}
export default Register;
