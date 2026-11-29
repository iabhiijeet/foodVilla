import { useParams } from "react-router-dom";
import { useCart } from "../utils/useCart";
import useRestaurant from "../utils/useRestaurant.jsx";
import { MenuShimmer } from "../components/ShimmerUI.jsx";
import { formatPrice, getDishImage, getRestaurantImage } from "../utils/swiggy";

function RestaurantMenu() {
  const { id } = useParams();
  const { itemCategories, info, loading, error, retry } = useRestaurant(id);
  const { addToCart, items } = useCart();

  const getItemCount = (itemId) => items.find((i) => i.id === itemId)?.quantity || 0;

  if (loading) return <MenuShimmer />;

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
        <div className="text-5xl mb-4" aria-hidden="true">🍽️</div>
        <h1 className="text-2xl font-bold text-gray-800">Menu unavailable</h1>
        <p className="text-gray-500 mt-2">{error}</p>
        <button onClick={retry} className="mt-6 bg-orange-500 text-white px-8 py-3 rounded-full font-bold hover:bg-orange-600 transition-all shadow-lg cursor-pointer">
          Retry
        </button>
      </div>
    );
  }

  const restaurantImage = getRestaurantImage(info?.cloudinaryImageId, 400);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex flex-col md:flex-row gap-8 items-center border-b pb-8 mb-8">
        {restaurantImage && (
          <img
            className="w-full md:w-80 h-52 object-cover rounded-2xl shadow-lg hover:scale-[1.02] transition-transform"
            src={restaurantImage}
            alt={info?.name || "restaurant"}
          />
        )}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl font-black text-gray-800 tracking-tight">
            {info?.name || "Restaurant Menu"}
          </h1>
          {info?.areaName && (
            <p className="text-gray-500 mt-2 font-medium">{info.locality}, {info.areaName}</p>
          )}
          <div className="mt-4 flex flex-wrap gap-4 justify-center md:justify-start">
            {info?.avgRating != null && (
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold">★ {info.avgRating}</span>
            )}
            {info?.sla?.slaString && (
              <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-bold">{info.sla.slaString}</span>
            )}
            {info?.costForTwo && (
              <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-bold">{info.costForTwo}</span>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {itemCategories.map((category) => {
          const card = category?.card?.card;
          return (
            <div key={card?.title || category?.card?.card?.id} className="bg-gray-50 rounded-3xl p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                {card?.title}
                <span className="text-sm text-gray-400">({card.itemCards.length})</span>
              </h2>

              <div className="grid gap-6">
                {card.itemCards.map((item) => {
                  const itemInfo = item.card.info;
                  const count = getItemCount(itemInfo.id);
                  const image = getDishImage(itemInfo.imageId);
                  const price = itemInfo.price ?? itemInfo.defaultPrice;

                  return (
                    <div
                      key={itemInfo.id}
                      className="bg-white p-4 rounded-2xl flex justify-between items-center gap-4 hover:shadow-md transition-shadow border border-gray-100"
                    >
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-800">{itemInfo.name}</h3>
                        <p className="text-sm font-semibold text-gray-600 mt-1">₹{formatPrice(price)}</p>
                        {itemInfo.description && (
                          <p className="text-xs text-gray-400 mt-2 line-clamp-2 italic font-medium">
                            {itemInfo.description}
                          </p>
                        )}
                      </div>

                      <div className="relative flex flex-col items-center shrink-0">
                        {image ? (
                          <img
                            src={image}
                            className="w-32 h-24 object-cover rounded-xl shadow-inner"
                            alt={itemInfo.name}
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-32 h-24 bg-gray-100 rounded-xl flex items-center justify-center text-gray-300 text-xs">No Image</div>
                        )}
                        <button
                          onClick={() => addToCart(itemInfo)}
                          aria-label={`Add ${itemInfo.name} to cart`}
                          className={`absolute -bottom-2 px-6 py-2 rounded-lg font-bold text-sm shadow-md transition-all active:scale-95 cursor-pointer
                            ${count > 0 ? "bg-orange-500 text-white" : "bg-white text-green-600 border border-gray-200 hover:bg-gray-50"}`}
                        >
                          {count > 0 ? `ADDED (${count})` : "ADD"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {itemCategories.length === 0 && (
        <p className="text-center text-gray-500 py-12">No items available at this restaurant.</p>
      )}
    </div>
  );
}

export default RestaurantMenu;
