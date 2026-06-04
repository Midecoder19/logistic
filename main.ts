import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router";
import { AnimateDirective } from "./directives";
import { useShipmentStore } from "./stores";
import "./styles/base.css";

const app = createApp(App);
const pinia = createPinia();

app.use(router);
app.use(pinia);
app.directive("animate", AnimateDirective);

app.mount("#vue-app");

// Initialize demo data after app is mounted
const shipmentStore = useShipmentStore();
shipmentStore.initializeDemoData();
