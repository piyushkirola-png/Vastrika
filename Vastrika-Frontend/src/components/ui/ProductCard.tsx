'use client';

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import { useAddToWishlistMutation, useRemoveFromWishlistMutation } from '@/store/api/wishlistApi';
import { toggleWishlistItem } from '@/store/slices/wishlist';
import type { RootState } from '@/store/store';

interface ProductCardProps {
  id: string;
  slug: string;
  name: string;
  brand?: string;
  category: string;
  price: number;
  originalPrice?: number | undefined;
  image: string;
  alt: string;
  rating: number;
  discount?: number | undefined;
  showThumbnails?: boolean | undefined;
  animationDelay?: number | undefined;
  packingStandard?: string | undefined;
  sizes?: string[];
}

const ProductCard = ({
  id,
  slug,
  name,
  brand,
  category,
  price,
  originalPrice,
  image,
  alt,
  rating,
  discount = 0,
  showThumbnails = true,
  animationDelay: _animationDelay = 0,
  packingStandard,
  sizes = ['S', 'M', 'L', 'XL']
}: ProductCardProps) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [addToWishlist] = useAddToWishlistMutation();
  const [removeFromWishlist] = useRemoveFromWishlistMutation();
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
  const wishlistItem = wishlistItems.find(item => item.productId === id);
  const isInWishlist = !!wishlistItem;
  const [selectedSize, setSelectedSize] = useState(sizes[0]);

  const fallbackImage = '/assets/images/placeholder.png';
  const productImage = image && image !== '' && image !== 'null' && image !== 'undefined' 
    ? image 
    : fallbackImage;

  const handleWishlistToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    try {
      if (isInWishlist && wishlistItem) {
        await removeFromWishlist(wishlistItem.id).unwrap();
        dispatch(toggleWishlistItem({ id, productId: id, name, price, image: productImage }));
        toast.success('Removed from wishlist');
      } else {
        await addToWishlist({ product_id: Number(id) }).unwrap(); 
        dispatch(toggleWishlistItem({ id, productId: id, name, price, image: productImage }));
        toast.success('Added to wishlist');
      }
    } catch (error) {
      console.error("Wishlist error:", error);
      toast.error('Failed to update wishlist');
    }
  };

  return (
    <Link href={`/product/${slug}`} className="block">
      <div className="group relative overflow-hidden rounded-3xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        
        {/* Discount Badge */}
        {discount > 0 && (
          <span className="absolute left-3 top-3 z-20 rounded-md bg-[#E63946] px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm">
            {discount}% OFF
          </span>
        )}

        {/* Image Container */}
        <div className="relative w-full overflow-hidden rounded-t-3xl bg-gray-100" style={{ aspectRatio: '4/5' }}>
          <AppImage
            src={productImage}
            alt={alt || name}
            className="h-full w-full rounded-t-3xl object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Wishlist Icon */}
          <button
            type="button"
            onClick={handleWishlistToggle}
            className="absolute top-3 right-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md transition-all duration-300 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 hover:bg-gray-100"
          >
            <Icon 
              name="HeartIcon" 
              size={16} 
              className={isInWishlist ? 'text-red-500 fill-red-500' : 'text-[#1A1A2E]'} 
            />
          </button>

          {/* Hover Sizes Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm p-2 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-20">
            <p className="text-[10px] text-center font-semibold text-gray-500 mb-1 uppercase">Select Size</p>
            <div className="flex justify-center gap-1">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={(e) => { e.preventDefault(); setSelectedSize(size); }}
                  className={`px-2 py-1 text-xs font-medium border transition-colors ${
                    selectedSize === size 
                      ? 'border-[#E63946] bg-[#E63946] text-white' 
                      : 'border-gray-300 bg-white text-gray-700 hover:border-[#E63946]'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {brand && (
            <p className="text-[11px] uppercase tracking-wider text-[#E63946] font-bold mb-1">
              {brand}
            </p>
          )}

          <h3 className="mb-1 line-clamp-2 text-sm sm:text-base font-semibold text-foreground group-hover:text-[#E63946] transition-colors leading-snug">
            {name}
          </h3>

          {!brand && (
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1">
              {category}
            </p>
          )}

          {/* Rating */}
          <div className="mb-2 flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Icon
                key={i}
                name="StarIcon"
                size={13}
                variant={i < Math.floor(rating) ? 'solid' : 'outline'}
                className={i < Math.floor(rating) ? 'text-[#F4B400]' : 'text-gray-300'}
              />
            ))}
            <span className="text-[11px] text-muted-foreground ml-1">
              ({rating.toFixed(1)})
            </span>
          </div>

          {packingStandard && (
            <p className="mb-1 text-[11px] font-medium text-[#E63946]">
              Pack of {packingStandard}
            </p>
          )}

          {/* Price - SWAPPED as requested */}
          <div className="flex items-baseline space-x-2">
            <span className="text-lg font-bold text-foreground">
              ₹{price.toLocaleString('en-IN')}
            </span>
            {originalPrice && originalPrice > price && (
              <span className="text-xs text-muted-foreground line-through">
                ₹{originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;