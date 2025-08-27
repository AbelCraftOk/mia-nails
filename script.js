function mostrarPestaña(id) {
    document.querySelectorAll('.container').forEach(div => {
        div.style.display = 'none';
    });    
    document.getElementById(id).style.display = 'block';
}
const fechaInput = document.getElementById('fecha');
const hoy = new Date();
hoy.setDate(hoy.getDate() + 15);
const yyyy = hoy.getFullYear();
const mm = String(hoy.getMonth() + 1).padStart(2, '0');
const dd = String(hoy.getDate()).padStart(2, '0');
fechaInput.min = `${yyyy}-${mm}-${dd}`;
function mostrarMenu(menu) {
    document.getElementById(menu).classList.add('activo');
    document.getElementById('fondoDistorsionado').style.display = 'block';
}
function cerrarMenu(menu) {
    document.getElementById(menu).classList.remove('activo');
    document.getElementById('fondoDistorsionado').style.display = 'none';
}
function cerrarTodosMenus() {
    document.querySelectorAll('.menu-flotante').forEach(div => {
        div.classList.remove('activo');
    });
    document.getElementById('fondoDistorsionado').style.display = 'none';
}
function hookDescifrada() {
    const parteA1 = "http";
    const parteB2 = "s://discord.c";
    const parteC3 = "om/api/w";
    const parteD4 = "eb";
    const parteE5 = "ho";
    const parteF6 = "oks";
    const parteG7 = "/1410123731489001";
    const parteH8 = "553/32WDnGJStI25W2zQymLZFR";
    const parteI9 = "jrR8cKhLrvQNk_l0e7xT";
    const parteJ10 = "zugcgW1KBj-A";
    const parteK11 = "2mo91JPpLUi6CL";
    const webhook = parteA1 + parteB2 + parteC3 + parteD4 + parteE5 + parteF6 + parteG7 + parteH8 + parteI9 + parteJ10 + parteK11;
    return webhook;
}