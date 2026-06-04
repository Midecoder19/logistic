<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import { useShipmentStore } from "@/stores";

const shipmentStore = useShipmentStore();
const dropdownRef = ref<HTMLElement | null>(null);

const alertCount = computed(() => shipmentStore.getRedFlags.length);
const alertsOpen = computed(() => shipmentStore.alertsOpen);

function toggleAlerts() {
   shipmentStore.toggleAlerts();
}

function handleClickOutside(event: MouseEvent) {
   if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
      if (alertsOpen.value) {
         shipmentStore.toggleAlerts();
      }
   }
}

onMounted(() => {
   document.addEventListener("click", handleClickOutside);
});

onUnmounted(() => {
   document.removeEventListener("click", handleClickOutside);
});
</script>

<template>
   <div class="AlertBell" ref="dropdownRef">
      <button @click="toggleAlerts" class="BellButton" :class="{ HasAlerts: alertCount > 0 }">
         <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 22C13.6569 22 15 20.6569 15 19H9C9 20.6569 10.3431 22 12 22ZM18 16V11C18 7.93 16.36 5.36 13.5 4.68V4C13.5 3.17 12.83 2.5 12 2.5C11.17 2.5 10.5 3.17 10.5 4V4.68C7.63 5.36 6 7.92 6 11V16L4 18V19H20V18L18 16Z" fill="currentColor"/>
         </svg>
         <span v-if="alertCount > 0" class="Badge">{{ alertCount }}</span>
      </button>
      
      <div v-if="alertsOpen" class="AlertDropdown">
         <div class="DropdownHeader">
            <h3>Red Flag Alerts</h3>
            <span class="AlertCount">{{ alertCount }} active</span>
         </div>
         <div class="AlertList">
            <div v-if="alertCount === 0" class="NoAlerts">
               No active alerts
            </div>
            <div v-for="(alert, index) in shipmentStore.getRedFlags" :key="index" class="AlertItem">
               <div class="AlertIcon">⚠️</div>
               <div class="AlertContent">
                  <p class="AlertMessage">{{ alert }}</p>
               </div>
            </div>
         </div>
      </div>
   </div>
</template>

<style scoped>
.AlertBell {
   position: relative;
}

.BellButton {
   position: relative;
   background: transparent;
   border: none;
   cursor: pointer;
   padding: 8px;
   display: flex;
   align-items: center;
   justify-content: center;
   color: var(--Primary-Blue);
   transition: color 300ms ease;
}

.BellButton:hover {
   color: var(--Accent-Orange);
}

.BellButton svg {
   width: 24px;
   height: 24px;
}

.Badge {
   position: absolute;
   top: 0;
      right: 0;
   background-color: #e74c3c;
   color: white;
   font-size: 10px;
   font-weight: bold;
   width: 16px;
   height: 16px;
   border-radius: 50%;
   display: flex;
   align-items: center;
   justify-content: center;
   border: 2px solid white;
}

.AlertDropdown {
   position: absolute;
   top: calc(100% + 10px);
   right: 0;
   width: 320px;
   background-color: white;
   border-radius: 10px;
   box-shadow: 0px 5px 20px rgba(0, 0, 0, 0.15);
   border: 2px solid var(--Primary-Blue);
   z-index: 1000;
   overflow: hidden;
}

.DropdownHeader {
   background-color: var(--Primary-Blue);
   color: white;
   padding: 15px;
   display: flex;
   justify-content: space-between;
   align-items: center;
}

.DropdownHeader h3 {
   margin: 0;
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 16px;
   font-weight: 700;
}

.AlertCount {
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 14px;
   opacity: 0.9;
}

.AlertList {
   max-height: 300px;
   overflow-y: auto;
   padding: 10px;
}

.NoAlerts {
   padding: 20px;
   text-align: center;
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 14px;
   color: #6B7280;
}

.AlertItem {
   display: flex;
   gap: 10px;
   padding: 12px;
   border-radius: 8px;
   background-color: rgba(30, 58, 138, 0.05);
   margin-bottom: 8px;
   transition: background-color 200ms ease;
}

.AlertItem:hover {
   background-color: rgba(30, 58, 138, 0.1);
}

.AlertItem:last-child {
   margin-bottom: 0;
}

.AlertIcon {
   font-size: 20px;
   flex-shrink: 0;
}

.AlertContent {
   flex: 1;
}

.AlertMessage {
   margin: 0;
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 14px;
   color: var(--Primary-Blue);
   line-height: 1.4;
}

@media (max-width: 768px) {
   .AlertDropdown {
      width: 280px;
      right: -10px;
   }
   
   .DropdownHeader {
      padding: 12px;
   }
   
   .DropdownHeader h3 {
      font-size: 14px;
   }
   
   .AlertList {
      max-height: 250px;
   }
}

@media (max-width: 480px) {
   .AlertDropdown {
      width: 260px;
      right: -5px;
   }
   
   .DropdownHeader h3 {
      font-size: 13px;
   }
   
   .AlertMessage {
      font-size: 13px;
   }
}
</style>
