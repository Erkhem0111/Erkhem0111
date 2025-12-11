import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";

export const Backbtn = () => {
  return (
    <Button
      className="w-32 h-11 text-[16px] leading-6 font-medium font-sans"
      type="submit"
    >
      <ChevronLeft className="size-5" />
      Back
    </Button>
  );
};
