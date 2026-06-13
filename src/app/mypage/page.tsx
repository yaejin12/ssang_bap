"use client";

import Button from "@/components/Button";
import { useRouter } from "next/navigation";
import { logoutAction } from "@/feature/auth/actions/logout.action";

export default function Page() {
  const router = useRouter();

  const handlerLogout = async () => {
    try {
      await logoutAction();
      router.replace("/login");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <Button label={"로그아웃"} onClick={handlerLogout} size="md" />
    </div>
  );
}
