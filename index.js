const db = new Dexie('agenda')
db.version(1).stores({ contactos: "++id, nombre, telefono, correo" })

const btnAnadirModal = document.getElementById("btnAnadirModal")
const nombre = document.getElementById('nombre')
const telefono = document.getElementById('telefono')
const correo = document.getElementById('correo')
const listaRegistros = document.getElementById('lista-registros')
const txtBuscar = document.getElementById('txtBuscar')

btnAnadirModal.onclick = async () => {
    if (nombre.value.trim().length > 0 && telefono.value.trim().length > 0 && correo.value.trim().length > 0) {
        await db.contactos.add({ nombre: nombre.value, telefono: telefono.value, correo: correo.value })
        document.getElementById('form-agregar').reset()
        bootstrap.Modal.getInstance(document.getElementById('exampleModal')).hide()
        listarContactos()
    } else {
        alert("Por favor, rellena todos los campos.")
    }
}

const listarContactos = async () => {
    const listaCont = await db.contactos.toArray();
    listaRegistros.innerHTML = listaCont.map(
        (contacto) => `
        <tr>
            <td>${contacto.nombre}</td>
            <td>${contacto.telefono}</td>
            <td>${contacto.correo}</td>
        </tr>
    `).join('')
};

window.onload = listarContactos;

const eliminarContacto = async (id) => {
    await db.contactos.delete(id)
    await listarContactos()
}

document.addEventListener('keydown', function (event) {
    buscarContacto()
})

const buscarContacto = async () => {
    const palabra = txtBuscar.value.toLowerCase()
    const listaCont = await db.contactos.toArray();
    const resultados = listaCont.filter(contacto =>
        contacto.nombre.toLowerCase().includes(palabra) ||
        contacto.telefono.toLowerCase().includes(palabra) ||
        contacto.correo.toLowerCase().includes(palabra)
    );
    listaRegistros.innerHTML = resultados.map(
        (contacto) => `
        <tr>
            <td>${contacto.nombre}</td>
            <td>${contacto.telefono}</td>
            <td>${contacto.correo}</td>
        </tr>
    `).join('');
}