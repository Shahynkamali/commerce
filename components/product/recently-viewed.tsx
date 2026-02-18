'use client';

import { GridTileImage } from 'components/grid/tile';
import {
  addRecentlyViewed,
  getRecentlyViewed,
  type RecentlyViewedProduct
} from 'lib/recently-viewed';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export function RecentlyViewedTracker({ product }: { product: RecentlyViewedProduct }) {
  useEffect(() => {
    addRecentlyViewed(product);
  }, [product]);

  return null;
}

export function RecentlyViewedProducts({ currentHandle }: { currentHandle: string }) {
  const [products, setProducts] = useState<RecentlyViewedProduct[]>([]);

  useEffect(() => {
    setProducts(getRecentlyViewed().filter((p) => p.handle !== currentHandle));
  }, [currentHandle]);

  if (products.length === 0) return null;

  return (
    <div className="py-8">
      <h2 className="mb-4 text-2xl font-bold">Recently Viewed</h2>
      <ul className="flex w-full gap-4 overflow-x-auto pt-1">
        {products.map((product) => (
          <li
            key={product.handle}
            className="aspect-square w-full flex-none min-[475px]:w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/5"
          >
            <Link
              className="relative h-full w-full"
              href={`/product/${product.handle}`}
              prefetch={true}
            >
              <GridTileImage
                alt={product.title}
                label={{
                  title: product.title,
                  amount: product.price.amount,
                  currencyCode: product.price.currencyCode,
                }}
                src={product.featuredImage?.url}
                fill
                sizes="(min-width: 1024px) 20vw, (min-width: 768px) 25vw, (min-width: 640px) 33vw, (min-width: 475px) 50vw, 100vw"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
