import { Toaster } from "sonner";
import { PropsWithChildren } from "react";

export default function Providers({ children }: PropsWithChildren) {
  return (
    <>
      {children}
      <Toaster richColors closeButton />
    </>
  );
}
