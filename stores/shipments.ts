import { defineStore } from "pinia";

export type UserRole = "Admin" | "Warehouse" | "Driver";

export interface ProofEvent {
   id: string;
   timestamp: string;
   location: string;
   temperature?: number;
   doorOpenEvents?: number;
   photoUrl?: string;
   description: string;
}

export interface Shipment {
   id: string;
   status: "on_time" | "delayed" | "damaged";
   origin: { lat: number; lng: number; name: string };
   destination: { lat: number; lng: number; name: string };
   currentLocation: { lat: number; lng: number };
   delayHours?: number;
   temperature?: number;
   proofEvents: ProofEvent[];
   redFlags: string[];
}

export const useShipmentStore = defineStore("shipments", {
   state: () => ({
      shipments: [] as Shipment[],
      currentUserRole: "Admin" as UserRole,
      alertsOpen: false,
   }),
   getters: {
      getShipmentById: (state) => (id: string) => {
         return state.shipments.find((s) => s.id === id);
      },
      getRedFlags: (state) => {
         const flags: string[] = [];
         state.shipments.forEach((shipment) => {
            if (shipment.delayHours && shipment.delayHours > 2) {
               flags.push(`Shipment #${shipment.id}: Delayed ${shipment.delayHours} hours`);
            }
            if (shipment.temperature && shipment.temperature > 5) {
               flags.push(`Shipment #${shipment.id}: Temperature out of range (${shipment.temperature}°C)`);
            }
            if (shipment.status === "damaged") {
               flags.push(`Shipment #${shipment.id}: Damaged - potential liability`);
            }
         });
         return flags;
      },
   },
   actions: {
      initializeDemoData() {
         this.shipments = [
            {
               id: "1023",
               status: "on_time",
               origin: { lat: 6.5244, lng: 3.3792, name: "Lagos Warehouse" },
               destination: { lat: 6.6018, lng: 3.3515, name: "Ikeja Distribution Center" },
               currentLocation: { lat: 6.55, lng: 3.36 },
               temperature: 2,
               proofEvents: [
                  {
                     id: "e1",
                     timestamp: "2026-01-15T08:00:00Z",
                     location: "Lagos Warehouse",
                     temperature: 2,
                     doorOpenEvents: 1,
                     description: "Pickup - Package in good condition",
                  },
                  {
                     id: "e2",
                     timestamp: "2026-01-15T10:30:00Z",
                     location: "Transit Checkpoint A",
                     temperature: 2,
                     doorOpenEvents: 0,
                     description: "Transit checkpoint - No issues",
                  },
                  {
                     id: "e3",
                     timestamp: "2026-01-15T14:00:00Z",
                     location: "Ikeja Distribution Center",
                     temperature: 2,
                     doorOpenEvents: 1,
                     description: "Delivery - Package delivered successfully",
                  },
               ],
               redFlags: [],
            },
            {
               id: "1024",
               status: "delayed",
               origin: { lat: 6.5244, lng: 3.3792, name: "Lagos Warehouse" },
               destination: { lat: 6.4698, lng: 3.5852, name: "Lekki Hub" },
               currentLocation: { lat: 6.5, lng: 3.45 },
               delayHours: 4,
               temperature: 3,
               proofEvents: [
                  {
                     id: "e4",
                     timestamp: "2026-01-15T09:00:00Z",
                     location: "Lagos Warehouse",
                     temperature: 3,
                     doorOpenEvents: 1,
                     description: "Pickup - Package in good condition",
                  },
                  {
                     id: "e5",
                     timestamp: "2026-01-15T12:00:00Z",
                     location: "Route Ikorodu Road",
                     temperature: 3,
                     doorOpenEvents: 2,
                     photoUrl: "https://via.placeholder.com/150?text=Flat+Tire",
                     description: "Transit checkpoint - Flat tire incident",
                  },
                  {
                     id: "e6",
                     timestamp: "2026-01-15T16:00:00Z",
                     location: "Lekki Hub",
                     temperature: 3,
                     doorOpenEvents: 1,
                     description: "Delivery - Delayed but package intact",
                  },
               ],
               redFlags: ["Delayed 4 hours"],
            },
            {
               id: "1025",
               status: "damaged",
               origin: { lat: 6.5244, lng: 3.3792, name: "Lagos Warehouse" },
               destination: { lat: 6.4281, lng: 3.4219, name: "Apapa Port" },
               currentLocation: { lat: 6.48, lng: 3.4 },
               temperature: 6,
               proofEvents: [
                  {
                     id: "e7",
                     timestamp: "2026-01-15T07:00:00Z",
                     location: "Lagos Warehouse",
                     temperature: 2,
                     doorOpenEvents: 1,
                     description: "Pickup - Package in good condition",
                  },
                  {
                     id: "e8",
                     timestamp: "2026-01-15T11:00:00Z",
                     location: "Warehouse B",
                     temperature: 6,
                     doorOpenEvents: 3,
                     photoUrl: "https://via.placeholder.com/150?text=Damaged",
                     description: "Transit checkpoint - Package damaged at warehouse",
                  },
                  {
                     id: "e9",
                     timestamp: "2026-01-15T15:00:00Z",
                     location: "Apapa Port",
                     temperature: 6,
                     doorOpenEvents: 1,
                     description: "Delivery - Damaged package received",
                  },
               ],
               redFlags: ["Temperature out of range (6°C)", "Damaged - potential liability"],
            },
         ];
      },
      setRole(role: UserRole) {
         this.currentUserRole = role;
      },
      toggleAlerts() {
         this.alertsOpen = !this.alertsOpen;
      },
   },
});
