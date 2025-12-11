"use client";

import { useState } from "react";
import { StepOne } from "./_components/Stepone";
import { StepTwo } from "./_components/StepTwo";
import { StepThree } from "./_components/StepThree";
import { StepFour } from "./_components/StepFour";

const FormPage = () => {
  const [step, setStep] = useState(1);

  const handleNext = () => {
    setStep((prev) => Math.min(prev + 1, 4));
  };
  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };
  return (
    <div className="w-screen h-screen flex justify-center items-center">
      {step === 1 && (
        <StepOne handleNext={handleNext} handleBack={handleBack} />
      )}
      {step === 2 && (
        <StepTwo handleNext={handleNext} handleBack={handleBack} />
      )}
      {step === 3 && (
        <StepThree handleNext={handleNext} handleBack={handleBack} />
      )}
      {step === 4 && <StepFour />}
    </div>
  );
};
export default FormPage;
