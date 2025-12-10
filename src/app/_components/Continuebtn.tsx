import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Continuebtn = () => {
  return (
    <Button
      className="w-full h-11 text-[16px] leading-6 font-medium font-sans"
      type="submit"
    >
      Continue 1/3 <ChevronRight className="size-5" />{" "}
    </Button>
  );
};
