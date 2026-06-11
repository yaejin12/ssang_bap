import Input from "@/components/Input";
import Image from "next/image";
import { useFormContext, useWatch } from "react-hook-form";
import { GatheringFormValues, SearchResult } from "../../_types";
import { usePlaceSearch } from "@/hooks/usePlaceSearch";
import PlaceSearchItem from "@/components/PlaceSearchItem";
import MiniMap from "@/components/Map/MiniMap";

function RestaurantStep() {
  const { setValue, control } = useFormContext<GatheringFormValues>();
  const restaurant = useWatch({ control, name: "restaurant" });
  const { query, results, handleQueryChange, close } = usePlaceSearch();

  const handleSelect = (result: SearchResult) => {
    setValue(
      "restaurant",
      {
        placeId: result.placeId,
        name: result.name,
        lat: result.lat,
        lng: result.lng,
      },
      { shouldValidate: true },
    );
    close();
  };

  const handleClear = () => {
    setValue("restaurant", null, { shouldValidate: true });
  };

  return (
    <div className="pt-8 animate-slide-up">
      <p className="text-[12px] font-bold mb-2">장소선택</p>
      {restaurant ? (
        <div className="rounded-[10px] border border-border overflow-hidden">
          <div className="h-12 px-4 flex items-center justify-between bg-white">
            <span className="text-[13px] font-bold text-text-primary">
              {restaurant.name}
            </span>
            <button type="button" onClick={handleClear}>
              <Image
                src="/img/close_gr.svg"
                alt="삭제"
                width={12}
                height={12}
              />
            </button>
          </div>
          <MiniMap
            lat={restaurant.lat}
            lng={restaurant.lng}
            name={restaurant.name}
          />
        </div>
      ) : (
        <div className="relative group">
          <Input
            placeholder="식당을 검색해 보세요."
            iconSrc="img/address.svg"
            iconPosition="left"
            iconSize={13}
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
          />
          {query && (
            <div className="hidden group-focus-within:block absolute top-[calc(100%+5px)] left-0 right-0 bg-white rounded-lg shadow-float z-10 overflow-hidden">
              <ul className="max-h-52 overflow-y-auto scrollbar-thin">
                {results.map((result) => (
                  <PlaceSearchItem
                    key={result.placeId}
                    name={result.name}
                    address={result.address}
                    query={query}
                    onClick={() => handleSelect(result)}
                  />
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default RestaurantStep;
