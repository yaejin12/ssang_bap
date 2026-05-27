import MapView from "@/components/Map";
import AroundHeader from "./_components/AroundHeader";

function around() {
  return (
    <>
      <AroundHeader />
      <div className="w-full h-screen">
        <MapView />
      </div>
    </>
  );
}

export default around;
