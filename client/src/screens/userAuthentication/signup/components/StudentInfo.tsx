import React, { useState } from "react";
import type { FormData } from "../types/userTypes";
import { namesChecker, emailChecker } from "./validators";

type Props = {
  nextStep: () => void;
  formData: FormData;
  updateForm: (data: Partial<FormData>) => void;
};

type FieldErrors = {
  fname?: string;
  lname?: string;
  email?: string;
};
export default function StudentInfo({ nextStep, formData, updateForm }: Props) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [localData, setLocalData] = useState({
    fname: formData.fname,
    lname: formData.lname,
    email: formData.email,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLocalData({
      ...localData,
      [name]: value,
    });

    // this removes error as user types
    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
    }));
  };

  const handleNext = () => {
    const newErrors: FieldErrors = {};

    const fnameCheck = namesChecker(localData.fname);
    if (!fnameCheck.valid) {
      newErrors.fname = fnameCheck.error;
    } 

    const lnameCheck = namesChecker(localData.lname);
    if (!lnameCheck.valid) {
      newErrors.lname = lnameCheck.error;
    }    

    const emailCheck = emailChecker(localData.email);
    if (!emailCheck.valid) {
      newErrors.email = emailCheck.error;
    }   

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    updateForm(localData);
    nextStep();
  };

  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-gray-500 text-sm font-bold">Student Info</h2>

      <div>
        <input
          name="fname"
          onChange={handleChange}
          value={localData.fname}
          placeholder="First name"
          className="border border-gray-300 rounded p-2 focus:border-blue-500"
        />
        {errors.fname && <p className="text-red-500 text-sm">{errors.fname}</p>}
      </div>

      <div>
        <input
          name="lname"
          onChange={handleChange}
          value={localData.lname}
          placeholder="Last name"
          className="border border-gray-300 rounded p-2 focus:border-blue-500"
        />
        {errors.lname && <p className="text-red-500 text-sm">{errors.lname}</p>}
      </div>
      <div>
        <input
          name="email"
          onChange={handleChange}
          value={localData.email}
          placeholder="Email"
          className="border border-gray-300 rounded p-2 focus:border-blue-500"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
      </div>

      <button
        onClick={handleNext}
        className="bg-blue-500 text-white rounded p-2 hover:bg-blue-600 w-fit self-end"
      >
        Next
      </button>
    </div>
  );
}
