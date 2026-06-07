"use client";
import Image from "next/image";
import Link from "next/link";
import IconButton from "@/components/Button/IconButton";
import { memo } from "react";

interface RestaurantItemProps {
  id: string;
  restaurantName: string;
  onMore?: (id: string, name: string) => void;
  imgSrc?: string | null;
  rating?: number | null;
  reviewCount?: number | null;
}

function RestaurantItem({
  id,
  restaurantName,
  onMore,
  imgSrc,
  rating,
  reviewCount,
}: RestaurantItemProps) {
  return (
    <li className="w-full relative">
      <Link href={`/around/${id}`} className="block w-full">
        <div className="w-full h-41.25 rounded-lg bg-border-subtle overflow-hidden relative flex justify-center items-center">
          {imgSrc ? (
            <Image
              src={imgSrc}
              alt=""
              fill
              className="object-cover"
              sizes="calc(50vw - 24px)"
            />
          ) : (
            <span className="text-text-quaternary text-[10px]">
              이미지 미제공
            </span>
          )}
        </div>
        <div className="w-full flex flex-col mt-2.5 gap-0.75 pr-6">
          <p className="text-[14px] font-bold truncate">{restaurantName}</p>
          <dl className="flex items-center gap-1.5 text-[14px] text-text-quaternary">
            <div className="flex items-center gap-1.5 after:content-['/'] after:text-border">
              <dt>
                <Image src="/img/star.svg" alt="별점" width={13} height={13} />
              </dt>
              <dd>
                <strong>{rating ?? "-"}</strong>
              </dd>
            </div>
            <div className="flex items-center gap-1.5">
              <dt>리뷰</dt>
              <dd>
                <strong>{reviewCount ?? "-"}</strong>
              </dd>
            </div>
          </dl>
        </div>
      </Link>
      <IconButton
        src="/img/More_Horizontal.svg"
        alt="더보기"
        size={20}
        type="button"
        className="absolute right-0 bottom-6.75"
        onClick={() => onMore && onMore(id, restaurantName)}
      />
    </li>
  );
}

export default memo(RestaurantItem);
