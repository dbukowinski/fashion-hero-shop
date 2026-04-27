"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Product, ProductColor } from "@/types";
import { WishlistButton } from "./wishlist-button";
import { useQuickView } from "./quick-view-provider";
import { getSellerById } from "@/data/sellers";

interface ProductCardProps {
  product: Product;
  className?: string;
}

function productGradient(hex: string): string {
  return `radial-gradient(ellipse at 50% 60%, ${hex}33 0%, ${hex}11 40%, #ece9e2 70%)`;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const [activeColor, setActiveColor] = useState<ProductColor>(product.colors[0]);
  const { openQuickView } = useQuickView();
  const seller = getSellerById(product.sellerId);

  const badgeLabel =
    product.badge === "new" ? "NEW"
    : product.badge === "new-color" ? "NEW COLOR"
    : product.badge === "bestseller" ? "BESTSELLER"
    : product.badge === "sale" ? "SALE"
    : null;

  const imageSrc = activeColor.image;
  const showImage = imageSrc.startsWith("/images/");

  return (
    <div className={cn("group", className)}>
      <div className="relative">
        <Link href={`/products/${product.slug}`} className="block">
          {/* Image area */}
          <div
            className="relative aspect-square overflow-hidden mb-3"
            style={{ background: productGradient(activeColor.hex) }}
          >
            {badgeLabel && (
              <span className="absolute top-3 left-3 text-[10px] font-medium uppercase tracking-wider bg-white/90 px-2 py-1 z-10">
                {badgeLabel}
              </span>
            )}
            {showImage ? (
              <Image
                src={imageSrc}
                alt={`${product.name} — ${activeColor.name}`}
                width={800}
                height={800}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                <div className="relative w-3/5 h-2/5">
                  <div
                    className="absolute inset-0 rounded-[50%]"
                    style={{
                      background: `linear-gradient(135deg, ${activeColor.hex}88 0%, ${activeColor.hex}44 100%)`,
                      transform: "rotate(-8deg) scaleX(1.6)",
                    }}
                  />
                  <div
                    className="absolute top-[-20%] left-[10%] w-[50%] h-[70%] rounded-[40%_60%_30%_70%]"
                    style={{
                      background: `linear-gradient(180deg, ${activeColor.hex}66 0%, ${activeColor.hex}33 100%)`,
                      transform: "rotate(-15deg)",
                    }}
                  />
                </div>
              </div>
            )}

            {/* Quick View — desktop hover */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                openQuickView(product);
              }}
              className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white/90 px-4 py-2 text-[10px] font-medium uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-200 hidden md:block hover:bg-white z-10"
            >
              QUICK VIEW
            </button>
          </div>
        </Link>

        {/* Wishlist — top-right on hover */}
        <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 md:block hidden">
          <WishlistButton productId={product.id} className="bg-white/90 rounded-full p-1.5 hover:bg-white" />
        </div>
      </div>

      <Link href={`/products/${product.slug}`} className="block">
        <div>
          <h3 className="text-[12px] font-medium uppercase tracking-[0.5px] mb-0.5">
            {product.name}
          </h3>
          <p className="text-[12px] text-warm-gray mb-0.5">{activeColor.name}</p>
          {seller && (
            <p className="text-[11px] text-warm-gray/70 mb-1">
              Sold by{" "}
              <span className="text-charcoal/60 hover:text-charcoal transition-colors">
                {seller.name}
              </span>
              {seller.rating >= 4.5 && (
                <span className="inline-block ml-1 text-[9px] bg-charcoal/10 text-charcoal/70 px-1 py-0.5 rounded uppercase tracking-wide">
                  Pro
                </span>
              )}
            </p>
          )}
        </div>
      </Link>

      {/* Color swatches — hover to preview, click to select */}
      <div className="flex gap-1.5 mb-1.5">
        {product.colors.map((color) => (
          <button
            key={color.hex}
            onClick={() => setActiveColor(color)}
            className={cn(
              "w-3.5 h-3.5 rounded-full transition-all duration-150",
              activeColor.hex === color.hex
                ? "ring-2 ring-offset-1 ring-charcoal/50"
                : "ring-1 ring-black/10 hover:ring-black/30"
            )}
            style={{ backgroundColor: color.hex }}
            aria-label={color.name}
            title={color.name}
          />
        ))}
      </div>

      {/* Price */}
      <div className="flex items-center gap-2">
        <span className="text-[14px] font-medium">{product.price} zł</span>
        {product.originalPrice && (
          <span className="text-xs text-warm-gray line-through">
            {product.originalPrice} zł
          </span>
        )}
      </div>
    </div>
  );
}
