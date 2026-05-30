import { useForm, type SubmitHandler } from "react-hook-form";
import useAuth from "../hooks/useAuth";

interface LoginFormValues {
  email: string;
  password: string;
}

export default function LoginForm() {
  const { register, handleSubmit } =
    useForm<LoginFormValues>();

  const { loginMutation } =
    useAuth();

  const onSubmit: SubmitHandler<LoginFormValues> = (
    data
  ) => {
    loginMutation.mutate(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 rounded-xl border bg-white p-6"
    >
      <h2 className="text-2xl font-bold">
        Login
      </h2>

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
        disabled={loginMutation.isPending}
        className="w-full rounded-lg bg-blue-600 py-3 text-white"
      >
        {loginMutation.isPending
          ? "Logging in..."
          : "Login"}
      </button>
    </form>
  );
}