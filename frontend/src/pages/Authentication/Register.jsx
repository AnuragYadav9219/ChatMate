import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { registerUserAction } from "../../Redux/Auth/auth.action";
import { useNavigate, Link } from "react-router-dom";

// Validation Schema
const validationSchema = Yup.object({
  firstName: Yup.string()
    .min(2, "Too short 🤏")
    .required("Tell us your first name! 🥳"),
  lastName: Yup.string()
    .min(2, "Too short 🤏")
    .required("Last name is required! 😎"),
  email: Yup.string()
    .email("Hmm… that’s not an email 🤔")
    .required("We need your email 📧"),
  gender: Yup.string().required("Pick a side! 😉"),
  password: Yup.string()
    .min(6, "At least 6 chars 🛡️")
    .required("Password needed! 🔑"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords don’t match! 😢")
    .required("Confirm your password 📝"),
});

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (values, { resetForm }) => {
    dispatch(registerUserAction({ data: values }));
    alert("🎉 Welcome to ChatMate! 🎊");
    resetForm();
    navigate("/login"); // Navigate to login after registration
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-pink-300 via-yellow-200 to-purple-300 animate-gradient-x">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-8 border-4 border-dashed border-purple-400 transform hover:-translate-y-2 hover:rotate-1 transition-all duration-500">
        
        <h2 className="text-2xl font-bold text-center mb-3 text-purple-700 drop-shadow-md animate-bounce">
          🎉 Join the Party! 🎉
        </h2>
        <p className="text-center text-purple-800/80 mb-5 text-sm">
          Meet friends, share stories, and laugh together 😎
        </p>

        <Formik
          initialValues={{
            firstName: "",
            lastName: "",
            email: "",
            gender: "",
            password: "",
            confirmPassword: "",
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-4">
              
              {/* Names */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Field
                    type="text"
                    name="firstName"
                    placeholder="👶 First Name"
                    className="w-full px-3 py-2 rounded-xl border-none bg-pink-100 placeholder-purple-500 text-purple-800 focus:outline-none focus:ring-2 focus:ring-pink-400 shadow-inner"
                  />
                  <ErrorMessage
                    name="firstName"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>
                <div>
                  <Field
                    type="text"
                    name="lastName"
                    placeholder="👦 Last Name"
                    className="w-full px-3 py-2 rounded-xl border-none bg-yellow-100 placeholder-purple-500 text-purple-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-inner"
                  />
                  <ErrorMessage
                    name="lastName"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <Field
                  type="email"
                  name="email"
                  placeholder="📧 Email"
                  className="w-full px-3 py-2 rounded-xl border-none bg-green-100 placeholder-purple-500 text-purple-800 focus:outline-none focus:ring-2 focus:ring-green-400 shadow-inner"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              {/* Gender */}
              <div className="text-purple-800 text-sm">
                <span className="font-bold mb-1 block">Gender 🎭</span>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2">
                    <Field
                      type="radio"
                      name="gender"
                      value="Male"
                      className="accent-pink-500"
                    />
                    Male 🧑
                  </label>
                  <label className="flex items-center gap-2">
                    <Field
                      type="radio"
                      name="gender"
                      value="Female"
                      className="accent-purple-500"
                    />
                    Female 👩
                  </label>
                </div>
                <ErrorMessage
                  name="gender"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Field
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="🔒 Password"
                  className="w-full px-3 py-2 rounded-xl border-none bg-blue-100 placeholder-purple-500 text-purple-800 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-inner pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute cursor-pointer right-3 top-2/4 -translate-y-2/4 text-purple-700 hover:text-purple-900"
                  title={showPassword ? "Hide Password 🙈" : "Show Password 👀"}
                >
                  {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
                </button>
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              {/* Confirm Password */}
              <div className="relative">
                <Field
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="🔑 Confirm Password"
                  className="w-full px-3 py-2 rounded-xl border-none bg-purple-100 placeholder-purple-500 text-purple-800 focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-2/4 -translate-y-2/4 text-purple-700 hover:text-purple-900"
                  title={showConfirmPassword ? "Hide Password 🙈" : "Show Password 👀"}
                >
                  {showConfirmPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
                </button>
                <ErrorMessage
                  name="confirmPassword"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2 rounded-2xl bg-gradient-to-r cursor-pointer from-pink-400 via-yellow-300 to-purple-400 text-purple-900 font-bold shadow-lg hover:scale-110 hover:rotate-1 transition-all duration-500"
              >
                {isSubmitting ? "🎉 Joining..." : "🎊 Join Now!"}
              </button>

              <div className="text-center text-xs text-purple-900/80 mt-2">
                Already part of the fun?{" "}
                <button
                  onClick={() => navigate("/login")}
                  className="underline cursor-pointer hover:text-purple-700"
                >
                  Login
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Register;
