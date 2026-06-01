"use client";
import Input from "@/components/Input";

function AroundHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-999">
      <div className="inner-padding pt-2.5">
        <Input
          iconSrc="/img/back.svg"
          iconPosition="left"
          // variant="elevated"
          variant="filled"
          placeholder="맛집을 검색해보세요."
        />
      </div>
    </header>
  );
}

export default AroundHeader;
