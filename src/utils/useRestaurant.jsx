import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { LAT, LNG } from "./swiggy";

const RESTAURANT_TYPE = "type.googleapis.com/swiggy.presentation.food.v2.Restaurant";
const CATEGORY_TYPE = "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory";
const NESTED_CATEGORY_TYPE = "type.googleapis.com/swiggy.presentation.food.v2.NestedItemCategory";

function collectItems(category) {
  const card = category?.card?.card;
  if (!card) return [];

  // Top-level categories expose itemCards; nested ones hide them in carousel cards.
  const direct = card.itemCards || [];
  const nested = (card.carousel?.cards || []).flatMap((c) => c?.card?.card?.itemCards || []);
  return [...direct, ...nested].filter((item) => item?.card?.info?.id);
}

const useRestaurant = (id) => {
  const [itemCategories, setItemCategories] = useState([]);
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRes = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError("");
    try {
      const { data } = await axios.get(
        `/swiggy/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=${LAT}&lng=${LNG}&restaurantId=${encodeURIComponent(id)}&submitAction=ENTER`,
        { timeout: 15000 },
      );
      const cards = data?.data?.cards;
      if (!Array.isArray(cards)) throw new Error("Unexpected API response");

      const restaurantCard = cards.find((c) => c?.card?.card?.["@type"] === RESTAURANT_TYPE);
      setInfo(restaurantCard?.card?.card?.info || null);

      const regular = cards.find((c) => c?.groupedCard)?.groupedCard?.cardGroupMap?.REGULAR?.cards || [];
      const categories = regular
        .filter((c) => {
          const type = c?.card?.card?.["@type"];
          return type === CATEGORY_TYPE || type === NESTED_CATEGORY_TYPE;
        })
        .map((category) => ({
          ...category,
          card: {
            ...category.card,
            card: {
              ...category.card.card,
              itemCards: collectItems(category),
            },
          },
        }))
        .filter((category) => category.card.card.itemCards.length > 0);

      setItemCategories(categories);
      if (!categories.length && !restaurantCard) {
        throw new Error("No menu data available for this restaurant");
      }
    } catch (err) {
      console.error("Error fetching restaurant menu:", err);
      setItemCategories([]);
      setError("We couldn't load this menu. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchRes();
  }, [fetchRes]);

  return { itemCategories, info, loading, error, retry: fetchRes };
};

export default useRestaurant;
