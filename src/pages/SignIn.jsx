import Lottie from "lottie-react";
import logInLottie from "../assets/image/signIn.json";
import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import Loading from "../components/Loading";
import SocialLogin from "../components/SocialLogin";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

const SignIn = () => {
  const { signInUser, loading } = useContext(AuthContext);
  
  const location = useLocation()
  const navigate = useNavigate()
  const from = location.state || '/'
  console.log('location in sign in page', location)
  

  if (loading) {
    return <Loading />;
  }

  const handleSignIn = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    console.log(email, password);

    // password validation
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return;
    }
    if (!/[A-Z]/.test(password)) {
      toast.error("Password must contain at least one uppercase letter.");
      return;
    }
    if (!/[a-z]/.test(password)) {
      toast.error("Password must contain at least one lowercase letter.");
      return;
    }

    signInUser(email, password)
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "Login Successful!",
          text: "Welcome back!",
          timer: 2000,
          showConfirmButton: false,
        });
        navigate(from)
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="hero bg-base-200 px-4">
      <div className="hero-content flex-col-reverse lg:flex-row-reverse items-center gap-3 md:gap-6 lg:gap-12">
        {/* Animation */}
        <div className="w-full flex justify-center lg:justify-start">
          <Lottie
            className="w-55 md:w-64 lg:w-72"
            animationData={logInLottie}
            loop={true}
          />
        </div>

        {/* Form */}
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <h1 className="text-3xl md:text-4xl font-bold text-center md:text-left">
              Welcome Back!
            </h1>
            <form onSubmit={handleSignIn}>
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                className="input input-bordered"
                placeholder="Email"
                required
              />
              <label className="label">Password</label>
              <input
                type="password"
                name="password"
                className="input input-bordered"
                placeholder="Password"
                required
              />
              <button className="btn btn-neutral mt-4 w-full">Sign In</button>
            </form>

            <p className="text-center mt-4">
              Don’t have an account?
              <Link to="/signUp" className="text-blue-500 text-lg ml-1">
                Sign Up
              </Link>
            </p>
            <SocialLogin from={from}></SocialLogin>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
