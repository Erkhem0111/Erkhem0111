"use client";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Form,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import { Continuebtn } from "./_components/Continuebtn";
import { useState } from "react";

const formSchema = z.object({
  firstname: z.string().min(2).max(50),
  lastname: z.string().min(2).max(50),
  username: z.string().min(2).max(50),
});
type formSchemaType = z.infer<typeof formSchema>;

const FormPage = () => {
  const [step, setStep] = useState(1);
  const form = useForm<formSchemaType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
    },
  });
  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
  }
  return (
    <>
      {step === 1 && <FirstStep />}
      {step === 2 && <SecondStep />}
      {/* {step === 3 && <ThirdStep />}
      {step === 4 && <FourthStep />} */}
    </>
  );
  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <Card className="w-120">
        <CardHeader>
          <img src="/Logo.svg" className="w-15 h-15" />
          <p className="text-[26px] text-[#202124] font-semibold leading-[100%] text-shadow-lg">
            Join Us! 😎
          </p>
          <p className="text-[18px] text-[#8E8E8E] font-normal leading-[100%]">
            Please provide all current information accurately.
          </p>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <FormField
                control={form.control}
                name="firstname"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[#334155]">First name</FormLabel>
                    <FormControl>
                      <Input
                        className="h-11"
                        placeholder="First name"
                        {...field}
                      />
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
              <FormField
                control={form.control}
                name="lastname"
                render={({ field }) => (
                  <FormItem className="mt-3">
                    <FormLabel className="text-[#334155]">Last name</FormLabel>
                    <FormControl>
                      <Input
                        className="h-11"
                        placeholder="Last name"
                        {...field}
                      />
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
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem className="mt-3">
                    <FormLabel className="text-[#334155]">Username</FormLabel>
                    <FormControl>
                      <Input
                        className="h-11"
                        placeholder="Username"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription></FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <CardFooter className="mt-20">
                <Continuebtn />
              </CardFooter>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
};
export default FormPage;
