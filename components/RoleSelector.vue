<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { useShipmentStore, UserRole } from "@/stores";

const shipmentStore = useShipmentStore();
const isOpen = ref(false);
const dropdownRef = ref<HTMLElement | null>(null);
const roles: UserRole[] = ["Admin", "Warehouse", "Driver"];

function selectRole(role: UserRole) {
   shipmentStore.setRole(role);
   isOpen.value = false;
}

function handleClickOutside(event: MouseEvent) {
   if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
      if (isOpen.value) {
         isOpen.value = false;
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
   <div class="RoleSelector" ref="dropdownRef">
      <button @click="isOpen = !isOpen" class="RoleButton">
         <span class="RoleLabel">Role:</span>
         <span class="CurrentRole">{{ shipmentStore.currentUserRole }}</span>
         <span class="Arrow" :class="{ Rotated: isOpen }">▼</span>
      </button>
      
      <div v-if="isOpen" class="Dropdown">
         <div
            v-for="role in roles"
            :key="role"
            @click="selectRole(role)"
            class="DropdownItem"
            :class="{ Selected: shipmentStore.currentUserRole === role }"
         >
            {{ role }}
         </div>
      </div>
   </div>
</template>

<style scoped>
.RoleSelector {
   position: relative;
}

.RoleButton {
   display: flex;
   align-items: center;
   gap: 8px;
   padding: 10px 16px;
   background-color: white;
   border: 2px solid var(--Primary-Blue);
   border-radius: 8px;
   cursor: pointer;
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 14px;
   color: var(--Primary-Blue);
   transition-duration: 500ms;
}

.RoleButton:hover {
   background-color: var(--Primary-Blue);
   color: white;
}

.RoleLabel {
   font-weight: 400;
   opacity: 0.8;
}

.CurrentRole {
   font-weight: 700;
}

.Arrow {
   font-size: 10px;
   transition: transform 300ms ease;
}

.Arrow.Rotated {
   transform: rotate(180deg);
}

.Dropdown {
   position: absolute;
   top: calc(100% + 8px);
   right: 0;
   background-color: white;
   border: 2px solid var(--Primary-Blue);
   border-radius: 8px;
   box-shadow: 0px 5px 15px rgba(0, 0, 0, 0.1);
   overflow: hidden;
   z-index: 1000;
   min-width: 120px;
}

.DropdownItem {
   padding: 12px 16px;
   cursor: pointer;
   font-family: "Product Sans", Verdana, Geneva, Tahoma, sans-serif;
   font-size: 14px;
   color: var(--Primary-Blue);
   transition: background-color 200ms ease;
}

.DropdownItem:hover {
   background-color: rgba(30, 58, 138, 0.1);
}

.DropdownItem.Selected {
   background-color: var(--Primary-Blue);
   color: white;
   font-weight: 700;
}

@media (max-width: 768px) {
   .RoleButton {
      padding: 8px 12px;
      font-size: 12px;
   }
   
   .Dropdown {
      min-width: 100px;
      right: -5px;
   }
   
   .DropdownItem {
      padding: 10px 12px;
      font-size: 12px;
   }
}

@media (max-width: 480px) {
   .RoleButton {
      padding: 6px 10px;
      font-size: 11px;
   }
   
   .RoleLabel {
      display: none;
   }
}
</style>
