import React, { useState } from "react";
import "./Login.css";

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "firebase/auth";

import { auth } from "../firebase";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signIn = (e) => {
    e.preventDefault();

    signInWithEmailAndPassword(
      auth,
      email,
      password
    )
      .then((userAuth) => {
        alert("Signed In");
      })
      .catch((error) =>
        alert(error.message)
      );
  };

  const register = (e) => {
    e.preventDefault();

    createUserWithEmailAndPassword(
      auth,
      email,
      password
    )
      .then((userAuth) => {
        alert("Account Created");
      })
      .catch((error) =>
        alert(error.message)
      );
  };

  return (
    <div className="login">
      <div className="login_box">

        <h1>Sign In</h1>

        <form>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button
            type="submit"
            onClick={signIn}
          >
            Sign In
          </button>

          <h4>
            <span className="gray">
              New to Netflix?
            </span>

            <span
              className="link"
              onClick={register}
            >
              Sign Up now.
            </span>
          </h4>

        </form>
      </div>
    </div>
  );
}

export default Login;