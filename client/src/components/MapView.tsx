import { useEffect, useRef } from "react";
import type { CoffeeShop } from "@shared/schema";

interface MapViewProps {
  shops: CoffeeShop[];
  selectedShopId?: string;
  onMarkerClick: (shop: CoffeeShop) => void;
}

export default function MapView({ shops, selectedShopId, onMarkerClick }: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);

  useEffect(() => {
    if (!mapRef.current || !window.google) return;

    if (!mapInstanceRef.current) {
      mapInstanceRef.current = new window.google.maps.Map(mapRef.current, {
        center: { lat: 41.3112, lng: 69.2799 },
        zoom: 13,
        disableDefaultUI: true,
        zoomControl: true,
        styles: [
          {
            featureType: "poi",
            elementType: "labels",
            stylers: [{ visibility: "off" }],
          },
        ],
      });
    }

    markersRef.current.forEach((marker) => marker.setMap(null));
    markersRef.current = [];

    shops.forEach((shop) => {
      const isSelected = shop.id === selectedShopId;
      const priceText = `$${shop.minPriceUsd.toFixed(1)}`;

      const markerIcon = {
        url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
          <svg width="80" height="80" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
            <circle cx="40" cy="40" r="32" fill="${isSelected ? "#3B82F6" : "#1F2937"}" opacity="0.95"/>
            <text x="40" y="48" font-size="22" font-weight="600" text-anchor="middle" fill="white" font-family="Inter, sans-serif">
              ${priceText}
            </text>
          </svg>
        `)}`,
        scaledSize: new window.google.maps.Size(80, 80),
        anchor: new window.google.maps.Point(40, 40),
      };

      const marker = new window.google.maps.Marker({
        position: { lat: shop.lat, lng: shop.lng },
        map: mapInstanceRef.current,
        icon: markerIcon,
      });

      marker.addListener("click", () => onMarkerClick(shop));
      markersRef.current.push(marker);
    });
  }, [shops, selectedShopId, onMarkerClick]);

  return <div ref={mapRef} className="absolute inset-0" data-testid="map-view" />;
}
