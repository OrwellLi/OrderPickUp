import { useEffect, useRef } from "react";
import type { CoffeeShop } from "@shared/schema";

interface YandexMapProps {
  shops: CoffeeShop[];
  selectedShopId?: string;
  onMarkerClick: (shop: CoffeeShop) => void;
}

declare global {
  interface Window {
    ymaps: any;
  }
}

export default function YandexMap({ shops, selectedShopId, onMarkerClick }: YandexMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (!mapRef.current) return;
    
    if (!window.ymaps) {
      console.warn('Yandex Maps API not loaded');
      return;
    }

    window.ymaps.ready(() => {
      try {
        if (!mapInstanceRef.current) {
          mapInstanceRef.current = new window.ymaps.Map(mapRef.current, {
            center: [55.7558, 37.6173],
            zoom: 13,
            controls: ['zoomControl'],
          });
        }

        mapInstanceRef.current.geoObjects.removeAll();

        shops.forEach((shop) => {
          const isSelected = shop.id === selectedShopId;
          const priceText = `${shop.minPriceRub}₽`;

          const placemark = new window.ymaps.Placemark(
            [shop.lat, shop.lng],
            {
              hintContent: shop.name,
              balloonContent: `
                <div style="padding: 8px;">
                  <strong>${shop.name}</strong><br/>
                  <span style="color: #3B82F6; font-weight: 600;">от ${priceText}</span>
                </div>
              `,
            },
            {
              preset: isSelected ? 'islands#blueDotIcon' : 'islands#darkGrayDotIcon',
              iconCaption: priceText,
            }
          );

          placemark.events.add('click', () => onMarkerClick(shop));
          mapInstanceRef.current.geoObjects.add(placemark);
        });
      } catch (error) {
        console.error('Error initializing Yandex Map:', error);
      }
    });
  }, [shops, selectedShopId, onMarkerClick]);

  return <div ref={mapRef} className="absolute inset-0" data-testid="map-view" />;
}
