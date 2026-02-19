"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faClock } from "@fortawesome/free-solid-svg-icons";

export default function DealsBanner() {
  return (
    <section className="py-10">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-6">

          {/* Deal of the Day */}
          <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-emerald-500 to-emerald-700 p-6 text-white">

            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-10 translate-x-10"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-10 -translate-x-10"></div>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full">
                <FontAwesomeIcon icon={faClock} className="text-xs" />
                <span>Deal of the Day</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                Fresh Organic Fruits
              </h3>

              <p className="text-white/80 mb-4">
                Get up to 40% off on selected organic fruits
              </p>

              {/* Countdown Timer Placeholder */}
              <div className="flex gap-3 mb-6">
                <div className="bg-white/20 px-3 py-2 rounded-lg text-center">
                  <div className="text-lg font-bold">12</div>
                  <div className="text-xs">Hours</div>
                </div>
                <div className="bg-white/20 px-3 py-2 rounded-lg text-center">
                  <div className="text-lg font-bold">30</div>
                  <div className="text-xs">Min</div>
                </div>
                <div className="bg-white/20 px-3 py-2 rounded-lg text-center">
                  <div className="text-lg font-bold">15</div>
                  <div className="text-xs">Sec</div>
                </div>
              </div>

              <Link
                href="/products?sort=newest"
                className="inline-flex items-center gap-2 bg-white text-emerald-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition"
              >
                Explore Now
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </div>
          </div>

          {/* New Arrivals */}
          <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-orange-500 to-orange-700 text-white p-6 shadow-md">
             <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-10 translate-x-10"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-10 -translate-x-10"></div>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full">
                <span>🔥</span>
                <span>New Arrivals</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                Exotic Vegetables
              </h3>

              <p className="text-white/80 mb-4">
                Discover our latest collection of premium vegetables
              </p>

              <div className="flex items-center gap-4 mb-6">
                <div className="text-3xl font-bold text-white">25% OFF</div>
                <div className="text-sm text-white/80">
                  Use code:{" "}
                  <span className="font-bold text-white">FRESH25</span>
                </div>
              </div>

              <Link
                href="/products?sort=newest"
                className="inline-flex items-center gap-2 bg-white text-orange-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition"
              >
                Explore Now
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

