
import { useForm, type SubmitHandler } from "react-hook-form";

import useAuth from "../hooks/useAuth";

interface SignupFormValues {
  name: string;
  email: string;
  password: string;
}

export default function SignupForm() {
  const {
    register,
    handleSubmit,
  } = useForm<SignupFormValues>();

  const { signupMutation } =
    useAuth();

  const onSubmit: SubmitHandler<SignupFormValues> = (
    data
  ) => {
    signupMutation.mutate(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 rounded-xl border bg-white p-6"
    >
      <h2 className="text-2xl font-bold">
        Create Account
      </h2>

      <input
        type="text"
        placeholder="Name"
        {...register("name")}
        className="w-full rounded-lg border p-3"
      />

      <input
        type="email"
        placeholder="Email"
        {...register("email")}
        className="w-full rounded-lg border p-3"
      />

      <input
        type="password"
        placeholder="Password"
        {...register("password")}
        className="w-full rounded-lg border p-3"
      />

      <button
        type="submit"
        disabled={signupMutation.isPending}
        className="w-full rounded-lg bg-blue-600 py-3 text-white"
      >
        {signupMutation.isPending
          ? "Creating..."
          : "Sign Up"}
      </button>
    </form>
  );
}