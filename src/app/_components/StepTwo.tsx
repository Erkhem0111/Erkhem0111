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
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Backbtn } from "./Backbtn";
import { Continuebtn } from "./Continuebtn";
import { StepContext } from "../page";
import { Header } from "./Header";

const formSchema = z
  .object({
    email: z.email("Buruu email oruulsan bn"),
    phone: z.string().regex(/^\+?\d{8}$/, "Buruu utasnii dugaar oruulsan bn"),
    password: z
      .string()
      .min(6, "Nuuts ug 6 ba tuunees ih orontoi baih ystoi")
      .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "nuuts ug buruu bn"),
    confirmPassword: z
      .string()
      .min(6, "Nuuts ug 6 ba tuunees ih orontoi baih ystoi"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Nuuts ug taarahgui bn",
  });

type formSchemaType = z.infer<typeof formSchema>;

export const StepTwo = () => {
  const { data, handleNext, handleBack } = useContext(StepContext);
  const form = useForm<formSchemaType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
  });
  const onSubmit = (values: formSchemaType) => {
    handleNext();
  };
  return (
    <Card>
      <CardContent>
        <Header />
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[#334155]">
                    Date of birth
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="h-11"
                      placeholder="@gmail.com"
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
              name="phone"
              render={({ field }) => (
                <FormItem className="mt-3">
                  <FormLabel className="text-[#334155]">Phone number</FormLabel>
                  <FormControl>
                    <Input className="h-11" placeholder="Number" {...field} />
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
              name="password"
              render={({ field }) => (
                <FormItem className="mt-3">
                  <FormLabel className="text-[#334155]">Password</FormLabel>
                  <FormControl>
                    <Input className="h-11" placeholder="Password" {...field} />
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
              name="password"
              render={({ field }) => (
                <FormItem className="mt-3">
                  <FormLabel className="text-[#334155]">
                    Confirm password
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="h-11"
                      placeholder="Confirm password"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription></FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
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
