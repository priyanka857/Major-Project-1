import React from "react";
import {
  LayoutGrid,
  Headphones,
  Smartphone,
  Footprints,
  ShoppingBag,
  Sparkles,
  Droplets,
  FlaskConical,
  Home as HomeIcon,
  Shirt,
  Glasses,
  Tag,
} from "lucide-react";

const CATEGORY_META = {
  all: { Icon: LayoutGrid, bg: "#EFF6FF", color: "#2563EB" },
  electronics: { Icon: Headphones, bg: "#ECFEFF", color: "#0891B2" },
  phones: { Icon: Smartphone, bg: "#EEF2FF", color: "#4F46E5" },
  shoes: { Icon: Footprints, bg: "#ECFDF5", color: "#059669" },
  handbags: { Icon: ShoppingBag, bg: "#FFF7ED", color: "#EA580C" },
  cosmetics: { Icon: Sparkles, bg: "#FDF2F8", color: "#DB2777" },
  skincare: { Icon: Droplets, bg: "#F0F9FF", color: "#0284C7" },
  fragrance: { Icon: FlaskConical, bg: "#F5F3FF", color: "#7C3AED" },
  home: { Icon: HomeIcon, bg: "#FEFCE8", color: "#CA8A04" },
  fashion: { Icon: Shirt, bg: "#FFF1F2", color: "#E11D48" },
  accessories: { Icon: Glasses, bg: "#F1F5F9", color: "#334155" },
};

function resolveCategory(name) {
  const key = (name || "").toLowerCase();
  if (key === "all") return CATEGORY_META.all;
  if (key.includes("electronic")) return CATEGORY_META.electronics;
  if (key.includes("phone")) return CATEGORY_META.phones;
  if (key.includes("shoe")) return CATEGORY_META.shoes;
  if (key.includes("handbag") || key.includes("bag")) return CATEGORY_META.handbags;
  if (key.includes("cosmetic")) return CATEGORY_META.cosmetics;
  if (key.includes("skin")) return CATEGORY_META.skincare;
  if (key.includes("fragrance")) return CATEGORY_META.fragrance;
  if (key.includes("home")) return CATEGORY_META.home;
  if (key.includes("kids") || key.includes("fashion")) return CATEGORY_META.fashion;
  if (key.includes("accessor")) return CATEGORY_META.accessories;
  return { Icon: Tag, bg: "#F1F5F9", color: "#475569" };
}

function CategoryIcon({ name, active = false }) {
  const { Icon, bg, color } = resolveCategory(name);

  return (
    <span
      className="category-icon-circle"
      style={
        active
          ? { backgroundColor: "#06D6A0", color: "#042018", borderColor: "#06D6A0" }
          : { backgroundColor: bg, color, borderColor: `${color}22` }
      }
    >
      <Icon size={21} strokeWidth={2} aria-hidden="true" />
    </span>
  );
}

export default CategoryIcon;
