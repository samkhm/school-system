import React, { useState } from "react";
import type { FormData } from "../types/userTypes";
import { formatPhone, namesChecker } from "./validators";

type Props = {
  prevStep: () => void;
  formData: FormData;
  updateForm: (data: Partial<FormData>) => void;

  handleSignup: () => void;
  isLoading: boolean;
};

type FieldErrors = {
  guardianName?: string;
  guardianPhone?: string;
};

export default function GuardianInfo({
  prevStep,
  formData,
  updateForm,
  handleSignup,
  isLoading,
}: Props) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [guardian, setGuardian] = useState({
    guardianName: formData.guardianName,
    guardianPhone: formData.guardianPhone,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setGuardian({
      ...guardian,
      [name]: value,
    });

    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
    }));
  };

  const handleSubmit = () => {
    const newErrors: FieldErrors = {};

    const checkName = namesChecker(guardian.guardianName)

    if (!checkName.valid) {
      newErrors.guardianName = checkName.error;
    }

    const phoneCheck = formatPhone(guardian.guardianPhone);

    if (!phoneCheck.valid) {
      newErrors.guardianPhone = phoneCheck.error;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    updateForm(guardian);
    handleSignup();
  };

  
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-gray-500 text-sm font-bold">Guardian Info</h2>

      <div>
        <input
          name="guardianName"
          onChange={handleChange}
          value={guardian.guardianName}
          placeholder="Name"
          className="border border-gray-300 rounded p-2 focus:border-blue-500"
        />
        {errors.guardianName && (
          <p className="text-red-500 text-sm">{errors.guardianName}</p>
        )}
      </div>

      <div>
        <input
          name="guardianPhone"
          onChange={handleChange}
          value={guardian.guardianPhone}
          placeholder="Phone"
          className="border border-gray-300 rounded p-2 focus:border-blue-500"
        />
        {errors.guardianPhone && (
          <p className="text-red-500 text-sm">{errors.guardianPhone}</p>
        )}
      </div>

      <div className="flex justify-between">
        <button
          onClick={prevStep}
          type="button"
          className="bg-blue-500 text-white rounded p-2 hover:bg-blue-600 w-fit self-start"
        >
          Back
        </button>
        <button
          onClick={handleSubmit}
          disabled={isLoading}
          type="button"
          className="bg-blue-500 text-white rounded p-2 hover:bg-blue-600 w-fit self-end"
        >
          {isLoading ? "Submitting..." : "Submit"}
        </button>
      </div>
    </div>
  );
}
