<script setup lang="ts">
import { ref } from "vue";
import { ProofEvent } from "@/stores";

interface Props {
   events: ProofEvent[];
   shipmentId: string;
}

const props = defineProps<Props>();
const isExpanded = ref(false);

function formatTimestamp(timestamp: string): string {
   const date = new Date(timestamp);
   return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
   });
}
</script>

<template>
   <div class="ChainOfCustody">
      <button @click="isExpanded = !isExpanded" class="ToggleButton">
         <span>Chain of Custody Log</span>
         <span class="Arrow" :class="{ Rotated: isExpanded }">▼</span>
      </button>
      
      <div v-if="isExpanded" class="Timeline">
         <div v-for="(event, index) in events" :key="event.id" class="TimelineItem">
            <div class="TimelineDot"></div>
            <div class="TimelineContent">
               <div class="TimelineHeader">
                  <span class="Timestamp">{{ formatTimestamp(event.timestamp) }}</span>
                  <span class="Location">{{ event.location }}</span>
               </div>
               <p class="Description">{{ event.description }}</p>
               <div v-if="event.temperature !== undefined" class="Metadata">
                  <span class="MetadataItem">
                     <strong>Temperature:</strong> {{ event.temperature }}°C
                  </span>
                  <span v-if="event.doorOpenEvents !== undefined" class="MetadataItem">
                     <strong>Door Opens:</strong> {{ event.doorOpenEvents }}
                  </span>
               </div>
               <div v-if="event.photoUrl" class="PhotoContainer">
                  <img :src="event.photoUrl" alt="Proof photo" class="Photo" />
               </div>
            </div>
         </div>
      </div>
   </div>
</template>

<style scoped>
.ChainOfCustody {
   margin-top: 20px;
   border: 2px solid var(--Primary-Blue);
   border-radius: 10px;
   overflow: hidden;
   background-color: white;
}

.ToggleButton {
   width: 100%;
   padding: 15px 20px;
   background-color: var(--Primary-Blue);
   color: white;
   border: none;
   display: flex;
   justify-content: space-between;
   align-items: center;
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 16px;
   font-weight: 700;
   cursor: pointer;
   transition-duration: 500ms;
}

.ToggleButton:hover {
   background-color: #3B82F6;
}

.Arrow {
   transition: transform 300ms ease;
}

.Arrow.Rotated {
   transform: rotate(180deg);
}

.Timeline {
   padding: 20px;
   max-height: 600px;
   overflow-y: auto;
}

.TimelineItem {
   display: flex;
   gap: 15px;
   margin-bottom: 25px;
   position: relative;
}

.TimelineItem:last-child {
   margin-bottom: 0;
}

.TimelineItem:not(:last-child)::after {
   content: "";
   position: absolute;
   left: 7px;
   top: 20px;
   bottom: -25px;
   width: 2px;
   background-color: var(--Primary-Blue);
   opacity: 0.3;
}

.TimelineDot {
   width: 16px;
   height: 16px;
   border-radius: 50%;
   background-color: var(--Primary-Blue);
   border: 3px solid white;
   box-shadow: 0 0 0 2px var(--Primary-Blue);
   flex-shrink: 0;
   margin-top: 5px;
}

.TimelineContent {
   flex: 1;
}

.TimelineHeader {
   display: flex;
   justify-content: space-between;
   align-items: center;
   margin-bottom: 8px;
   flex-wrap: wrap;
   gap: 10px;
}

.Timestamp {
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 14px;
   font-weight: 700;
   color: var(--Primary-Blue);
}

.Location {
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 14px;
   color: #6B7280;
}

.Description {
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 16px;
   color: var(--Primary-Blue);
   margin: 0 0 10px 0;
   line-height: 1.5;
}

.Metadata {
   display: flex;
   gap: 20px;
   margin-bottom: 10px;
   flex-wrap: wrap;
}

.MetadataItem {
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 14px;
   color: #6B7280;
}

.MetadataItem strong {
   color: var(--Primary-Blue);
}

.PhotoContainer {
   margin-top: 10px;
}

.Photo {
   max-width: 200px;
   max-height: 150px;
   border-radius: 8px;
   border: 2px solid var(--Primary-Blue);
   box-shadow: 0px 2px 5px rgba(0, 0, 0, 0.1);
}

@media (max-width: 768px) {
   .ToggleButton {
      font-size: 14px;
      padding: 12px 15px;
   }
   
   .Timeline {
      padding: 15px;
   }
   
   .TimelineItem {
      gap: 10px;
   }
   
   .TimelineHeader {
      flex-direction: column;
      align-items: flex-start;
   }
   
   .Metadata {
      flex-direction: column;
      gap: 5px;
   }
   
   .Photo {
      max-width: 150px;
      max-height: 120px;
   }
}
</style>
