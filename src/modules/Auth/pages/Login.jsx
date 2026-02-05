import { useFormik } from "formik";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import RouteConstants from "../../../routes/RouteConstants";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../../firebase";
import cookies from "js-cookie";
import { useDispatch } from "react-redux";
import { setIsAuth, setUserData } from "../slice/authSlice";

const initialValues = {
  email: "",
  password: "",
};

const Login = () => {
  const [loading, setLoading] = useState();

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const validationSchema = Yup.object({
    email: Yup.string()
      .trim()
      .email("Please enter valid email address.")
      .required("Please enter email."),
    password: Yup.string().trim().required("Please enter password."),
  });

  const onSubmit = async () => {
    try {
      setLoading(true);
      const res = await signInWithEmailAndPassword(
        auth,
        values.email,
        values.password
      );
      if (res) {
        console.log("res", res);
        const user = {
          uid: res?.user?.uid,
          name: res?.user?.displayName,
          email: res?.user?.email,
        };
        cookies.set("user", JSON.stringify(user));
        cookies.set("token", res.user?.accessToken);
        dispatch(setIsAuth(true));
        dispatch(setUserData(user));
        setLoading(false);
        navigate(RouteConstants.HOME);
      }
    } catch (err) {
      setLoading(false);
      console.log("err", err);
    }
  };

  const { values, errors, setFieldValue, validateField, handleSubmit } =
    useFormik({
      initialValues,
      validationSchema,
      onSubmit,
      validateOnBlur: false,
      validateOnChange: false,
      validateOnMount: false,
    });
  return (
    <>
      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          {/* <img
            alt="Your Company"
            src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
            className="mx-auto h-10 w-auto"
          /> */}
          <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900">
            Sign in to your account
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="email"
                className="block text-sm/6 font-medium text-gray-900"
              >
                Email address
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="email"
                  autoComplete="email"
                  onChange={(e) => {
                    setFieldValue("email", e.target.value).then(() =>
                      validateField("email")
                    );
                  }}
                  value={values?.email}
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
                {errors?.email && (
                  <span className="text-red-500 text-sm">{errors.email}</span>
                )}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Password
                </label>
                <div className="text-sm">
                  <Link className="font-semibold text-indigo-600 hover:text-indigo-500">
                    Forgot password?
                  </Link>
                </div>
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  onChange={(e) => {
                    setFieldValue("password", e.target.value).then(() =>
                      validateField("password")
                    );
                  }}
                  value={values?.password}
                  autoComplete="current-password"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
                {errors?.password && (
                  <label className="text-red-500 text-sm">
                    {errors.password}
                  </label>
                )}
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="flex w-full cursor-pointer justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm/6 text-gray-500">
            Not a member?{" "}
            <Link
              to={RouteConstants.SIGNUP}
              className="font-semibold text-indigo-600 hover:text-indigo-500"
            >
              Start a 14 day free trial
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;
