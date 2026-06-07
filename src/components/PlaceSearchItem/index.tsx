import Image from "next/image";

function highlightMatch(text: string, query: string) {
  if (!query) return <span>{text}</span>;
  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const segments = text.split(new RegExp(`(${escapedQuery})`, "gi"));
  if (segments.length === 1) return <span>{text}</span>;
  return (
    <>
      {segments.map((segment, i) =>
        segment.toLowerCase() === query.toLowerCase() ? (
          <span key={i} className="text-primary font-extrabold">
            {segment}
          </span>
        ) : (
          <span key={i}>{segment}</span>
        ),
      )}
    </>
  );
}

interface PlaceSearchItemProps {
  name: string;
  address: string;
  query: string;
  onClick: () => void;
}

function PlaceSearchItem({
  name,
  address,
  query,
  onClick,
}: PlaceSearchItemProps) {
  return (
    <li
      className="flex items-center gap-2.5 p-2.75 cursor-pointer"
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
    >
      <div className="w-6.5 h-6.5 bg-border-subtle rounded-md flex-center shrink-0">
        <Image src="/img/store.svg" alt="" width={12} height={12} />
      </div>
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <span className="text-[12px] font-bold text-text-primary whitespace-nowrap shrink-0">
          {highlightMatch(name, query)}
        </span>
        <span className="text-[10px] text-text-quaternary truncate">
          {address}
        </span>
      </div>
    </li>
  );
}

export default PlaceSearchItem;
