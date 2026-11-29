import { Link } from "react-router-dom";
import { getRestaurantImage } from "../utils/swiggy";

function Card({ info }) {
  if (!info) return null;

  const {
    name,
    cloudinaryImageId,
    cuisines = [],
    avgRating,
    sla,
    areaName,
    costForTwo,
    aggregatedDiscountInfoV3,
  } = info;

  const discount = aggregatedDiscountInfoV3?.header || aggregatedDiscountInfoV3?.subHeader;
  const image = getRestaurantImage(cloudinaryImageId);

  return (
    <Link
      to={`/restaurant/${info.id}`}
      className="block h-full no-underline text-inherit"
      aria-label={`View ${name} menu`}
    >
      <div className="w-full h-full flex flex-col group transition-transform duration-200 ease-in-out hover:scale-[0.97]">
        <div className="relative w-full aspect-[4/3] overflow-hidden rounded-2xl shadow-sm bg-gray-100">
          {image ? (
            <img
              src={image}
              alt={name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl" aria-hidden="true">🍽️</div>
          )}

          {discount && (
            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent flex items-end p-3">
              <span className="text-white font-black text-lg uppercase">{discount}</span>
            </div>
          )}
        </div>

        <div className="pt-3 px-1 flex-1">
          <h3 className="text-lg font-bold text-gray-800 truncate leading-tight">
            {name}
          </h3>

          <div className="flex items-center gap-2 mt-1">
            {avgRating != null && (
              <div className={`flex items-center justify-center gap-1 px-1.5 py-0.5 rounded-md text-white text-xs font-bold ${avgRating >= 4 ? "bg-green-600" : "bg-orange-400"}`}>
                <span>★</span>
                <span>{avgRating}</span>
              </div>
            )}
            {sla?.slaString && (
              <>
                <span className="text-gray-400">•</span>
                <span className="text-sm font-bold text-gray-700">{sla.slaString}</span>
              </>
            )}
          </div>

          <p className="mt-1 text-sm text-gray-500 truncate leading-snug" title={cuisines.join(", ")}>
            {cuisines.length ? cuisines.join(", ") : "—"}
          </p>

          <p className="mt-0.5 text-sm text-gray-400 font-medium italic">
            {[areaName, costForTwo].filter(Boolean).join(" • ")}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default Card;
