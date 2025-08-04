import { useState } from "react";
import "./../App.css";
import {
  useForm,
  type SubmitErrorHandler,
  type SubmitHandler,
} from "react-hook-form";
import { setCookie } from "../utils/cookie";

const API_URL = import.meta.env.VITE_API_URL;

type FormValues = {
  email: string;
  password: string;
};

function Login() {
  const { register, handleSubmit } = useForm<FormValues>();
  const [errorMessage, setErrorMessage] = useState<string>("");

  const onSubmit: SubmitHandler<FormValues> = async (data) => {

    const res = await fetch(`${API_URL}/account/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: data.email, password: data.password })
    });

    if (res.ok) {
      const data = await res.json();
      setCookie("token", data.token, 1);
      setCookie("accountData", JSON.stringify(data.accountData), 1);
      window.location.pathname = "/";
    } else {
      alert("Senha errada");
    }
  };

  const onError: SubmitErrorHandler<FormValues> = (errors) => {
    if (errors.password) setErrorMessage("Senha necessária.");
    if (errors.email) setErrorMessage("Email necessário.");
  };

  return (
    <>
      <div className="flex flex-row items-center w-screen h-screen">
        <form
          className="flex flex-col gap-2 m-auto bg-soft-white rounded-2xl p-8 w-full md:w-fit"
          onSubmit={handleSubmit(onSubmit, onError)}
        >
          <h2 className="text-center font-semibold text-xl">Login</h2>
          <p>Email</p>
          <input
            type="email"
            className="p-4 py-2 bg-soft-white rounded-xl"
            placeholder="Email"
            {...register("email", { required: true })}
          />

          <p>Senha</p>
          <input
            type="password"
            className="p-4 py-2 bg-soft-white rounded-xl"
            placeholder="Senha"
            {...register("password", { required: true })}
          />

          <p className="text-red-600">{errorMessage}</p>
          <input
            type="submit"
            value={"Logar"}
            className="bg-sky-700 hover:bg-sky-950 transition-colors py-2 rounded-md"
          />
        </form>
      </div>
    </>
  );
}

export default Login;
