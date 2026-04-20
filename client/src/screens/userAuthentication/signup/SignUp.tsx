import React, { useEffect, useState } from "react";
import StudentInfo from "./components/StudentInfo";
import ProfileImage from "./components/ProfileImage";
import GuardianInfo from "./components/GuardianInfo";
import type { SignupFormData } from "./types/userTypes";
import { signupUser } from "../services/user.api";
import { useNavigate } from "react-router-dom"

export default function SignUp({ switchToLogin }: any) {
  type Step = 1 | 2 | 3;
  const [step, setStep] = useState<Step>(1);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const [formData, setFormData] = useState<SignupFormData>({
    first_name: "",
    last_name: "",
    middle_name: "",
    gender: "",
    date_of_birth: "",
    email: "",
    image: null,
    guardian_first_name: "",
    guardian_last_name: "",
    guardian_phone: "",
    password: "",
  });

  const navigate = useNavigate()
  const nextStep = () => {
    setError(null);
    setStep((prev) => (prev < 3 ? ((prev + 1) as Step) : prev));
  };

  const prevStep = () => {
    setError(null);
    setStep((prev) => (prev > 1 ? ((prev - 1) as Step) : prev));
  };

  const handleSignup = async (data: SignupFormData) => {
    setIsLoading(true);
  
    try {
      const payload = new FormData();
  
      // ✅ Explicit mapping (BEST PRACTICE)
      payload.append("first_name", data.first_name);
      payload.append("last_name", data.last_name);
      payload.append("middle_name", data.middle_name);
      payload.append("gender", data.gender);
      payload.append("date_of_birth", data.date_of_birth);
      payload.append("email", data.email);
  
      payload.append("guardian_first_name", data.guardian_first_name);
      payload.append("guardian_last_name", data.guardian_last_name);
      payload.append("guardian_phone", data.guardian_phone);
      payload.append("password", data.password);
  
      // ✅ File
      if (imageFile) {
        payload.append("profile", imageFile);
      }
  
      const response = await signupUser(payload);
  
      if (response.success) {
        setSuccess(`${response.message}. Redirecting...`);
  
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else {
        setError(response.message || "Failed to signup");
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


  const updateForm = (data: Partial<SignupFormData>) => {
    setFormData((prev) => ({
      ...prev,
      ...data,
    }));
  };

  return (
    <div className="w-full flex items-center justify-center p-4
     min-h-screen bg-[#49769F]">
      <div className=" p-4 rounded flex flex-col shadow-md max-w-md w-full
       mx-auto bg-gray-200">
        <p className="text-gray-500 text-center text-sm font-bold">
          Step {step} of 3
        </p>
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        {success && (
          <p className="text-green-500 text-sm text-center">{success}</p>
        )}

        {isLoading && (
          <p className="text-blue-500 text-sm text-center">Signing up...</p>
        )}

        <div>          
          {step === 1 && (
            <StudentInfo
              nextStep={nextStep}
              formData={formData}
              updateForm={updateForm}
            />
          )}

          {step === 2 && (
            <ProfileImage
              nextStep={nextStep}
              prevStep={prevStep}
              setImageFile={setImageFile}
            />
          )}

          {step === 3 && (
            <GuardianInfo
              prevStep={prevStep}
              formData={formData}            
              handleSignup={handleSignup}
              isLoading={isLoading}
            />
          )}
        </div>

        <button type="button" onClick={switchToLogin} className="text-blue-500 underline">Login</button>

      </div>
    </div>
  );
}
