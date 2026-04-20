import React, { useState } from "react";

type Props = {
  nextStep: () => void;
  prevStep: () => void;
  setImageFile: (file: File | null) => void;
};

type FieldErrors = {
  image?: string;
};

export default function ProfileImage({
  nextStep,
  prevStep,
  setImageFile,
}: Props) {
  const [image, setImage] = useState<File | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
      setErrors({});
    }
  };

  const handleNext = () => {
    if (!image) {
      setErrors({ image: "Profile image required" });
      return;
    }

    setImageFile(image); // ✅ pass to parent
    nextStep();
  };

  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-gray-500 text-sm font-bold">Profile Image</h2>

      {errors.image && (
        <p className="text-red-500 text-sm">{errors.image}</p>
      )}

      <input
        type="file"
        onChange={handleFile}
        className="border border-gray-300 rounded p-2 focus:border-blue-500"
      />

      {image && (
        <img
          src={URL.createObjectURL(image)}
          alt="preview"
          className="w-20 h-20 object-cover rounded"
        />
      )}

      <div className="flex justify-between">
        <button
          onClick={prevStep}
          className="bg-blue-500 text-white rounded p-2 hover:bg-blue-600"
        >
          Back
        </button>

        <button
          onClick={handleNext}
          className="bg-blue-500 text-white rounded p-2 hover:bg-blue-600"
        >
          Next
        </button>
      </div>
    </div>
  );
}