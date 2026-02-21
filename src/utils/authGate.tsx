import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "./store";
import { useEffect } from "react";

function AuthGate({ children }: { children: React.ReactNode }) {
  const auth = useSelector((state: RootState) => state.auth);
  const router = useRouter();
  useEffect(() => {
    if (auth.isAuthenticated) {
      router.push("/home");
    } else {
      router.push("/");
    }
  }, [auth.isAuthenticated, router]);
  return <body className="antialiased">{children}</body>;
}

export default AuthGate;
