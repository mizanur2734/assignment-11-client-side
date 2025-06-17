import signUpImg from "../assets/image/signUp.json";
import Lottie from "lottie-react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Swal from "sweetalert2";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Loading from "../components/Loading";
import SocialLogin from "../components/SocialLogin";
import { toast } from "react-toastify";


const SignUp = () => {
  const { createUser, setUser, profile, loading } = useContext(AuthContext);

  const location = useLocation()
    const navigate = useNavigate()
    const from = location.state || '/'
    console.log('location in sign in page', location)

  if(loading){
        return <Loading/>
    }

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const fullName = form.fullName.value;
    const email = form.email.value;
    const photoURL = form.photoURL.value;
    const password = form.password.value;
    console.log(fullName, email, photoURL, password);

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

    // create user
    createUser(email, password)
      .then((userCredential) => {
        const user = userCredential.user
        Swal.fire({
      icon: 'success',
      title: 'Register Successful!',
      text: 'Welcome back!',
      timer: 2000,
      showConfirmButton: false
    });
    navigate(from)

        // profile
        profile({
          displayName: fullName,
          photoURL: photoURL,
        })
          // updateProfile
          .then(() => {
            const updateProfile = {
              ...user,
              displayName: fullName,
              photoURL: photoURL,
            };
            setUser(updateProfile);
          })
          .catch((error) => {
            console.log(error);
          });
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="hero bg-base-200">
      <div className="hero-content flex-col-reverse lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <Lottie
          className="w-55 md:w-64 lg:w-72"
            animationData={signUpImg}
            alt="Sign UP"
            loop={true}
          ></Lottie>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <h1 className="text-[40px] font-bold">Register Now !</h1>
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
              <button className="btn btn-neutral mt-4">Sign Up</button>
            </form>
            <p>
              Already have an account?
              <Link to="/signIn" className="text-lg">
                <span className="text-blue-500"> Login</span>
                <span> Here</span>
              </Link>
            </p>
          <SocialLogin></SocialLogin>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
