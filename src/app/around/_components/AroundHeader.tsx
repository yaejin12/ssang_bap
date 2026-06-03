"use client";
import { useEffect, useState } from "react";
import Input from "@/components/Input";
import useSearchParam from "@/hooks/useSearchParam";
import { LIST_ANIM_DURATION_MS } from "../_constants/animation";

function AroundHeader() {
  const { value } = useSearchParam("type", "");
  const isListView = value === "list";
  const [delayedListView, setDelayedListView] = useState(isListView);

  useEffect(() => {
    if (!isListView) {
      setDelayedListView(false);
      return;
    }
    const timer = setTimeout(
      () => setDelayedListView(true),
      LIST_ANIM_DURATION_MS,
    );
    return () => clearTimeout(timer);
  }, [isListView]);

  return (
    <header className="fixed top-0 left-0 right-0 z-999">
      <div className="inner-padding pt-2.5">
        <Input
          iconSrc="/img/back.svg"
          iconPosition="left"
          variant={delayedListView ? "filled" : "elevated"}
          placeholder="맛집을 검색해보세요."
        />
      </div>
    </header>
  );
}

export default AroundHeader;
