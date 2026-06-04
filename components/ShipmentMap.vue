<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { useRouter } from "vue-router";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useShipmentStore, Shipment } from "@/stores";

const router = useRouter();
const mapContainer = ref<HTMLElement | null>(null);
let map: L.Map | null = null;
let markers: L.Marker[] = [];
let heatLayer: any = null;

const shipmentStore = useShipmentStore();

function viewShipment(id: string) {
   router.push(`/shipment/${id}`);
}

onMounted(() => {
   if (mapContainer.value) {
      map = L.map(mapContainer.value).setView([6.5244, 3.3792], 11);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
         attribution: "© OpenStreetMap contributors",
      }).addTo(map);

      // Add shipment markers
      shipmentStore.shipments.forEach((shipment: Shipment) => {
         const markerColor = getMarkerColor(shipment.status);
         
         const customIcon = L.divIcon({
            className: "custom-marker",
            html: `<div style="
               background-color: ${markerColor};
               width: 30px;
               height: 30px;
               border-radius: 50%;
               border: 3px solid white;
               box-shadow: 0 2px 5px rgba(0,0,0,0.3);
               display: flex;
               align-items: center;
               justify-content: center;
               color: white;
               font-weight: bold;
               font-size: 12px;
            ">${shipment.id.slice(-2)}</div>`,
            iconSize: [30, 30],
            iconAnchor: [15, 15],
         });

         const marker = L.marker([shipment.currentLocation.lat, shipment.currentLocation.lng], {
            icon: customIcon,
         })
            .addTo(map)
            .bindPopup(`
               <div style="font-family: 'Product Sans', sans-serif;">
                  <strong>Shipment #${shipment.id}</strong><br>
                  Status: ${shipment.status}<br>
                  ${shipment.delayHours ? `Delay: ${shipment.delayHours}h<br>` : ''}
                  ${shipment.temperature ? `Temp: ${shipment.temperature}°C<br>` : ''}
                  <button id="view-shipment-${shipment.id}" 
                     style="margin-top: 8px; padding: 4px 8px; background: #125e8a; color: white; border: none; border-radius: 4px; cursor: pointer;">
                     View Details
                  </button>
               </div>
            `);
         
         marker.on('popupopen', () => {
            const button = document.getElementById(`view-shipment-${shipment.id}`);
            if (button) {
               button.addEventListener('click', () => viewShipment(shipment.id));
            }
         });
         
         markers.push(marker);
      });

      // Add exception heatmap (simulated with circles)
      const heatPoints = [
         { lat: 6.5, lng: 3.45, intensity: 0.8 }, // High incident area (Shipment B delay)
         { lat: 6.48, lng: 3.4, intensity: 0.9 }, // High incident area (Shipment C damage)
      ];

      heatPoints.forEach((point) => {
         L.circle([point.lat, point.lng], {
            color: "red",
            fillColor: "#f03",
            fillOpacity: point.intensity * 0.3,
            radius: 2000,
            weight: 1,
         }).addTo(map);
      });
   }
});

onUnmounted(() => {
   if (map) {
      map.remove();
      map = null;
   }
});

function getMarkerColor(status: string): string {
   switch (status) {
      case "on_time":
         return "#204b57";
      case "delayed":
         return "#f39c12";
      case "damaged":
         return "#e74c3c";
      default:
         return "#204b57";
   }
}
</script>

<template>
   <div class="ShipmentMap">
      <div ref="mapContainer" class="MapContainer"></div>
      <div class="MapLegend">
         <div class="LegendItem">
            <div class="LegendColor on-time"></div>
            <span>On Time</span>
         </div>
         <div class="LegendItem">
            <div class="LegendColor delayed"></div>
            <span>Delayed</span>
         </div>
         <div class="LegendItem">
            <div class="LegendColor damaged"></div>
            <span>Damaged</span>
         </div>
         <div class="LegendItem">
            <div class="LegendColor" style="background-color: rgba(249, 115, 22, 0.3); border: 1px solid #F97316;"></div>
            <span>High Incident Area</span>
         </div>
      </div>
   </div>
</template>

<style scoped>
.ShipmentMap {
   width: 100%;
   height: 100%;
   position: relative;
}

.MapContainer {
   width: 100%;
   height: 500px;
   border-radius: 10px;
   overflow: hidden;
   box-shadow: 0px 5px 7px rgba(32, 75, 87, 0.17);
}

.MapLegend {
   position: absolute;
   bottom: 20px;
   right: 20px;
   background-color: white;
   padding: 15px;
   border-radius: 8px;
   box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.1);
   display: flex;
   flex-direction: column;
   gap: 8px;
   z-index: 1000;
}

.LegendItem {
   display: flex;
   align-items: center;
   gap: 8px;
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 14px;
   color: var(--Primary-Blue);
}

.LegendColor {
   width: 20px;
   height: 20px;
   border-radius: 50%;
   border: 2px solid white;
   box-shadow: 0px 1px 3px rgba(0, 0, 0, 0.2);
}

.LegendColor.on-time {
   background-color: #1E3A8A;
}

.LegendColor.delayed {
   background-color: #F97316;
}

.LegendColor.damaged {
   background-color: #F97316;
}

@media (max-width: 768px) {
   .MapContainer {
      height: 400px;
   }
   
   .MapLegend {
      bottom: 10px;
      right: 10px;
      padding: 10px;
      max-width: 150px;
   }
   
   .LegendItem {
      font-size: 12px;
   }
   
   .LegendColor {
      width: 16px;
      height: 16px;
   }
}

@media (max-width: 480px) {
   .MapContainer {
      height: 350px;
   }
   
   .MapLegend {
      bottom: 5px;
      right: 5px;
      padding: 8px;
      max-width: 130px;
   }
   
   .LegendItem {
      font-size: 11px;
      gap: 5px;
   }
   
   .LegendColor {
      width: 14px;
      height: 14px;
   }
}
</style>
