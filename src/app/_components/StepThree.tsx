"use client";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Backbtn } from "./Backbtn";
import { Continuebtn } from "./Continuebtn";
import { z } from "zod";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon, Image, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Header } from "./Header";
import { StepContext } from "../page";

const formSchema = z.object({
  dateOfBirth: z.date("Buruu ognoo"),
  profileImage: z.file("File bish baina"),
});
type formSchemaType = z.infer<typeof formSchema>;

export const StepThree = () => {
  const { data, handleNext, handleBack } = useContext(StepContext);
  const [open, setOpen] = useState(false);
  const form = useForm<formSchemaType>({
    resolver: zodResolver(formSchema),
    defaultValues: {},
  });
  const onSubmit = (values: formSchemaType) => {
    handleNext();
  };
  return (
    <Card className="w-120 p-0">
      <CardContent className="p-8 flex flex-col min-h-150 gap-7">
        <Header />
        <Form {...form}>
          <form
            className="flex-1 flex flex-col justify-between"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <div className="space-y-3"></div>
            <FormField
              control={form.control}
              name="dateOfBirth"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[#334155]">
                    Date of birth
                    <span className="text-red-500">*</span>
                  </FormLabel>
                  <FormControl>
                    <Popover open={open} onOpenChange={setOpen}>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          id="date"
                          className="w-full justify-between font-normal"
                        >
                          {field.value
                            ? field.value.toLocaleDateString()
                            : "--/--/--"}
                          <CalendarIcon />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent
                        className="w-auto overflow-hidden p-0"
                        align="start"
                      >
                        <Calendar
                          mode="single"
                          selected={field.value}
                          captionLayout="dropdown"
                          onSelect={(date) => {
                            field.onChange(date);
                            setOpen(false);
                          }}
                        />
                      </PopoverContent>
                    </Popover>
                  </FormControl>
                  <FormDescription></FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="profileImage"
              render={({ field }) => (
                <FormItem className="mt-3">
                  <FormLabel className="text-[#334155]">
                    Profile Image
                  </FormLabel>
                  <span className="text-red-500">*</span>
                  <FormControl>
                    <div className="relative"></div>
                    <Input
                      className="absolute w-full h-full top-0 left-0 opacity-0 z-10 cursor-pointer"
                      placeholder="Placeholder"
                      type="file"
                      onChange={(e) => {
                        const files = e.target.files;
                        if (!files) return;
                        const [file] = files;
                        field.onChange(file);
                      }}
                    />
                    {field.value && (
                      <div className="absolute w-full h-full top-0 left-0 rounded-xl overflow-hidden">
                        <Image
                          src={URL.createObjectURL(field.value)}
                          alt="Profile"
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="w-full h-40 rounded-xl flex justify-center items-center bg-[#7F7F800D]">
                      <div className="flex flex-col items-center gap-2">
                        <ImageIcon className="text-[#8E8E8E]" />
                        Add Image
                      </div>
                    </div>
                  </FormControl>
                  <FormDescription></FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </form>
        </Form>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardFooter className="mt-20 flex gap-2 items-center justify-center">
              <Backbtn />
              <Continuebtn />
            </CardFooter>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};
