import React, { useState } from "react";
import StudentInfo from "./components/StudentInfo";
import ProfileImage from "./components/ProfileImage";
import GuardianInfo from "./components/GuardianInfo";
import type { FormData } from "./types/userTypes";
import { signupUser } from "../services/user.api";

export default function SignUp() {
  type Step = 1 | 2 | 3;
  const [step, setStep] = useState<Step>(1);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [formData, setFormData] = useState<FormData>({
    fname: "",
    lname: "",
    email: "",
    image: null,
    guardianName: "",
    guardianPhone: "",
  });

  const nextStep = () => {
    setError(null);
    setStep((prev) => (prev < 3 ? ((prev + 1) as Step) : prev));
  };

  const prevStep = () => {
    setError(null);
    setStep((prev) => (prev > 1 ? ((prev - 1) as Step) : prev));
  };

  const handleSignup = async (): Promise<void> => {
    console.log(formData)
    setIsLoading(true);
    try {
      const response = await signupUser(formData);
      if (response.success) {
        setSuccess(response.message);
        setError(null);
      } else {
        setError(response.error || "Failed to signup");
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleForm = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    if (
      !formData.fname ||
      !formData.email ||
      !formData.image ||
      !formData.guardianName ||
      !formData.guardianPhone
    ) {
      setError("Please complete all steps");
      return;
    }

    handleSignup();
  };

  const removeGlobalError = () => {
    setError("");
    return;
  };

  const updateForm = (data: Partial<FormData>) => {
    setFormData((prev) => ({
      ...prev,
      ...data,
    }));
  };

  return (
    <div className="w-full flex items-center justify-center min-h-screen bg-[#49769F]">
      <div className=" p-4 rounded flex flex-col shadow-md max-w-md w-full mx-auto bg-gray-200">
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
        <form onSubmit={handleForm} onClick={removeGlobalError}>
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
              updateForm={updateForm}
            />
          )}

          {step === 3 && (
            <GuardianInfo
              prevStep={prevStep}
              formData={formData}
              updateForm={updateForm}
              handleSignup={handleSignup}
              isLoading={isLoading}
            />
          )}
        </form>
      </div>
    </div>
  );
}
