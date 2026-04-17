import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
const Register = () => {
  const nav = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = async (data) => {
    console.log("Form data:", data);

    try {
      const res = await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
        }),
      });

      const result = await res.json();
      console.log(result);
      nav("/login");
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      {/* FORM */}
      <form
        className="relative z-10 w-full max-w-md p-8 rounded-2xl bg-white/10 backdrop-blur-lg border border-blue-400/20 shadow-xl"
        onSubmit={handleSubmit(onSubmit)}
      >
        {/* TITLE */}
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6 tracking-wide">
          CREATE ACCOUNT
        </h2>

        {/* EMAIL */}
        <div className="mb-4">
          <label className="text-sm text-gray-600">EMAIL</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            {...register("email", {
              required: "Email không được để trống",
            })}
            className="mt-2 w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          {errors.email && (
            <p className="text-red-500">{errors.email.message}</p>
          )}
        </div>

        {/* PASSWORD */}
        <div className="mb-2">
          <label className="text-sm text-gray-600">PASSWORD</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            {...register("password", {
              required: "Password không được để trống",
            })}
            className="mt-2 w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          {errors.password && (
            <p className="text-red-500">{errors.password.message}</p>
          )}
        </div>

        {/* FORGOT */}
        <div className="text-right mb-4">
          <span className="text-sm text-blue-500 cursor-pointer hover:underline">
            Forgot password?
          </span>
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition text-white font-semibold"
        >
          Create An Account
        </button>

        {/* EXTRA */}
        <p className="text-center text-gray-500 text-sm mt-4">
          Already have an account?{" "}
          <span className="text-blue-500 cursor-pointer hover:underline">
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

export default Register;
