"use client";
import { login } from "@/utils/store";
import { handleAuth } from "@/utils/authService";
import { useDispatch } from "react-redux";
export default function Home() {
  const dispatch = useDispatch();
  const handleLogin = async () => {
    const authObj = await handleAuth();
    dispatch(login(authObj.user));
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      UN PROTECTED HOME PAGE . PLEASE LOGIN
      <br />
      <button className="primary p-2" onClick={handleLogin}>
        INIT LOGIN
      </button>
    </div>
  );
}
