import React, { useMemo, useState } from "react";

type Props = {
  label?: string;
  src?: string;
  alt?: string;
  height?: string;
  className?: string;
};

const labelToSrc: Record<string, string> = {
  // FOOD (your existing)
  "USE AFRIFOOD IMAGE: Rice": "/images/afrifood-products-rice-flour-wheat-corn-sugar-salt.jpg",
  "USE AFRIFOOD IMAGE: Corn": "/images/afrifood-products-rice-flour-wheat-corn-sugar-salt.jpg",
  "USE AFRIFOOD IMAGE: Wheat Flour": "/images/afrifood-products-rice-flour-wheat-corn-sugar-salt.jpg",
  "USE AFRIFOOD IMAGE: Milk": "/images/afrifood-products-powder-milk.jpg",
  "USE AFRIFOOD IMAGE: Oil": "/images/afrifood-products-oil-margarine.jpg",
  "USE AFRIFOOD IMAGE: Margarine": "/images/afrifood-products-oil-margarine.jpg",
  "USE AFRIFOOD IMAGE: Tomato": "/images/afrifood-products-tomatoes-paste-diced-whole.jpg",
  "USE AFRIFOOD IMAGE: Seasoning Cubes": "/images/afrifood-products-sugar-salt.jpg",
  "USE AFRIFOOD IMAGE: Sugar": "/images/afrifood-products-sugar-salt.jpg",
  "USE AFRIFOOD IMAGE: Salt": "/images/afrifood-products-sugar-salt.jpg",
  "USE AFRIFOOD IMAGE: Canned Food": "/images/afrifood-products-canned-foods.jpg",
  "USE AFRIFOOD IMAGE: Pasta": "/images/afrifood-products-pasta.jpg",
"USE AFRIFOOD IMAGE: Condiments": "/images/afrifood-products-mayo-mayonnaise-kethcup-mustard.jpg",
  "USE AFRIFOOD IMAGE: Confectionary": "/images/afrifood-products-sweets-candies-lollipops-gums.jpg",
  "USE AFRIFOOD IMAGE: Biscuits": "/images/afrifood-products-biscuits-cookies-chokoloates.jpg",

   "USE AFRIFOOD IMAGE: Grains": "/images/afrifood-products-rice-flour-wheat-corn-sugar-salt.jpg",
  "USE AFRIFOOD IMAGE: Dairy": "/images/afrifood-products-powder-milk.jpg",
  "USE AFRIFOOD IMAGE: Oil & Margarine": "/images/afrifood-products-oil-margarine.jpg",
  "USE AFRIFOOD IMAGE: Sugar & Salt": "/images/afrifood-products-sugar-salt.jpg",
  "USE AFRIFOOD IMAGE: Mayo": "/images/afrifood-productsmayo-mayonnaise-ketchup-mustard.jpg",
  "USE AFRIFOOD IMAGE: Sweets": "/images/afrifood-products-sweets-candies-lollipops-gums.jpg",
  "USE AFRIFOOD IMAGE: Hygiene": "/images/afrifood-products-cleaning-hygiene-personal-care.jpg",
  "USE AFRIFOOD IMAGE: Various": "/images/afrifood-products-various.jpg",

  // NON-FOOD
  "USE AFRIFOOD IMAGE: Cleaning": "/images/afrifood-products-cleaning-hygiene-personal-care.jpg",
  "USE AFRIFOOD IMAGE: Detergents": "/images/afrifood-products-cleaning-hygiene-personal-care.jpg",
  "USE AFRIFOOD IMAGE: Bar Soaps": "/images/afrifood-products-cleaning-hygiene-personal-care.jpg",
  "USE AFRIFOOD IMAGE: Repellent": "/images/afrifood-products-various.jpg",
  "USE AFRIFOOD IMAGE: Batteries": "/images/afrifood-products-various.jpg",
  "USE AFRIFOOD IMAGE: Office Paper": "/images/afrifood-products-various.jpg",
  "USE AFRIFOOD IMAGE: Coffee & Tea": "/images/afrifood-products-various.jpg",
  "USE AFRIFOOD IMAGE: Soft Drinks": "/images/afrifood-products-various.jpg",

  // ✅ HOME SECTION (Benefits + Map)
  "USE AFRIFOOD IMAGE: DRC Map with Dots": "/images/afrifood-stores-locations-map-drc.jpg",
  "USE AFRIFOOD IMAGE: Happy Family": "/images/afrifood-products-ourconsumers-satisfaction.jpg",
  "USE AFRIFOOD IMAGE: Trucks/Logistics": "/images/afrifood-warehouses-storage.jpg",
  "USE AFRIFOOD IMAGE: Global Shipping": "/images/afrifood-import-products-world.png",

  // ✅ LOGISTICS STEPS (Scrolltale)
  "USE AFRIFOOD IMAGE: Logistics Step 1": "/images/afrifood-import-products-world.png",
  "USE AFRIFOOD IMAGE: Logistics Step 2": "/images/afrifood-products-ourconsumers-satisfaction.jpg",
  "USE AFRIFOOD IMAGE: Logistics Step 3": "/images/afrifood-warehouses-storage.jpg",
  "USE AFRIFOOD IMAGE: Logistics Step 4": "/images/afrifood-stores-locations-map-drc.jpg",

  "USE AFRIFOOD IMAGE: Logistics Hero Ship": "/images/afrifood-import-products-world.png",
"USE AFRIFOOD IMAGE: Logistics Map": "/images/afrifood-stores-locations-map-drc.jpg",
"USE AFRIFOOD IMAGE: Logistics Warehouse": "/images/afrifood-warehouses-storage.jpg",

};

const ImagePlaceholder: React.FC<Props> = ({
  label,
  src,
  alt,
  height = "h-64",
  className = "",
}) => {
  const resolvedSrc = useMemo(
    () => src || (label ? labelToSrc[label] : undefined),
    [src, label]
  );

  const [broken, setBroken] = useState(false);

  const finalSrc = broken ? "/images/afrifood-productsmayo-mayonnaise-kethcup-mustard.jpg" : resolvedSrc;

  if (finalSrc) {
    return (
      <img
        src={finalSrc}
        alt={alt || label || "Image"}
        className={`w-full ${height} object-cover ${className}`}
        loading="lazy"
        draggable={false}
        onError={() => setBroken(true)}
      />
    );
  }

  return (
    <div
      className={`w-full ${height} bg-stone-200 flex items-center justify-center ${className}`}
    >
      <span className="text-xs text-stone-500 px-4 text-center">
        {label || "IMAGE"}
      </span>
    </div>
  );
};

export default ImagePlaceholder;
