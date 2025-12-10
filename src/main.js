import { createApp } from 'vue';
import App from './App.vue';
import router from './router'; 
// 👇 BỔ SUNG PINIA
import { createPinia } from 'pinia'; 

// IMPORT BOOTSTRAP: CSS và JS 
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import "@fortawesome/fontawesome-free/css/all.min.css"


const app = createApp(App);
const pinia = createPinia(); // 👇 KHỞI TẠO PINIA

app.use(pinia); // 👇 GẮN PINIA VÀO APP
app.use(router); 

app.mount('#app');