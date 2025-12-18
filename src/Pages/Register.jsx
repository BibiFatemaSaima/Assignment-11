// import React from "react";
// import { useFormAction } from "react-router";

// const Register = () => {
//   const { register, handleSubmit } = useFormAction();
//   const handleRegistration = (data) => {
//     console.log("after register", data);
//   };
//   return (
//     <div>
//       <form onSubmit={handleSubmit(handleRegistration)}>
//         <fieldset className="fieldset">
//           <label className="label">Email</label>
//           <input
//             type="email"
//             {...register("email")}
//             className="input"
//             placeholder="Email"
//           />
//           {/* password */}
//           <label className="label">Password</label>
//           <input
//             type="password"
//             {...register("password")}
//             className="input"
//             placeholder="Password"
//           />
//           <div>
//             <a className="link link-hover">Forgot password?</a>
//           </div>
//           <button className="btn btn-neutral mt-4">Login</button>
//         </fieldset>
//       </form>
//     </div>
//   );
// };

// export default Register;

import React, { useContext, useState } from "react";
import { Link } from "react-router";
import { AuthContext } from "../AuthProvider";
import axios from "axios";

import { auth } from "../firebase/firebase.config";

const Register = () => {
  const { createUser, updateUserProfile } = useContext(AuthContext);
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const photoUrl = e.target.photoUrl;
    const file = photoUrl.files[0];
    console.log(file);

    const res = await axios.post(
      `https://api.imgbb.com/1/upload?key=964b92f6d83e81d495473b3357fba11c`,
      { image: file },
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

     const PhotoUrl = res.data.data.display_url;

    createUser(email, password).then((userCredential) => {
      updateUserProfile(auth.currentUser, {
        displayName: name,
        photoURL: mainPhotoUrl,
      }).catch((error) => {
        console.log(error);
      });
    });

    // ============================
    // 🔥 PASSWORD VALIDATION START
    // ============================

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (!/[A-Z]/.test(password)) {
      setError("Password must contain at least one uppercase letter.");
      return;
    }

    if (!/[a-z]/.test(password)) {
      setError("Password must contain at least one lowercase letter.");
      return;
    }

    // ============================
    // 🔥 PASSWORD VALIDATION END
    // ============================

    createUser(email, password)
      .then((result) => {
        updateUserProfile(name, photoUrl)
          .then(() => {
            console.log("Profile Updated!");
          })
          .catch((err) => console.log(err));
      })
      .catch((error) => {
        setError(error.message);
      });
  };

  return (
    <div className="card bg-base-100 w-full mx-auto max-w-sm shadow-2xl">
      <div className="card-body">
        <h1 className="text-3xl font-bold">Please Register</h1>

        <form onSubmit={handleRegister}>
          <fieldset className="fieldset">
            <label className="label">Name</label>
            <input
              type="text"
              name="name"
              className="input"
              placeholder="Name"
            />

            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Email"
            />

            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              className="input"
              placeholder="Password"
            />

            {/* 🔥 Show password error */}
            {error && <p className="text-red-500 mt-1">{error}</p>}

            <label className="label">Profile Photo URL</label>
            <input
              type="file"
              name="photoUrl"
              className="input"
              placeholder="Photo URL"
            />

            <button className="btn btn-neutral mt-4">Register</button>
          </fieldset>
        </form>

        <p className="mt-2">
          Already have an account?{" "}
          <Link className="text-blue-500" to="/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
