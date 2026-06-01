import MapView from "@/components/Map";
import AroundHeader from "./_components/AroundHeader";
import RestaurantList from "./_components/RestaurantList";
import AroundFilterRow from "./_components/AroundFilterRow";

function around() {
  return (
    <>
      <AroundHeader />
      {/* <div className="w-full h-screen">
        <MapView />
      </div> */}
      <div className="w-full h-screen pt-14.5 pb-22.5">
        <AroundFilterRow />
        <RestaurantList />
      </div>
    </>
  );
}

export default around;
