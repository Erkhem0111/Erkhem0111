import { CardContent, CardFooter } from "@/components/ui/card";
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
import { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { Backbtn } from "./Backbtn";
import { Continuebtn } from "./Continuebtn";

const formSchema = z.object({
  email: z.string().min(2).max(50),
  number: z.string().min(2).max(50),
  password: z.string().min(2).max(50),
});
type formSchemaType = z.infer<typeof formSchema>;

const [step, setStep] = useState(2);
const form = useForm<formSchemaType>({
  resolver: zodResolver(formSchema),
  defaultValues: {
    number: "",
    password: "",
    email: "",
  },
});
function onSubmit(values: z.infer<typeof formSchema>) {
  console.log(values);
}

export const StepTwo = () => {
  return (
    <CardContent>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[#334155]">Date of birth</FormLabel>
                <FormControl>
                  <Input className="h-11" placeholder="@gmail.com" {...field} />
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
            name="number"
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
  );
};
