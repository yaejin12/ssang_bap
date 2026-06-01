"use client";
import RestaurantItem from "@/components/Card/RestaurantItem";
import { useState } from "react";
import ActionModal, { Action } from "@/components/Modal/ActionModal";

function RestaurantList() {
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState<{
    id: number;
    name: string;
  } | null>(null);
  const onMakeGroup = () => {};
  const onLikeRestaurant = () => {};
  const onMore = (id: number, name: string) => {
    setSelectedRestaurant({ id, name });
    setIsMoreOpen(true);
  };
  const Restaurant_More_OPTIONS: Action[] = [
    {
      label: "모임 만들기",
      iconSrc: "/img/edit.svg",
      onClick: onMakeGroup,
    },
    { label: "좋아요", iconSrc: "/img/like_gr.svg", onClick: onLikeRestaurant },
  ];
  return (
    <>
      <ul className="w-full h-full overflow-y-scroll inner-padding grid grid-cols-2 gap-x-2 gap-y-5 content-start">
        <RestaurantItem
          id={2}
          restaurantName="감자탕"
          onMore={() => onMore(2, "감자탕")}
        />
        <li className="h-2" />
      </ul>
      <ActionModal
        isOpen={isMoreOpen}
        onClose={() => setIsMoreOpen(false)}
        title={selectedRestaurant?.name ?? ""}
        actions={Restaurant_More_OPTIONS.map((option) => ({
          label: option.label,
          iconSrc: option.iconSrc,
          onClick: option.onClick,
        }))}
      />
    </>
  );
}

export default RestaurantList;
