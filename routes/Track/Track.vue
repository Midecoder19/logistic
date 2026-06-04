<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { useShipmentStore } from "@/stores/shipments";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./Track.css";

const router = useRouter();
const shipmentStore = useShipmentStore();

const shipmentId = ref("");
const shipment = ref<any>(null);
const notFound = ref(false);
const tracking = ref(false);
const mapContainer = ref<HTMLElement | null>(null);
let map: L.Map | null = null;
let marker: L.Marker | null = null;

onMounted(() => {
   shipmentStore.initializeDemoData();
});

const trackShipment = () => {
   if (!shipmentId.value.trim()) {
      return;
   }

   tracking.value = true;
   notFound.value = false;
   shipment.value = null;

   // Simulate lookup delay
   setTimeout(() => {
      const found = shipmentStore.getShipmentById(shipmentId.value);
      if (found) {
         shipment.value = found;
         console.log("Shipment found:", found);
         // Initialize map when shipment is found and DOM is updated
         setTimeout(() => {
            initMap();
         }, 500);
      } else {
         notFound.value = true;
         console.log("Shipment not found for ID:", shipmentId.value);
      }
      tracking.value = false;
   }, 500);
};

const initMap = () => {
   if (!mapContainer.value || !shipment.value) {
      console.log("Map container or shipment not available", { mapContainer: !!mapContainer.value, shipment: !!shipment.value });
      return;
   }

   console.log("Initializing map for shipment:", shipment.value.id);
   console.log("Map container element:", mapContainer.value);
   console.log("Map container dimensions:", {
      width: mapContainer.value.offsetWidth,
      height: mapContainer.value.offsetHeight,
      display: window.getComputedStyle(mapContainer.value).display,
      visibility: window.getComputedStyle(mapContainer.value).visibility,
      opacity: window.getComputedStyle(mapContainer.value).opacity,
   });

   // Clear existing map
   if (map) {
      map.remove();
      map = null;
   }

   try {
      // Create new map
      map = L.map(mapContainer.value, {
         center: [shipment.value.currentLocation.lat, shipment.value.currentLocation.lng],
         zoom: 10,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
         attribution: "© OpenStreetMap contributors",
         maxZoom: 19,
      }).addTo(map);

      console.log("Tile layer added");

      // Force map to invalidate size and redraw
      setTimeout(() => {
         if (map) {
            map.invalidateSize();
            console.log("Map size invalidated");
            // Force a redraw
            map.eachLayer((layer) => {
               if (layer instanceof L.TileLayer) {
                  layer.redraw();
               }
            });
            console.log("Map redraw forced");
         }
      }, 100);

      console.log("Map created successfully");

   // Add marker for current location
   const markerColor = shipment.value.status === "on_time" ? "#10B981" : 
                       shipment.value.status === "delayed" ? "#F59E0B" : "#EF4444";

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
      ">${shipment.value.id.slice(-2)}</div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 15],
   });

   marker = L.marker(
      [shipment.value.currentLocation.lat, shipment.value.currentLocation.lng],
      { icon: customIcon }
   ).addTo(map);

   // Add origin marker
   const originIcon = L.divIcon({
      className: "custom-marker",
      html: `<div style="
         background-color: #3B82F6;
         width: 25px;
         height: 25px;
         border-radius: 50%;
         border: 2px solid white;
         box-shadow: 0 2px 5px rgba(0,0,0,0.3);
      "></div>`,
      iconSize: [25, 25],
      iconAnchor: [12, 12],
   });

   L.marker([shipment.value.origin.lat, shipment.value.origin.lng], { icon: originIcon })
      .addTo(map)
      .bindPopup(`Origin: ${shipment.value.origin.name}`);

   // Add destination marker
   const destIcon = L.divIcon({
      className: "custom-marker",
      html: `<div style="
         background-color: #6B7280;
         width: 25px;
         height: 25px;
         border-radius: 50%;
         border: 2px solid white;
         box-shadow: 0 2px 5px rgba(0,0,0,0.3);
      "></div>`,
      iconSize: [25, 25],
      iconAnchor: [12, 12],
   });

   L.marker([shipment.value.destination.lat, shipment.value.destination.lng], { icon: destIcon })
      .addTo(map)
      .bindPopup(`Destination: ${shipment.value.destination.name}`);

   console.log("Markers added successfully");
   } catch (error) {
      console.error("Error initializing map:", error);
   }
};

onUnmounted(() => {
   if (map) {
      map.remove();
      map = null;
   }
});

const viewDetails = () => {
   if (shipment.value) {
      router.push(`/shipment/${shipment.value.id}`);
   }
};
</script>

<template>
   <main class="Track">
      <section class="Section">
         <h1 class="Heading">Track Your Shipment</h1>
         <p class="Paragraph">Enter your shipment ID to track your package in real-time.</p>
         
         <div class="SearchBox">
            <input
               v-model="shipmentId"
               type="text"
               placeholder="Enter Shipment ID (e.g., 1023, 1024, 1025)"
               class="SearchInput"
               @keyup.enter="trackShipment"
            />
            <button @click="trackShipment" class="SearchButton" :disabled="tracking">
               {{ tracking ? "Tracking..." : "Track Shipment" }}
            </button>
         </div>

         <div v-if="notFound" class="NotFound">
            <p>❌ Shipment not found. Please check your shipment ID and try again.</p>
            <p class="Hint">Try one of these demo IDs: 1023, 1024, 1025</p>
         </div>

         <div v-if="shipment" class="ShipmentResult">
            <div class="ShipmentInfo">
               <div class="InfoHeader">
                  <h2>Shipment #{{ shipment.id }}</h2>
                  <span class="StatusBadge" :class="shipment.status">
                     {{ shipment.status.toUpperCase() }}
                  </span>
               </div>
               
               <div class="InfoGrid">
                  <div class="InfoCard">
                     <h3>Origin</h3>
                     <p>{{ shipment.origin.name }}</p>
                  </div>
                  <div class="InfoCard">
                     <h3>Destination</h3>
                     <p>{{ shipment.destination.name }}</p>
                  </div>
                  <div class="InfoCard" v-if="shipment.delayHours">
                     <h3>Delay</h3>
                     <p>{{ shipment.delayHours }} hours</p>
                  </div>
                  <div class="InfoCard" v-if="shipment.temperature !== undefined">
                     <h3>Temperature</h3>
                     <p>{{ shipment.temperature }}°C</p>
                  </div>
               </div>

               <div class="MapSection">
                  <h3>Live Shipment Map</h3>
                  <div v-if="shipment" ref="mapContainer" class="MapContainer" id="track-map"></div>
                  <div v-else class="MapPlaceholder">
                     <p>Track a shipment to see the live map</p>
                  </div>
               </div>

               <button @click="viewDetails" class="ViewDetailsButton">
                  View Full Details →
               </button>
            </div>
         </div>
      </section>
   </main>
</template>

<style scoped>
.Track {
   min-height: 100vh;
   padding: calc(var(--Header-Size) + 40px) 20px 150px;
   display: flex;
   flex-direction: column;
   align-items: center;
   overflow-x: hidden;
   width: 100%;
   max-width: 100%;
}

.Section {
   max-width: 1000px;
   margin: 0 auto;
   width: 100%;
   overflow-x: hidden;
   height: auto !important;
   min-height: auto !important;
   max-height: none !important;
}

.Heading {
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 36px;
   font-weight: 700;
   color: var(--Primary-Blue);
   margin-bottom: 12px;
   text-align: center;
}

.Paragraph {
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 18px;
   color: #6B7280;
   text-align: center;
   margin-bottom: 40px;
}

.SearchBox {
   display: flex;
   gap: 15px;
   max-width: 600px;
   margin: 0 auto 40px;
}

.SearchInput {
   flex: 1;
   padding: 16px 20px;
   font-size: 16px;
   border: 2px solid var(--Primary-Blue);
   border-radius: 10px;
   outline: none;
   transition: border-color 0.3s;
}

.SearchInput:focus {
   border-color: #3B82F6;
}

.SearchButton {
   padding: 16px 32px;
   font-size: 16px;
   font-weight: 700;
   background-color: var(--Primary-Blue);
   color: white;
   border: none;
   border-radius: 10px;
   cursor: pointer;
   transition: background-color 0.3s;
}

.SearchButton:hover:not(:disabled) {
   background-color: #3B82F6;
}

.SearchButton:disabled {
   opacity: 0.6;
   cursor: not-allowed;
}

.NotFound {
   max-width: 600px;
   margin: 0 auto;
   padding: 30px;
   background-color: #FEE2E2;
   border: 2px solid #EF4444;
   border-radius: 10px;
   text-align: center;
}

.NotFound p {
   font-size: 18px;
   color: #DC2626;
   margin: 0;
}

.Hint {
   font-size: 14px;
   color: #6B7280;
   margin-top: 10px !important;
}

.ShipmentResult {
   max-width: 1000px;
   margin: 0 auto;
   width: 100%;
   box-sizing: border-box;
}

.ShipmentInfo {
   background-color: white;
   border-radius: 15px;
   padding: 20px;
   box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
   display: flex;
   flex-direction: column;
   gap: 20px;
   width: 100%;
   overflow-x: hidden;
   box-sizing: border-box;
}

.InfoHeader {
   display: flex;
   justify-content: space-between;
   align-items: center;
   margin-bottom: 20px;
   padding-bottom: 15px;
   border-bottom: 2px solid var(--Primary-Blue);
   flex-wrap: wrap;
   gap: 10px;
}

.InfoHeader h2 {
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 24px;
   font-weight: 700;
   color: var(--Primary-Blue);
   margin: 0;
}

.StatusBadge {
   padding: 6px 12px;
   font-size: 12px;
   font-weight: 700;
   border-radius: 20px;
   text-transform: uppercase;
}

.StatusBadge.on_time {
   background-color: #10B981;
   color: white;
}

.StatusBadge.delayed {
   background-color: #F59E0B;
   color: white;
}

.StatusBadge.damaged {
   background-color: #EF4444;
   color: white;
}

.InfoGrid {
   display: flex;
   flex-wrap: wrap;
   gap: 15px;
   margin-bottom: 20px;
   justify-content: flex-start;
}

.InfoCard {
   background-color: var(--Secondary-Gray);
   padding: 15px;
   border-radius: 10px;
   border-left: 4px solid var(--Primary-Blue);
   flex: 1;
   min-width: 140px;
   box-sizing: border-box;
}

.InfoCard h3 {
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 12px;
   font-weight: 700;
   color: #6B7280;
   margin: 0 0 6px 0;
   text-transform: uppercase;
}

.InfoCard p {
   font-size: 16px;
   font-weight: 600;
   color: var(--Primary-Blue);
   margin: 0;
}

.MapSection {
   margin-bottom: 20px;
   width: 100%;
}

.MapSection h3 {
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 18px;
   font-weight: 700;
   color: var(--Primary-Blue);
   margin-bottom: 15px;
}

.MapContainer {
   width: 100%;
   height: 300px !important;
   min-height: 300px !important;
   max-height: 300px !important;
   border-radius: 10px;
   overflow: hidden;
   border: 2px solid var(--Primary-Blue);
   background-color: #e5e5e5 !important;
   position: relative;
   z-index: 999 !important;
   display: block !important;
   visibility: visible !important;
   opacity: 1 !important;
}

.MapPlaceholder {
   width: 100%;
   height: 300px;
   border-radius: 10px;
   border: 2px dashed var(--Primary-Blue);
   display: flex;
   align-items: center;
   justify-content: center;
   background-color: #f5f5f5;
}

.MapPlaceholder p {
   font-size: 16px;
   color: #6B7280;
}

.ViewDetailsButton {
   width: 100%;
   padding: 12px;
   font-size: 14px;
   font-weight: 700;
   background-color: var(--Accent-Orange);
   color: white;
   border: none;
   border-radius: 10px;
   cursor: pointer;
   transition: background-color 0.3s;
}

.ViewDetailsButton:hover {
   background-color: #EA580C;
}

@media (max-width: 768px) {
   .Track {
      padding: calc(var(--Header-Size) + 20px) 15px 120px;
   }

   .Section {
      max-width: 100%;
      padding: 0 10px;
   }

   .Heading {
      font-size: 28px;
   }

   .Paragraph {
      font-size: 16px;
   }

   .SearchBox {
      flex-direction: column;
      max-width: 100%;
      gap: 10px;
   }

   .SearchBox input,
   .SearchBox button {
      width: 100%;
      box-sizing: border-box;
   }

   .ShipmentResult {
      max-width: 100%;
   }

   .ShipmentInfo {
      padding: 15px;
   }

   .InfoHeader {
      flex-direction: column;
      align-items: flex-start;
      gap: 10px;
   }

   .InfoGrid {
      flex-direction: column;
      gap: 10px;
   }

   .InfoCard {
      min-width: 100%;
   }

   .MapContainer {
      height: 250px !important;
      min-height: 250px !important;
      max-height: 250px !important;
   }

   .MapPlaceholder {
      height: 250px;
   }

   .ViewDetailsButton {
      font-size: 14px;
      padding: 10px;
   }
}

@media (max-width: 480px) {
   .Track {
      padding: calc(var(--Header-Size) + 15px) 10px 100px;
   }

   .Section {
      max-width: 100%;
      padding: 0 5px;
   }

   .Heading {
      font-size: 24px;
   }

   .Paragraph {
      font-size: 14px;
   }

   .ShipmentInfo {
      padding: 12px;
      gap: 15px;
   }

   .InfoCard {
      padding: 10px;
   }

   .InfoHeader {
      margin-bottom: 15px;
      padding-bottom: 10px;
   }

   .InfoHeader h2 {
      font-size: 18px;
   }

   .MapContainer {
      height: 200px !important;
      min-height: 200px !important;
      max-height: 200px !important;
   }

   .MapPlaceholder {
      height: 200px;
   }

   .MapSection h3 {
      font-size: 16px;
      margin-bottom: 10px;
   }

   .ViewDetailsButton {
      font-size: 13px;
      padding: 10px;
   }

   .StatusBadge {
      padding: 4px 8px;
      font-size: 10px;
   }
}
</style>
