// Importamos las versiones compat de Firebase para SW
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

// Configuración igual que en app.js
firebase.initializeApp({
  apiKey: "AIzaSyBh4qTZNoa6VyVjrxY-YoF0N3caOLOE5Zk",
  authDomain: "pwai20223tn031.firebaseapp.com",
  projectId: "pwai20223tn031",
  storageBucket: "pwai20223tn031.firebasestorage.app",
  messagingSenderId: "88498599759",
  appId: "1:88498599759:web:9e37a4e5e028c83267773a"
});

const messaging = firebase.messaging();

// Evento cuando llega un mensaje en segundo plano
messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "Notificación";
  const options = {
    body: payload.notification?.body || "",
    icon: "./icon-192.png"
  };
  self.registration.showNotification(title, options);
});

// Manejar clics en la notificación
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow('/'));
});
