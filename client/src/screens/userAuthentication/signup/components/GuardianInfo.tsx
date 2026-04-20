import React, { useState } from "react";
import type { SignupFormData } from "../types/userTypes";
import {
  formatPhone,
  namesChecker,
  passwordChecker,
  confirmPasswordChecker,
  getPasswordStrength,
} from "./validators";

type Props = {
  prevStep: () => void;
  formData: SignupFormData;
  handleSignup: (data: SignupFormData) => void;
  isLoading: boolean;
};

export default function GuardianInfo({
  prevStep,
  formData,
  handleSignup,
  isLoading,
}: Props) {
  const [errors, setErrors] = useState<any>({});
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const [showConfirm, setShowConfirm] = useState<boolean>(false)

  const [guardian, setGuardian] = useState({
    guardian_first_name: formData.guardian_first_name,
    guardian_last_name: formData.guardian_last_name,
    guardian_phone: formData.guardian_phone,
    password: formData.password,
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setGuardian((prev) => ({ ...prev, [name]: value }));

    setErrors((prev: any) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = () => {
    const newErrors: any = {};

    const first = namesChecker(guardian.guardian_first_name);
    const last = namesChecker(guardian.guardian_last_name);
    const phone = formatPhone(guardian.guardian_phone);
    const pass = passwordChecker(guardian.password);
    const confirm = confirmPasswordChecker(
      guardian.password,
      guardian.confirmPassword
    );

    if (!first.valid) newErrors.guardian_first_name = first.error;
    if (!last.valid) newErrors.guardian_last_name = last.error;
    if (!phone.valid) newErrors.guardian_phone = phone.error;
    if (!pass.valid) newErrors.password = pass.error;
    if (!confirm.valid) newErrors.confirmPassword = confirm.error;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // ✅ FIX: Build FINAL DATA (no async issues)
    const finalData: SignupFormData = {
      ...formData,
      guardian_first_name: first.value!,
      guardian_last_name: last.value!,
      guardian_phone: phone.value!,
      password: pass.value!,
    };

    handleSignup(finalData);
  };

  const strength = getPasswordStrength(guardian.password);

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-gray-600 text-sm font-bold text-center">
        Guardian Info
      </h2>
  
      {/* First Name */}
      <div className="flex flex-col">
        <input
          name="guardian_first_name"
          onChange={handleChange}
          value={guardian.guardian_first_name}
          placeholder="First name"
          className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.guardian_first_name && (
          <p className="text-red-500 text-xs mt-1">
            {errors.guardian_first_name}
          </p>
        )}
      </div>
  
      {/* Last Name */}
      <div className="flex flex-col">
        <input
          name="guardian_last_name"
          onChange={handleChange}
          value={guardian.guardian_last_name}
          placeholder="Last name"
          className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.guardian_last_name && (
          <p className="text-red-500 text-xs mt-1">
            {errors.guardian_last_name}
          </p>
        )}
      </div>
  
      {/* Phone */}
      <div className="flex flex-col">
        <input
          name="guardian_phone"
          onChange={handleChange}
          value={guardian.guardian_phone}
          placeholder="Phone (07XXXXXXXX)"
          className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.guardian_phone && (
          <p className="text-red-500 text-xs mt-1">
            {errors.guardian_phone}
          </p>
        )}
      </div>
  
      {/* Password */}
      <div className="flex flex-col relative">
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          value={guardian.password}
          onChange={handleChange}
          placeholder="Password"
          className="border border-gray-300 rounded p-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
  
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute right-3 top-2 text-gray-500"
        >
          {showPassword ? "🙈" : "👁️"}
        </button>
  
        {errors.password && (
          <p className="text-red-500 text-xs mt-1">{errors.password}</p>
        )}
      </div>
  
      {/* Confirm Password */}
      <div className="flex flex-col relative">
        <input
          type={showConfirm ? "text" : "password"}
          name="confirmPassword"
          value={guardian.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm Password"
          className="border border-gray-300 rounded p-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
  
        <button
          type="button"
          onClick={() => setShowConfirm((prev) => !prev)}
          className="absolute right-3 top-2 text-gray-500"
        >
          {showConfirm ? "🙈" : "👁️"}
        </button>
  
        {errors.confirmPassword && (
          <p className="text-red-500 text-xs mt-1">
            {errors.confirmPassword}
          </p>
        )}
      </div>
  
      {/* Password Strength */}
      {guardian.password && (
        <div className="flex flex-col gap-1">
          <p className="text-xs">
            Strength:{" "}
            <span
              className={
                strength === "weak"
                  ? "text-red-500"
                  : strength === "medium"
                  ? "text-yellow-500"
                  : "text-green-500"
              }
            >
              {strength}
            </span>
          </p>
  
          <div className="w-full h-2 bg-gray-300 rounded">
            <div
              className={`h-2 rounded ${
                strength === "weak"
                  ? "w-1/3 bg-red-500"
                  : strength === "medium"
                  ? "w-2/3 bg-yellow-500"
                  : "w-full bg-green-500"
              }`}
            />
          </div>
        </div>
      )}
  
      {/* Buttons */}
      <div className="flex justify-between mt-2">
        <button
          onClick={prevStep}
          type="button"
          className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
        >
          Back
        </button>
  
        <button
          onClick={handleSubmit}
          disabled={isLoading}
          type="button"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
        >
          {isLoading ? "Submitting..." : "Submit"}
        </button>
      </div>
    </div>
  );
}