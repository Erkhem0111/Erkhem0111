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
import { Backbtn } from "./Backbtn";
import { Continuebtn } from "./Continuebtn";
import z from "zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Calendar } from "@/components/ui/calendar";

const formSchema = z.object({
  firstname: z.string().min(2).max(50),
  lastname: z.string().min(2).max(50),
  username: z.string().min(2).max(50),
});
type formSchemaType = z.infer<typeof formSchema>;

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

export const StepThree = () => {
  return (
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
                  <Input className="h-11" placeholder="First name" {...field}>
                    <Calendar></Calendar>
                  </Input>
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
                  <Input className="h-11" placeholder="Last name" {...field} />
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
  );
};
