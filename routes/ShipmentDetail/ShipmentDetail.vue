<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { useShipmentStore } from "@/stores";
import ChainOfCustody from "@/components/ChainOfCustody.vue";
import LegalExportButton from "@/components/LegalExportButton.vue";

const route = useRoute();
const shipmentStore = useShipmentStore();

const shipmentId = computed(() => route.params.id as string);
const shipment = computed(() => shipmentStore.getShipmentById(shipmentId.value));

function uploadPhoto() {
   alert("Photo upload feature - In a real app, this would open a file picker");
}

function reportIncident() {
   alert("Incident report form - In a real app, this would open an incident reporting form");
}

onMounted(() => {
   shipmentStore.initializeDemoData();
});
</script>

<template>
   <main class="ShipmentDetail">
      <section class="Section">
         <div v-if="shipment" class="DetailContainer">
            <div class="Header">
               <h1 class="Heading">Shipment #{{ shipment.id }}</h1>
               <div class="StatusBadge" :class="shipment.status">
                  {{ shipment.status.toUpperCase() }}
               </div>
            </div>

            <div class="InfoGrid">
               <div class="InfoCard">
                  <h3 class="CardTitle">Route</h3>
                  <p class="CardText">
                     {{ shipment.origin.name }} → {{ shipment.destination.name }}
                  </p>
               </div>
               <div class="InfoCard">
                  <h3 class="CardTitle">Current Location</h3>
                  <p class="CardText">
                     {{ shipment.currentLocation.lat.toFixed(4) }}, {{ shipment.currentLocation.lng.toFixed(4) }}
                  </p>
               </div>
               <div v-if="shipment.delayHours" class="InfoCard">
                  <h3 class="CardTitle">Delay</h3>
                  <p class="CardText">{{ shipment.delayHours }} hours</p>
               </div>
               <div v-if="shipment.temperature !== undefined" class="InfoCard">
                  <h3 class="CardTitle">Temperature</h3>
                  <p class="CardText">{{ shipment.temperature }}°C</p>
               </div>
            </div>

            <div v-if="shipment.redFlags.length > 0" class="RedFlags">
               <h3 class="SectionHeading">Red Flags</h3>
               <div class="FlagList">
                  <div v-for="(flag, index) in shipment.redFlags" :key="index" class="FlagItem">
                     ⚠️ {{ flag }}
                  </div>
               </div>
            </div>

            <ChainOfCustody v-if="shipmentStore.currentUserRole === 'Admin'" :events="shipment.proofEvents" :shipment-id="shipment.id" />

            <!-- Warehouse-specific: Upload Photo button -->
            <div v-if="shipmentStore.currentUserRole === 'Warehouse'" class="Actions">
               <button @click="uploadPhoto" class="UploadButton">
                  📷 Upload Photo
               </button>
            </div>

            <!-- Driver-specific: Checklist and Incident Report -->
            <div v-if="shipmentStore.currentUserRole === 'Driver'" class="DriverActions">
               <div class="Checklist">
                  <h3>Pre-Trip Inspection</h3>
                  <label>
                     <input type="checkbox" checked />
                     Vehicle condition OK
                  </label>
                  <label>
                     <input type="checkbox" checked />
                     Cargo secured
                  </label>
                  <label>
                     <input type="checkbox" />
                     Documentation complete
                  </label>
               </div>
               <button @click="reportIncident" class="IncidentButton">
                  ⚠️ Report Incident
               </button>
            </div>

            <div v-if="shipmentStore.currentUserRole === 'Admin'" class="Actions">
               <LegalExportButton :shipment="shipment" />
            </div>
         </div>
         <div v-else class="NotFound">
            <h2>Shipment not found</h2>
            <p>Please check the shipment ID and try again.</p>
         </div>
      </section>
   </main>
</template>

<style scoped>
.ShipmentDetail {
   min-height: 100vh;
}

.Section {
   position: relative;
   height: 100vh;
   max-height: none;
   overflow: visible;
   padding-inline: var(--Vertical-Squeeze);
   padding-top: calc(var(--Header-Size) + 40px);
   padding-bottom: 40px;
}

.DetailContainer {
   max-width: 1000px;
   margin: 0 auto;
}

.Header {
   display: flex;
   justify-content: space-between;
   align-items: center;
   margin-bottom: 30px;
   flex-wrap: wrap;
   gap: 20px;
}

.Heading {
   font-family: "Raleway";
   font-style: normal;
   font-weight: bold;
   font-size: 60px;
   letter-spacing: 0.01em;
   background: var(--Heading-Text-Gradient);
   -webkit-background-clip: text;
   -webkit-text-fill-color: transparent;
   background-clip: text;
   margin: 0;
}

.StatusBadge {
   padding: 10px 20px;
   border-radius: 8px;
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 16px;
   font-weight: 700;
   text-transform: uppercase;
}

.StatusBadge.on_time {
   background-color: #27ae60;
   color: white;
}

.StatusBadge.delayed {
   background-color: #f39c12;
   color: white;
}

.StatusBadge.damaged {
   background-color: #e74c3c;
   color: white;
}

.InfoGrid {
   display: grid;
   grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
   gap: 20px;
   margin-bottom: 30px;
}

.InfoCard {
   background-color: white;
   border: 2px solid var(--Primary-Blue);
   border-radius: 10px;
   padding: 20px;
   box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.1);
}

.CardTitle {
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 14px;
   font-weight: 700;
   color: #6B7280;
   margin: 0 0 10px 0;
   text-transform: uppercase;
}

.CardText {
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 18px;
   color: var(--Primary-Blue);
   margin: 0;
}

.RedFlags {
   background-color: rgba(249, 115, 22, 0.1);
   border: 2px solid var(--Accent-Orange);
   border-radius: 10px;
   padding: 20px;
   margin-bottom: 30px;
}

.SectionHeading {
   font-family: "Raleway";
   font-style: normal;
   font-weight: bold;
   font-size: 24px;
   color: var(--Accent-Orange);
   margin: 0 0 15px 0;
}

.FlagList {
   display: flex;
   flex-direction: column;
   gap: 10px;
}

.FlagItem {
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 16px;
   color: var(--Primary-Blue);
   padding: 10px;
   background-color: white;
   border-radius: 6px;
}

.Actions {
   margin-top: 30px;
   display: flex;
   justify-content: flex-end;
}

.NotFound {
   text-align: center;
   padding: 60px 20px;
}

.NotFound h2 {
   font-family: "Raleway";
   font-size: 36px;
   color: var(--Primary-Blue);
   margin-bottom: 20px;
}

.NotFound p {
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 18px;
   color: #6B7280;
}

.UploadButton {
   padding: 14px 24px;
   background-color: var(--Primary-Blue);
   color: white;
   border: none;
   border-radius: 8px;
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 16px;
   font-weight: 700;
   cursor: pointer;
   transition-duration: 500ms;
}

.UploadButton:hover {
   background-color: #3B82F6;
}

.DriverActions {
   margin-top: 30px;
   display: flex;
   flex-direction: column;
   gap: 20px;
}

.Checklist {
   background-color: white;
   border: 2px solid var(--Primary-Blue);
   border-radius: 10px;
   padding: 20px;
}

.Checklist h3 {
   font-family: "Raleway";
   font-size: 20px;
   color: var(--Primary-Blue);
   margin: 0 0 15px 0;
}

.Checklist label {
   display: flex;
   align-items: center;
   gap: 10px;
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 14px;
   color: var(--Primary-Blue);
   margin-bottom: 10px;
   cursor: pointer;
}

.IncidentButton {
   padding: 14px 24px;
   background-color: var(--Accent-Orange);
   color: white;
   border: none;
   border-radius: 8px;
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 16px;
   font-weight: 700;
   cursor: pointer;
   transition-duration: 500ms;
}

.IncidentButton:hover {
   background-color: #EA580C;
}

@media (max-width: 1024px) {
   .Heading {
      font-size: 48px;
   }
}

@media (max-width: 768px) {
   .Section {
      padding-top: calc(var(--Header-Size) + 20px);
      padding-bottom: 20px;
   }
   
   .Heading {
      font-size: 36px;
   }
   
   .InfoGrid {
      grid-template-columns: 1fr;
   }
   
   .Header {
      flex-direction: column;
      align-items: flex-start;
   }
   
   .Actions {
      justify-content: stretch;
   }
   
   .Actions button {
      width: 100%;
   }
   
   .DriverActions {
      gap: 15px;
   }
   
   .Checklist {
      padding: 15px;
   }
   
   .Checklist h3 {
      font-size: 18px;
   }
}

@media (max-width: 480px) {
   .Section {
      padding-top: calc(var(--Header-Size) + 15px);
      padding-bottom: 15px;
   }
   
   .Heading {
      font-size: 28px;
   }
   
   .DetailContainer {
      padding: 15px 10px;
   }
   
   .InfoCard {
      padding: 15px;
   }
   
   .CardText {
      font-size: 16px;
   }
   
   .UploadButton,
   .IncidentButton {
      width: 100%;
      padding: 12px 20px;
      font-size: 14px;
   }
   
   .Checklist label {
      font-size: 13px;
   }
}

@media (max-width: 360px) {
   .Heading {
      font-size: 24px;
   }
   
   .InfoCard {
      padding: 12px;
   }
   
   .CardText {
      font-size: 14px;
   }
}
</style>
