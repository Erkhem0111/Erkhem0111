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
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useContext } from "react";
import { StepContext } from "../page";
import { Backbtn } from "./Backbtn";
import { Continuebtn } from "./Continuebtn";
import { Header } from "./Header";

const formSchema = z.object({
  firstName: z.string().min(2, "Ner 2-oos ih urttai bn"),
  lastName: z.string().min(2, "Ner 2-oos ih urttai bn"),
  userName: z.string().min(2, "Ner 2-oos ih urttai bn"),
});
type formSchemaType = z.infer<typeof formSchema>;

export const StepOne = () => {
  const { data, handleNext, setData } = useContext(StepContext);
  const form = useForm<formSchemaType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: data.firstName,
      lastName: data.lastName,
      userName: data.userName,
    },
  });
  const onSubmit = (values: formSchemaType) => {
    setData((prev) => ({
      ...prev,
      firstName: values.firstName,
      lastName: values.lastName,
      userName: values.userName,
    }));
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
              name="firstName"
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
              name="lastName"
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
              name="userName"
              render={({ field }) => (
                <FormItem className="mt-3">
                  <FormLabel className="text-[#334155]">Username</FormLabel>
                  <FormControl>
                    <Input className="h-11" placeholder="Username" {...field} />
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
