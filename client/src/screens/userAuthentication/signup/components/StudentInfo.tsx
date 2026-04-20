import React, { useState } from "react";
import type {  SignupFormData } from "../types/userTypes";
import {
  namesChecker, genderChecker,
  date_of_birthChecker, emailChecker
} from "./validators";

type Props = {
  nextStep: () => void;
  formData: SignupFormData;
  updateForm: (data: Partial<SignupFormData>) => void;
};

type FieldErrors = {
  first_name?: string;
  last_name?: string;
  middle_name?: string;
  gender?: string;
  date_of_birth?: string;
  email?: string;
};
export default function StudentInfo({ nextStep, formData, updateForm }: Props) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [localData, setLocalData] = useState({
    first_name: formData.first_name,
    last_name: formData.last_name,
    middle_name: formData.middle_name,
    gender: formData.gender,
    date_of_birth: formData.date_of_birth,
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

    const first_nameCheck = namesChecker(localData.first_name);
    if (!first_nameCheck.valid) {
      newErrors.first_name = "Enter first name";
    }

    const last_nameCheck = namesChecker(localData.last_name);
    if (!last_nameCheck.valid) {
      newErrors.last_name = "Enter last name";
    }

    const middle_nameCheck = namesChecker(localData.middle_name);
    if (!middle_nameCheck.valid) {
      newErrors.middle_name = "Enter middle name";
    }

    const genderCheck = genderChecker(localData.gender);
    if (!genderCheck.valid) {
      newErrors.gender = genderCheck.error;
    }

    const date_of_birthCheck = date_of_birthChecker(localData.date_of_birth);
    if (!date_of_birthCheck.valid) {
      newErrors.date_of_birth = date_of_birthCheck.error;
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
          name="first_name"
          onChange={handleChange}
          value={localData.first_name}
          placeholder="First name"
          className="border w-full border-gray-300 rounded p-2 focus:border-blue-500"
        />
        {errors.first_name && <p className="text-red-500 text-sm">{errors.first_name}</p>}
      </div>
      <div>
        <input
          name="middle_name"
          onChange={handleChange}
          value={localData.middle_name}
          placeholder="Middle name"
          className="border w-full border-gray-300 rounded p-2 focus:border-blue-500"
        />
        {errors.middle_name && <p className="text-red-500 text-sm">{errors.middle_name}</p>}
      </div>

      <div>
        <input
          name="last_name"
          onChange={handleChange}
          value={localData.last_name}
          placeholder="Last name"
          className="border w-full border-gray-300 rounded p-2 focus:border-blue-500"
        />
        {errors.last_name && <p className="text-red-500 text-sm">{errors.last_name}</p>}
      </div>

      <div className="flex flex-col">
        <div className="w-full border-b border-gray-400 flex items-center justify-center text-gray-500 italic text-md">
          Select gender
        </div>
        <div className=" mt-2">
          <div  className="flex gap-4 items-center justify-evenly mt-2">
          <label className="flex flex-col">
            <input
              type="radio"
              name="gender"
              value="male"
              checked={localData.gender === "male"}
              onChange={handleChange}
            />
            Male
          </label>

          <label className="flex flex-col">
            <input
              type="radio"
              name="gender"
              value="female"
              checked={localData.gender === "female"}
              onChange={handleChange}
            />
            Female
          </label>

          <label className="flex flex-col">
            <input
              type="radio"
              name="gender"
              value="other"
              checked={localData.gender === "other"}
              onChange={handleChange}
            />
            Other
          </label>
          </div>


          {errors.gender && (
            <p className="text-red-500 text-sm">{errors.gender}</p>
          )}
        </div>


      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-600">Date of Birth</label>

        <input
          type="date"
          name="date_of_birth"
          value={localData.date_of_birth}
          onChange={handleChange}
          max={new Date().toISOString().split("T")[0]}
          className="border border-gray-300 rounded p-2"
        />

        {errors.date_of_birth && (
          <p className="text-red-500 text-sm">{errors.date_of_birth}</p>
        )}
      </div>

      <div>
        <input
          name="email"
          onChange={handleChange}
          value={localData.email}
          placeholder="Email"
          className="border w-full border-gray-300 rounded p-2 focus:border-blue-500"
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
