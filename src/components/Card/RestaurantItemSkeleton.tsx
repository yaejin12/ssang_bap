function RestaurantItemSkeleton() {
  return (
    <li className="w-full">
      <div className="w-full h-41.25 rounded-lg skeleton" />
      <div className="w-full flex flex-col mt-2.5 gap-1.5">
        <div className="h-3.5 w-2/3 rounded skeleton" />
        <div className="flex items-center gap-1.5">
          <div className="h-3 w-8 rounded skeleton" />
          <div className="h-3 w-12 rounded skeleton" />
        </div>
      </div>
    </li>
  );
}

export default RestaurantItemSkeleton;
