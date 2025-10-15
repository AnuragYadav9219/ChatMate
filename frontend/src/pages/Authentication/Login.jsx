import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { getProfileAction, loginUserAction } from "../../Redux/Auth/auth.action";
import { useNavigate } from "react-router-dom";

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Hmm… that’s not an email 🤔")
    .required("We need your email! 📧"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters 🛡️")
    .required("Password is required! 🔑"),
});

const Login = () => {
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (values, { resetForm }) => {
    try {
      const result = await dispatch(loginUserAction({ data: values }));

      // result.payload now exists
      if (result?.token) {
        console.log("Login Successful ✅", result);
        resetForm();

        // Fetch user profile immediately
        await dispatch(getProfileAction());

        navigate("/home");
      } else {
        console.error("Login failed:", result || "Unknown error");
      }
    } catch (err) {
      console.error("Login error:", err);
    }
  };


  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-tr from-pink-400 via-yellow-200 to-purple-500 overflow-hidden relative">

      {/* Fun Background Circles */}
      <div className="absolute w-72 h-72 bg-pink-300 rounded-full top-[-50px] left-[-50px] opacity-40 animate-pulse"></div>
      <div className="absolute w-96 h-96 bg-yellow-200 rounded-full bottom-[-100px] right-[-100px] opacity-30 animate-pulse"></div>

      <div className="relative w-full max-w-md bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border-4 border-dashed border-purple-400 transform hover:-translate-y-2 hover:rotate-1 transition-all duration-500">

        {/* Welcome */}
        <h2 className="text-3xl font-extrabold text-center mb-2 text-purple-700 drop-shadow-md animate-bounce">
          🎉 Welcome Back! 🎉
        </h2>
        <p className="text-center text-purple-800/80 mb-6 text-sm">
          Login to continue your adventure 🏄‍♂️
        </p>

        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-5">
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-purple-800 font-semibold mb-1"
                >
                  Email 📧
                </label>
                <Field
                  type="email"
                  id="email"
                  name="email"
                  placeholder="yourfun@email.com 😎"
                  className="w-full px-4 py-2 rounded-2xl border-2 border-pink-400 bg-white/30 text-purple-900 placeholder-purple-700 focus:outline-none focus:ring-2 focus:ring-pink-500 hover:bg-white/50 transition-all duration-300"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <label
                  htmlFor="password"
                  className="block text-purple-800 font-semibold mb-1"
                >
                  Password 🔒
                </label>
                <div className="relative flex items-center">
                  <Field
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    placeholder="Secret stuff 🕵️‍♂️"
                    className="w-full px-4 py-2 pr-10 rounded-2xl border-2 border-blue-400 bg-white/30 text-purple-900 placeholder-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:bg-white/50 transition-all duration-300"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 cursor-pointer text-purple-700 hover:text-purple-900"
                    title={showPassword ? "Hide Password 🙈" : "Show Password 👀"}
                  >
                    {showPassword ? <AiOutlineEyeInvisible size={22} /> : <AiOutlineEye size={22} />}
                  </button>
                </div>
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-400 via-yellow-300 to-purple-400 cursor-pointer text-purple-900 font-bold shadow-xl hover:scale-110 hover:rotate-3 transition-all duration-500"
              >
                {isSubmitting ? "Hold tight… zooming in! 🏎️💨" : "Let's Party! 🎉🕺"}
              </button>

              {/* Extra Links */}
              <div className="flex justify-between text-sm text-purple-900/80 mt-3">
                <button
                  onClick={() => navigate("/forgot-password")}
                  className="hover:text-purple-700 cursor-pointer underline"
                >
                  Forgot password? 😅
                </button>
                <button
                  onClick={() => navigate("/register")}
                  className="hover:text-purple-700 cursor-pointer underline"
                >
                  Create account 🎉
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Login;
