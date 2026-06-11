"use client";

import IconButton from "@/components/Button/IconButton";
import { useRouter } from "next/navigation";

function CreateGatheringHeader() {
  const router = useRouter();
  return (
    <header className="fixed top-0 left-0 right-0 z-999 bg-white ">
      <div className="pr-4 pl-3 header-layout w-full items-center">
        <IconButton
          src="/img/left_btn.svg"
          size={15}
          onClick={() => router.back()}
        />
        <h1 className="text-base font-extrabold text-center flex-1 pr-3.75">
          모임 만들기
        </h1>
      </div>
    </header>
  );
}

export default CreateGatheringHeader;
