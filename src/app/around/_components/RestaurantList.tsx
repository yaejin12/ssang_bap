"use client";
import RestaurantItem from "@/components/Card/RestaurantItem";
import RestaurantItemSkeleton from "@/components/Card/RestaurantItemSkeleton";
import { useCallback, useEffect, useState } from "react";
import ActionModal, { Action } from "@/components/Modal/ActionModal";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import useSearchParam from "@/hooks/useSearchParam";
import { useNearbyRestaurants } from "@/hooks/useNearbyRestaurants";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { useRouter } from "next/navigation";

function RestaurantList() {
  // 상태관리 ====
  const router = useRouter();
  const {
    searchNearby,
    handleCurrentLocation,
    onSearchMore,
    hasNextPage,
    isLoading,
  } = useNearbyRestaurants();
  const observerRef = useIntersectionObserver(onSearchMore, hasNextPage, {
    threshold: 0.5,
  });
  // const [isMoreOpen, setIsMoreOpen] = useState(false);
  const restaurants = useSelector((state: RootState) => state.restaurant.list); //식당 리스트
  const reduxCenter = useSelector(
    (state: RootState) => state.restaurant.center,
  );

  const [selectedRestaurant, setSelectedRestaurant] = useState<{
    id: string;
    name: string;
  } | null>(null);

  // ?type=list
  const { value } = useSearchParam("type", "");
  const isListView = value === "list";

  // 함수 ====

  // 더보기 버튼 클릭 시 모달 오픈
  const onMore = useCallback((id: string, name: string) => {
    setSelectedRestaurant({ id, name });
    // setIsMoreOpen(true);
  }, []);

  const onMakeGroup = () => router.push("/create-gathering");
  const onLikeRestaurant = () => {};
  // useEffect ====
  useEffect(() => {
    if (!isListView || restaurants.length > 0) return;

    if (reduxCenter) {
      searchNearby(reduxCenter.lat, reduxCenter.lng);
    } else {
      handleCurrentLocation();
    }
  }, [isListView]);

  const Restaurant_More_OPTIONS: Action[] = [
    { label: "모임 만들기", iconSrc: "/img/edit.svg", onClick: onMakeGroup },
    { label: "좋아요", iconSrc: "/img/like_gr.svg", onClick: onLikeRestaurant },
  ];

  return (
    <>
      <ul className="w-full h-full overflow-y-scroll inner-padding pb-22.5 grid grid-cols-2 gap-x-2 gap-y-5 content-start">
        {restaurants.map((restaurant) => (
          <RestaurantItem
            key={restaurant.id}
            id={restaurant.id}
            restaurantName={restaurant.name}
            rating={restaurant.rating}
            reviewCount={restaurant.user_ratings_total}
            imgSrc={restaurant.photo_url}
            onMore={onMore}
          />
        ))}
        {isLoading &&
          Array.from({ length: 4 }).map((_, i) => (
            <RestaurantItemSkeleton key={i} />
          ))}
        <li className="h-2" ref={observerRef} />
      </ul>
      <ActionModal
        isOpen={!!selectedRestaurant}
        onClose={() => setSelectedRestaurant(null)}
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
