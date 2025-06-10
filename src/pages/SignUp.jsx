import React from "react";
import logInLottie from "../assets/image/signIn.json";
import { Link } from "react-router";
import Lottie from "lottie-react";
const SignUp = () => {

    const handleRegister = e => {
        e.preventDefault()
        const form = e.target 
        const fullName = form.fullName.value 
        const email = form.email.value
        const photoURL = form.photoURL.value 
        const password = form.password.value 
        console.log(fullName, email, photoURL, password)
    }

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <Lottie 
            style={{ width: "220px" }}
            animationData={logInLottie}
            loop={true}
          ></Lottie>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <h1 className="text-[40px] font-bold">
              Register Now !
            </h1>
            <form onSubmit={handleRegister} className="fieldset">
            <label className="label">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  className="input"
                  placeholder="Your Name"
                />
                <label className="label">Email</label>
              <input
                type="email"
                name="email"
                className="input"
                placeholder="Email"
              />
                <label className="label">Photo URL</label>
                <input
                  type="text"
                  name="photoURL"
                  placeholder="https://your-photo-url.com"
                  className="input"
                />
              <label className="label">Password</label>
              <input
                type="password"
                name="password"
                className="input"
                placeholder="Password"
              />
              <button className="btn btn-neutral mt-4">Sign In</button>
            </form>
            <p>
              Don’t have an account?{" "}
              <Link to="/signIn" className="text-blue-500 text-lg">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
