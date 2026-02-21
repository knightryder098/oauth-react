"use client";

import { store } from "@/utils/store";
import AuthGate from "@/utils/authGate";
import { Provider } from "react-redux";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Provider store={store}>
        <AuthGate>{children}</AuthGate>
      </Provider>
    </html>
  );
}
