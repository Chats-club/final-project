import React from "react";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const onSubmit = async (data) => {
    try {
      const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      console.log(result.user.email);

      // ❌ check lỗi
      if (!res.ok) {
        alert(result);
        return;
      }

      // ✅ lưu token
      localStorage.setItem("token", result.accessToken);
      localStorage.setItem("user", JSON.stringify(result.user));

      // ✅ chuyển trang
      navigate("/user/${result.user.id}");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-black">
      {/* BACKGROUND COIN */}
      <img
        src="/assets/coin-bg.jpg" // 👉 đổi đúng path ảnh coin của bạn
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* OVERLAY XANH */}
      <div className="absolute inset-0 bg-gradient from-blue-900/80 via-black/70 to-blue-800/80"></div>

      {/* FORM */}
      <form
        className="relative z-10 w-full max-w-md p-8 rounded-2xl bg-white/10 backdrop-blur-lg border border-blue-400/20 shadow-xl"
        onSubmit={handleSubmit(onSubmit)}
      >
        {/* TITLE */}
        <h2 className="text-3xl font-bold text-center text-white mb-6 tracking-wide">
          LOGIN
        </h2>

        {/* USERNAME */}
        <div className="mb-4">
          <label className="text-sm text-blue-200">EMAIL</label>
          <div className="flex items-center mt-2 bg-white/10 border border-blue-400/30 rounded-lg px-3">
            <UserOutlined className="text-blue-300" />
            <input
              type="email"
              placeholder="Enter your username"
              className="w-full px-3 py-2 bg-transparent text-white focus:outline-none"
              {...register("email", {
                required: "Email không được để trống",
              })}
            />
          </div>
        </div>

        {/* PASSWORD */}
        <div className="mb-2">
          <label className="text-sm text-blue-200">PASSWORD</label>
          <div className="flex items-center mt-2 bg-white/10 border border-blue-400/30 rounded-lg px-3">
            <LockOutlined className="text-blue-300" />
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-3 py-2 bg-transparent text-white focus:outline-none"
              {...register("password", {
                required: "Password không được để trống",
              })}
            />
          </div>
        </div>

        {/* FORGOT */}
        <div className="text-right mb-4">
          <span className="text-sm text-blue-400 cursor-pointer hover:underline">
            Forgot password?
          </span>
        </div>

        {/* BUTTON */}
        <button className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition text-white font-semibold tracking-wide shadow-md hover:shadow-blue-500/40">
          Login
        </button>

        {/* EXTRA */}
        <p className="text-center text-blue-200 text-sm mt-4">
          Don’t have an account?{" "}
          <span className="text-blue-400 cursor-pointer hover:underline">
            Register
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
