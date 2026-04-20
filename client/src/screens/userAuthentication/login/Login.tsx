import React, { useEffect, useState } from "react";
import type { LoginFormData } from "../signup/types/userTypes";
import { loginUser } from "../services/user.api";

export default function Login({ switchToSignUp }: any) {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const [formData, setFormData] = useState<LoginFormData>({
    identifier: "",
    password: "",
  });

  const handleLogin = async (): Promise<void> => {
    setIsLoading(true);

    try {
      // ✅ JSON payload (NOT FormData)
      const payload = {
        identifier: formData.identifier,
        password: formData.password,
      };

      const response = await loginUser(payload);

      if (response.success) {
        setSuccess(response.message);
        console.log(response.token)
        localStorage.setItem("token", response.token)
        setError(null);
      } else {
        setError(response.message || "Failed to login");
      }
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Something went wrong";

      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => setSuccess(""), 2000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(""), 2000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const handleForm = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    if (!formData.identifier || !formData.password) {
      setError("Please fill all fields!");
      return;
    }

    handleLogin();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="w-full flex items-center justify-center p-4
     min-h-screen bg-[#49769F]">
      <div className="p-4 rounded flex flex-col shadow-md 
      max-w-md w-full mx-auto bg-gray-200">
        <div className="flex items-center justify-center 
        border-b-2 border-gray-400 mb-4">

        <h3>Login</h3>
        </div>
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        {success && (
          <p className="text-green-500 text-sm text-center">{success}</p>
        )}

        {isLoading && (
          <p className="text-blue-500 text-sm text-center">Login...</p>
        )}

        <form onSubmit={handleForm} className="flex flex-col gap-3">
          {/* Identifier */}
          <input
            name="identifier"
            onChange={handleChange}
            value={formData.identifier}
            placeholder="Email/Phone"
            className="border w-full border-gray-500 rounded p-2 focus:border-blue-500"
          />

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="border border-gray-500 p-2 w-full rounded"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-2 top-2 text-sm"
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>

          <button
            type="submit"
            className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
          >
            Login
          </button>
        </form>
        <button type="button" onClick={switchToSignUp} className="text-blue-500 underline">Signup</button>
      </div>
    </div>
  );
}