"use client";
import { motion } from "framer-motion";
import MapView from "@/components/Map";
import RestaurantList from "./RestaurantList";
import AroundFilterRow from "./AroundFilterRow";
import useSearchParam from "@/hooks/useSearchParam";
import { LIST_ANIM_TRANSITION } from "../_constants/animation";

export default function AroundView() {
  const { value } = useSearchParam("type", "");
  const isListView = value === "list";

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Map View */}
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ height: isListView ? 0 : "100%" }}
        transition={LIST_ANIM_TRANSITION}
      >
        <MapView />
      </motion.div>
      {/* List View */}
      <motion.div
        className="absolute inset-x-0 bottom-0 bg-white flex flex-col overflow-hidden pt-14.5"
        initial={false}
        animate={{ height: isListView ? "100%" : 0 }}
        transition={LIST_ANIM_TRANSITION}
      >
        <AroundFilterRow />
        <div className="flex-1 min-h-0">
          <RestaurantList />
        </div>
      </motion.div>
    </div>
  );
}
