import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    getDoc,
    deleteDoc,
    doc,
    updateDoc,
    query,
    where,
    setDoc,
    serverTimestamp,
    doc as firestoreDoc
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";
const firebaseConfig = {
  apiKey: "AIzaSyDkYz9vf6_-3CXzcJvCM9P2rTxj9VW9qNo",
  authDomain: "mia-nails-293a5.firebaseapp.com",
  projectId: "mia-nails-293a5",
  storageBucket: "mia-nails-293a5.firebasestorage.app",
  messagingSenderId: "322962896765",
  appId: "1:322962896765:web:2702b42b391eb63aa73e14"
};
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
async function mostrarCitasFiltradas() {
    const listaCitasDiv = document.getElementById("listaCitas");
    if (!listaCitasDiv) return;
    const hoy = new Date();
    const citasRef = collection(db, "citas");
    const snapshot = await getDocs(citasRef);
    let citasFiltradas = [];
    snapshot.forEach(docSnap => {
        const data = docSnap.data();
        if (!data.vencimiento) return;
        const fechaCita = new Date(data.vencimiento);
        if (fechaCita >= new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate())) {
            citasFiltradas.push(data);
        }
    });
    if (citasFiltradas.length === 0) {
        listaCitasDiv.innerHTML = `<p class="texto rojo">No se han encontrado Citas</p>`;
        return;
    }
    let resultado = "";
    citasFiltradas.forEach(cita => {
        resultado += `
            <div class="cita">
                <strong>Usuario:</strong> ${cita.usuario || ""}<br>
                <strong>Teléfono:</strong> ${cita.telefono || ""}<br>
                <strong>Numero de Cita:</strong> ${cita.nDeCita || ""}<br>
                <strong>Tipo de Servicio:</strong> ${cita.servicio || ""}<br>
                <strong>Metodo:</strong> ${cita.metodo || ""}<br>
                <strong>Fecha:</strong> ${cita.vencimiento || ""}<br>
                <strong>Horario:</strong> ${cita.horario || ""}<br>
                <strong>Pagado:</strong> ${cita.pagado ? "Sí" : "No"}<br>
                <strong>Importe:</strong> $${cita["a pagar"] || ""} (pesos)<br>
                <strong>Impuesto:</strong> $${cita.impuesto || ""} (pesos)<br>
                <strong>Total a Pagar:</strong> $${cita.total || ""} (pesos)<br>
            </div>
            <hr>
        `;
    });
    listaCitasDiv.innerHTML = resultado;
}
window.mostrarCitasFiltradas = mostrarCitasFiltradas;