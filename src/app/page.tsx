"use client";

import { createContext, Dispatch, SetStateAction, useState } from "react";
import { StepOne } from "./_components/StepOne";
import { StepTwo } from "./_components/StepTwo";
import { StepThree } from "./_components/StepThree";
import { StepFour } from "./_components/StepFour";

type StepContextType = {
  step: number;
  handleNext: () => void;
  handleBack: () => void;
  data: Data;
  setData: Dispatch<SetStateAction<Data>>;
};

export const StepContext = createContext<StepContextType>(
  {} as StepContextType
);

export type Data = {
  firstName: string;
  lastName: string;
  userName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  dareOfBirth: Date | null;
  profileImage: File | null;
};

const FormPage = () => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<Data>({
    firstName: "",
    lastName: "",
    userName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    dareOfBirth: null,
    profileImage: null,
  });

  const handleNext = () => {
    setStep((prev) => Math.min(prev + 1, 4));
  };
  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };
  return (
    <StepContext.Provider
      value={{ step, handleNext, handleBack, data, setData }}
    >
      <div className="w-screen h-screen flex justify-center items-center">
        {step === 1 && <StepOne />}
        {step === 2 && <StepTwo />}
        {step === 3 && <StepThree />}
        {step === 4 && <StepFour />}
      </div>
    </StepContext.Provider>
  );
};
export default FormPage;
