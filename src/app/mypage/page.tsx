"use client";

import Button from "@/components/Button";

export default function Page() {
  const handlerLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "DELETE" });
      window.location.replace("/login");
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
