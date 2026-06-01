import Image from "next/image";
import Tag from "../Tag";
import { formatDate } from "@/utils/date";

export interface GatheringCardProps {
  restaurantName: string;
  description: string;
  date: string;
  location: string;
  currentCount: number;
  maxCount: number;
  tags: string[];
  imageUrl?: string;
}

function GatheringItem({
  imageUrl,
  restaurantName,
  description,
  date,
  location,
  currentCount,
  maxCount,
  tags,
}: GatheringCardProps) {
  const { text: dateText, time, isRelative } = formatDate(date);

  return (
    <li className="flex justify-between bg-white w-full border-b border-border-subtle inner-padding py-4.5 gap-4.5">
      <div className="w-16.5 h-16.5 rounded-lg overflow-hidden relative bg-border-subtle flex-center">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt="음식 사진"
            width={66}
            height={66}
            className="object-cover"
          />
        ) : (
          <span className="text-text-quaternary text-[11px]">이미지 미제공</span>
        )}
      </div>
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <h3 className="text-sub-title mb-1.5 leading-none truncate">
            {restaurantName}
          </h3>
          <p className="text-[14px] font-normal truncate text-text-tertiary">
            {description}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex font-normal gap-1 items-center">
            <Image
              src="/img/users.svg"
              alt="참가인원"
              width={13}
              height={13}
              className="object-cover"
            />
            <span className="font-roboto font-medium text-[14px] leading-none">
              {currentCount}/{maxCount}
            </span>
          </div>
          <div className="flex text-[13px] font-normal text-text-quaternary items-center gap-1 leading-none">
            <Image
              src="/img/calendar.svg"
              alt="기간"
              width={13}
              height={13}
              className="object-cover"
            />
            {isRelative ? (
              <>
                {dateText}
                <span className="font-roboto font-light">
                  {time}
                </span>
              </>
            ) : (
              <span className="font-roboto font-light">
                {dateText} {time}
              </span>
            )}
            · {location}
          </div>
        </div>
      </div>
    </li>
  );
}

export default GatheringItem;
