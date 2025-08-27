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
let usuario = "";
async function register() {
    const nombreInput = document.getElementById("nombreUsuario");
    if (!nombreInput) return;
    usuario = nombreInput.value.trim();
    if (!usuario) return;
    await addDoc(collection(db, "login"), {
        usuario: usuario
    });
    mostrarPestaña('inicio');
    agregarBienvenida()
}
window.register = register;
async function login() {
    const nombreInput = document.getElementById("userId");
    if (!nombreInput) return;
    usuario = nombreInput.value.trim();
    if (!usuario) return;
    const q = query(collection(db, "login"), where("usuario", "==", usuario));
    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) {
        alert("Usuario no encontrado. Por favor, regístrate primero.");
        return;
    }
    mostrarPestaña('inicio');
    agregarBienvenida()
}
window.login = login;
function mostrarBienvenida(usuario) {
    const h1 = document.createElement("h1");
    h1.textContent = `${usuario} Bienvenid@ a Mia Nails`;
    return h1;
}
function agregarBienvenida() {
    const contenedor = document.getElementById("bienvenida");
    if (!contenedor) return;
    contenedor.innerHTML = "";
    contenedor.appendChild(mostrarBienvenida(usuario));
}
window.agregarBienvenida = agregarBienvenida;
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
        if (
            fechaCita >= new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()) &&
            data.usuario === usuario
        ) {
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
async function crearCita() {
    const nombre = document.getElementById("nombre")?.value.trim() || "";
    const telefono = document.getElementById("telefono")?.value.trim() || "";
    const fecha = document.getElementById("fecha")?.value.trim() || "";
    const hora = document.getElementById("hora")?.value.trim() || "";
    const servicio = document.getElementById("servicio")?.value || "";
    const pago = document.getElementById("pago")?.value || "";
    const pagarServ = Number(document.getElementById("pagarServ")?.value) || 0;
    let impuesto = 0;
    if (pago === "Efectivo") impuesto = 500;
    const nCitasRef = doc(db, "citas", "N de citas");
    const nCitasSnap = await getDoc(nCitasRef);
    let ultimaCita = nCitasSnap.exists() ? Number(nCitasSnap.data().ultimaCita) : 0;
    const nDeCita = ultimaCita + 1;
    await setDoc(nCitasRef, { ultimaCita: nDeCita });
    const total = pagarServ + impuesto;
    const infoCita = {
        "a pagar": pagarServ,
        horario: hora,
        impuesto: impuesto,
        metodo: pago,
        nDeCita: nDeCita,
        pagado: false,
        pendiente: true,
        servicio: servicio,
        total: total,
        usuario: nombre,
        vencimiento: fecha,
        telefono: telefono
    };
    await addDoc(collection(db, "citas"), infoCita);
    citaEmbled(infoCita);
    alert(`Cita creada con éxito. Tu número de cita es: ${nDeCita}`);
    mostrarPestaña('inicio');
}
window.crearCita = crearCita;
function citaEmbled(infoCita) {
    const webhook = hookDescifrada();
    const embed = {
        title: `✨ Nueva Cita #${infoCita.nDeCita} - ${infoCita.servicio || "Servicio"} ✨`,
        color: 0xE91E63,
        description: `**Usuario:** ${infoCita.usuario}\n**Teléfono:** ${infoCita.telefono}\n**Fecha:** ${infoCita.vencimiento}\n**Horario:** ${infoCita.horario}\n\n[Ver información de Citas Pendientes](https://abelcraftok.github.io/mia-nails/admin.html)`,
        fields: [
            {
                name: "Método de Pago",
                value: infoCita.metodo,
                inline: true
            },
            {
                name: "Pagado",
                value: infoCita.pagado ? "✅ Sí" : "❌ No",
                inline: true
            },
            {
                name: "Pendiente",
                value: infoCita.pendiente ? "🕒 Sí" : "✔️ No",
                inline: true
            },
            {
                name: "Importe",
                value: `$${infoCita["a pagar"]} ARS`,
                inline: true
            },
            {
                name: "Impuesto",
                value: `$${infoCita.impuesto} ARS`,
                inline: true
            },
            {
                name: "Total a Pagar",
                value: `💸 **$${infoCita.total} ARS**`,
                inline: false
            }
        ],
        footer: {
            text: "",
            icon_url: "https://cdn-icons-png.flaticon.com/512/2922/2922510.png"
        },
        timestamp: new Date().toISOString()
    };
    const mensaje = {
        content: `📝 **Nueva cita registrada por ${infoCita.usuario}**`,
        embeds: [embed]
    };
    fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mensaje)
    });
}
async function finalizarPago() {
    const nDeCita = prompt("Escribe el Número de tu Cita:");
    if (!nDeCita) return;
    const citasRef = collection(db, "citas");
    const q = query(citasRef, where("nDeCita", "==", Number(nDeCita)));
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
        alert("No se encontró la cita con ese número.");
        return;
    }
    const citaDoc = snapshot.docs[0];
    await updateDoc(citaDoc.ref, { pagado: true });
    if (typeof cerrarTodosMenus === "function") cerrarTodosMenus();
    mostrarPestaña('inicio');
}
window.finalizarPago = finalizarPago;