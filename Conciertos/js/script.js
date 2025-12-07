// CREAR OBJETO SISTEMA
let sistema = new Sistema();

// CREAR LA TABLA DE BALANCE --- ADMIN
crearTablaBalanceReservas();

// CARGAR LAS TABLAS PARA ADMINISTRAR LAS RESERVAS --- ADMIN
mostrarReservasAdmin();

// CARGAR COMBOS DE CUPOS --- ADMIN
sistema.mostrarTxt("#modificarCuposConcierto", sistema.cargarCombo(sistema.listaConciertos));

// GESTIONAR EVENTOS
document.querySelector("#btnRegistro").addEventListener("click", registrarUsuario);
document.querySelector("#btnIniciarSesion").addEventListener("click", iniciarSesion);
document.querySelector("#btnLogoutAdmin").addEventListener("click", logout);
document.querySelector("#btnLogoutCliente").addEventListener("click", logout);
document.querySelector("#btnCrearConcierto").addEventListener("click", crearConcierto);
document.querySelector("#comboImgConcierto").addEventListener("change", actualizarFoto);
document.querySelector("#btnModificarCupos").addEventListener("click", modificarCupos);
document.querySelector("#btnReservarEntradas").addEventListener("click", hacerReserva);
document.querySelector("#btnCancelarReservas").addEventListener("click", cancelarSolicitud);

// F08 : RESERVAR ENTRADAS --- CLIENTE

// CREAR COMBO DE ENTRADAS SOLICITADAS PARA RESERVAR O CANCELAR --- CLIENTE
function cargarCombosReservas(listaPendientes) {

    // COMBO DE CONCIERTOS PARA CANCELAR --- CLIENTE
    sistema.mostrarTxt("#cancelarReservas", sistema.cargarCombo(listaPendientes));

    // COMBO DE CONCIERTOS PARA SOLICITAR RESERVA --- CLIENTE
    sistema.mostrarTxt("#reservarEntradas", sistema.cargarCombo(sistema.listarConciertosDisponibles()));
}

// VALIDAR LA NUEVA RESERVA SOLICITADA. SI ES VALIDA SE CARGA Y SI NO LO ES CARGA UNA ALERTA PARA NOTIFICARLO.
function hacerReserva() {
    let form = document.querySelector("#formReservarEntradas");

    if (form.reportValidity()) {
        let idConciertoSeleccionado = document.querySelector("#reservarEntradas").value;
        let idCon = idConciertoSeleccionado.substring(7);
        let nuevoConcierto = sistema.obtenerConciertoPorID(idCon);
        let cantEntradas = Number(document.querySelector("#cantidadReservarEntradas").value);

        if (!sistema.reservaValida(idConciertoSeleccionado)) {
            alert("Error: Ya realizó una reserva para este concierto.");
        } else {
            let nuevaReserva = new Reserva(sistema.usuarioLogueado, nuevoConcierto, cantEntradas);
            sistema.usuarioLogueado.miLista.push(nuevaReserva);
            sistema.listaReservas.push(nuevaReserva);
            cargarCombosReservas(listarCanceladosCliente());
            cargarHistorialCliente();
            mostrarReservasAdmin();
        }
    }
}

function cancelarSolicitud() {
    let idConciertoSeleccionado = document.querySelector("#cancelarReservas").value;

    for (let i = 0; i < sistema.usuarioLogueado.miLista.length; i++) {
        let reserva = sistema.usuarioLogueado.miLista[i];

        if (reserva.id == idConciertoSeleccionado) {
            reserva.estado = "cancelada";
            alert(`El siguiente concierto ha sido cancelado: ${reserva.concierto}`);
        }
    }
    cargarCombosReservas(listarCanceladosCliente());
    cargarHistorialCliente();
    mostrarReservasAdmin();
}

function listarCanceladosCliente() {
    let listaAux = [];

    for (let i = 0; i < sistema.usuarioLogueado.miLista.length; i++) {
        let reserva = sistema.usuarioLogueado.miLista[i];

        if (reserva.estado == "pendiente") {
            listaAux.push(reserva);
        }
    }
    return listaAux;
}

// F09 : VER HISTORIAL DE RESERVAS --- CLIENTE

function cargarHistorialCliente() {
    let texto1 = ``;
    let texto2 = ``;
    let total = 0;

    for (let i = 0; i < sistema.usuarioLogueado.miLista.length; i++) {
        let objReserva = sistema.usuarioLogueado.miLista[i];
        texto1 += `<tr>
                    <td>${objReserva.concierto.nombre}</td>
                    <td>${objReserva.cantidadEntradas}</td>
                    <td>${objReserva.monto - objReserva.descuento()}</td>
                    <td><img src="${objReserva.concierto.img}"></td>
                    <td>${objReserva.estado}</td>
                 </tr>`;
        if (objReserva.estado == "aprobada") {
            total += (objReserva.monto - objReserva.descuento());
        }
    }
    texto2 = `Saldo disponible $${sistema.usuarioLogueado.saldo} y monto total de las reservas aprobadas $${total}.`;
    sistema.mostrarTxt("#historial", texto1);
    sistema.mostrarTxt("#phistorial", texto2);
}

// SECCIÓN DE FUNCIONALIDADES PARA LOS ADMINISTRADORES

// F01: CREAR NUEVOS CONCIERTOS --- ADMIN

// Función para actualizar la foto seleccionada del combo.
function actualizarFoto() {
    let unaRuta = document.querySelector("#comboImgConcierto").value;
    document.querySelector("#fotoConcierto").src = unaRuta;
}

// Agregar un nuevo concierto a la lista si pasa las validaciones.
function crearConcierto() {
    let form = document.querySelector("#formConciertos");

    if (form.reportValidity()) {
        let nombre = document.querySelector("#nombreConcierto").value;
        let artista = document.querySelector("#nombreArtista").value;
        let precioEntradas = document.querySelector("#precioEntradas").value;
        let descripcion = document.querySelector("#descrConciertos").value;
        let imagen = document.querySelector("#comboImgConcierto").value;
        let cuposConcierto = document.querySelector("#cuposConcierto").value;
        let ofertaConcierto = document.querySelector("#ofertaConcierto").value;

        if (sistema.existeConcierto(nombre)) {
            alert("Un concierto con este nombre ya fue cargado");
        }
        else if (!sistema.validarConcierto(precioEntradas) || !sistema.validarConcierto(cuposConcierto)) {
            alert("Datos incompatibles. El precio y los cupos ingresados deben ser números mayores a cero.");
        } else {
            sistema.agregarConcierto(nombre, artista, precioEntradas, descripcion, imagen, cuposConcierto, ofertaConcierto);
            form.reset();
            actualizarSeccionAdmin(sistema.usuarioLogueado);
            mostrarConciertosDisponibles();
            alert("¡Concierto creado exitosamente!");
        }
    }
}

// LISTADO DE CONCIERTOS --- ADMIN
function visualizarConciertosAdmin() {
    let lista = sistema.listaConciertos;
    let texto = ``;

    for (let i = 0; i < lista.length; i++) {
        let objConcierto = lista[i];

        texto += `<tr>
        <td><img src="${objConcierto.img}"></td>
        <td>${objConcierto.nombre}</td>
        <td>${objConcierto.artista}</td>
        <td>${objConcierto.descr}</td>
        <td>${objConcierto.precio}</td>
        <td>${sistema.cargarBotones(objConcierto.estado, "Desactivar", "Activar", objConcierto.id, "ESTADO")}</td>
        <td>${sistema.cargarBotones(objConcierto.oferta, "Quitar", "Agregar", objConcierto.id, "OFERTA")}</td>
        <td>${objConcierto.cupos}</td>
        </tr>`
    };

    sistema.mostrarTxt("#tablaConciertosAdmin", texto);

    // F02: ADMINISTRAR CONCIERTOS --- ADMIN

    // TOMAR EL EVENTO CLICK EN LOS BOTONES QUE PERMITEN A LOS ADMIN MODIFICAR LOS CONCIERTOS EN ESTADO Y OFERTA.
    let listaBtnParaActivarEstado = document.querySelectorAll(".btnActivarESTADO");

    for (let i = 0; i < listaBtnParaActivarEstado.length; i++) {
        let boton = listaBtnParaActivarEstado[i];
        boton.addEventListener("click", activarEstadoDesdeTabla);
    }

    let listaBtnParaDesactivarEstado = document.querySelectorAll(".btnDesactivarESTADO");

    for (let i = 0; i < listaBtnParaDesactivarEstado.length; i++) {
        let boton = listaBtnParaDesactivarEstado[i];
        boton.addEventListener("click", desactivarEstadoDesdeTabla);
    }

    let listaBtnParaActivarOferta = document.querySelectorAll(".btnAgregarOFERTA");

    for (let i = 0; i < listaBtnParaActivarOferta.length; i++) {
        let boton = listaBtnParaActivarOferta[i];
        boton.addEventListener("click", activarOfertaDesdeTabla);
    }

    let listaBtnParaDesactivarOferta = document.querySelectorAll(".btnQuitarOFERTA");

    for (let i = 0; i < listaBtnParaDesactivarOferta.length; i++) {
        let boton = listaBtnParaDesactivarOferta[i];
        boton.addEventListener("click", desactivarOfertaDesdeTabla);
    }
}

// TOMAR EL CLICK DE "MODIFICAR" Y CAMBIAR LA CANTIDAD DE CUPOS SI PASA LAS VALIDACIONES.
function modificarCupos() {
    let form = document.querySelector("#formComboCupos");
    let concierto = document.querySelector("#modificarCuposConcierto").value;
    let cantCupos = document.querySelector("#nuevoValorCupos").value;
    concierto = concierto.substring(7);
    concierto = sistema.obtenerConciertoPorID(concierto);

    if (form.reportValidity() && cantCupos == 0) {
        concierto.estado = false;
        concierto.cupos = cantCupos;
        actualizarSeccionAdmin(sistema.usuarioLogueado);
        mostrarConciertosDisponibles();
        form.reset()
    } else if (form.reportValidity() && cantCupos > 0) {
        concierto.cupos = cantCupos;
        actualizarSeccionAdmin(sistema.usuarioLogueado);
        mostrarConciertosDisponibles();
        form.reset()
    } else {
        form.reset()
        alert("Error");
    }
}

// CAMBIAR EL ESTADO Y LA DISPONIBILIDAD DE OFERTA DEL CONCIERTO QUE SE CLIQUEE.
function activarEstadoDesdeTabla() {
    let id = this.id.substring(14);
    let concierto = sistema.obtenerConciertoPorID(id);

    if (concierto.cupos > 0) {
        sistema.activarEstadoConcierto(id);
        actualizarSeccionAdmin(sistema.usuarioLogueado);
        mostrarConciertosDisponibles();
    } else {
        alert("No se puede activar un concierto cuando no tiene cupos. Por favor, modifique la cantidad de cupos y vuelva a intentar.");
    }
}

function activarOfertaDesdeTabla() {
    let id = this.id.substring(14);
    sistema.activarOfertaConcierto(id);
    actualizarSeccionAdmin(sistema.usuarioLogueado);
    mostrarConciertosDisponibles();
}

function desactivarEstadoDesdeTabla() {
    let id = this.id.substring(14);
    sistema.desactivarEstadoConcierto(id);
    actualizarSeccionAdmin(sistema.usuarioLogueado);
    mostrarConciertosDisponibles();
}

function desactivarOfertaDesdeTabla() {
    let id = this.id.substring(14);
    sistema.desactivarOfertaConcierto(id);
    actualizarSeccionAdmin(sistema.usuarioLogueado);
    mostrarConciertosDisponibles();
}

// F04: EDITAR EL ESTADO DE LAS RESERVAS

// MOSTRAMOS LAS RESERVAS POR SU ESTADO EN DIFERENTES TABLAS
function mostrarReservasAdmin() {
    let texto1 = ``;
    let texto2 = ``;
    let texto3 = ``;

    for (const reserva of sistema.listaReservas) {
        if (reserva.estado == "pendiente") {
            texto1 += `<tr>
                        <td>${reserva.usuario}</td>
                        <td>${reserva.concierto.nombre}</td>
                        <td>${reserva.cantidadEntradas}</td>
                        <td>${reserva.monto - reserva.descuento()}</td>
                        <td>${sistema.cargarBotones(reserva.estado, "Procesar", "Procesar", "CON_ID_" + reserva.id, "PROCES")}</td>
                        </tr>`
        } else if (reserva.estado == "aprobada") {
            texto2 += `<tr>
                        <td>${reserva.usuario}</td>
                        <td>${reserva.concierto.nombre}</td>
                        <td>${reserva.cantidadEntradas}</td>
                        <td>${reserva.monto - reserva.descuento()}</td>
                        </tr>`
        } else {
            texto3 += `<tr>
                        <td>${reserva.usuario}</td>
                        <td>${reserva.concierto.nombre}</td>
                        <td>${reserva.cantidadEntradas}</td>
                        <td>${reserva.monto - reserva.descuento()}</td>
                        </tr>`
        }
    }

    sistema.mostrarTxt("#tablaPendientes", texto1);
    sistema.mostrarTxt("#tablaAprobadas", texto2);
    sistema.mostrarTxt("#tablaCanceladas", texto3);

    // TOMAR EL EVENTO CLICK EN LOS BOTONES QUE PERMITEN A LOS ADMIN MODIFICAR LOS CONCIERTOS EN ESTADO.
    let listaBtnParaProcesar = document.querySelectorAll(".btnProcesarPROCES");

    for (let i = 0; i < listaBtnParaProcesar.length; i++) {
        let boton = listaBtnParaProcesar[i];
        boton.addEventListener("click", procesarReservaDesdeTabla);
    }
}

function procesarReservaDesdeTabla() {
    let id = this.id.substring(14);
    sistema.aprobarReserva(id);
    crearTablaBalanceReservas()
    mostrarReservasAdmin();
    visualizarConciertosAdmin();
}

// F03: FUNCIÓN PARA ACCEDER A LAS ESTADÍSTICAS
// Creamos la tabla con datos del nombre del concierto, la cantidad de entradas y el monto de cada objeto.
// Mediante un método del sistema calculamos el balance de las reservas aprobadas.
// Mostramos el texto.
function crearTablaBalanceReservas() {
    let texto = "";

    for (let i = 0; i < sistema.listaReservas.length; i++) {
        let reserva = sistema.listaReservas[i];
        if (reserva.estado == "aprobada") {
            texto += `<tr>
                        <td>${reserva.concierto.nombre}</td>
                        <td>${reserva.cantidadEntradas}</td>
                        <td>${reserva.monto - reserva.descuento()}</td>
                      </tr>
        `;
        }
    }
    sistema.calcularBalanceReservas("#rBalance", "aprobada");
    sistema.mostrarTxt("#tablaBalanceReservas", texto);
}

// SECCIÓN DE FUNCIONALIDADES PARA LOS CLIENTES

// F07: REGISTRARSE --- CLIENTE
function registrarUsuario() {
    let form = document.querySelector("#formRegistro");

    if (form.reportValidity()) {
        let nombre = document.querySelector("#nombreCliente").value;
        let apellido = document.querySelector("#apellidoCliente").value;
        let nombreDeUsuario = document.querySelector("#nombreUsuarioCliente").value;
        let pass = document.querySelector("#passCliente").value;

        if (sistema.existeNombreUsuario(nombreDeUsuario)) {
            alert(`Ese nombre de usuario no está disponible.`);
        }
        else if (!sistema.validarPassword(pass)) {
            alert(`Contraseña inválida. Debe contener mínimo cinco caracteres, incluir al menos una mayúscula, una minúscula y un número.`);
        }
        else {
            let nuevoUsuario = new Usuario(nombre, apellido, nombreDeUsuario, pass);
            sistema.listaUsuarios.push(nuevoUsuario);
            form.reset();
            alert(`Usuario registrado con éxito.`);
        }
    }
}

// F06: VISUALIZAR EL CATÁLOGO --- CLIENTE
function mostrarConciertosDisponibles() {
    let lista = sistema.listarConciertosDisponibles();
    let texto = ``;

    for (let i = 0; i < lista.length; i++) {
        let objConcierto = lista[i];
        texto += `<tr>
        <td>${objConcierto.nombre}</td>
        <td>${objConcierto.artista}</td>
        <td>${objConcierto.descr}</td>
        <td>$${objConcierto.precio}</td>
        <td>${objConcierto.oferta ? "Sí" : "No"}</td>
        <td><img src="${objConcierto.img}"></td>
        </tr>`
    };
    sistema.mostrarTxt("#tablaDeConciertos", texto);
};

// F10: VER CONCIERTOS EN OFERTA --- CLIENTE
function mostrarConciertosEnOferta() {
    let lista = sistema.listarConciertosDisponibles();
    let texto = ``;

    for (let i = 0; i < lista.length; i++) {
        let objConcierto = lista[i];
        if (lista[i].oferta == true) {

            texto += `<tr>
            <td>${objConcierto.nombre}</td>
            <td>${objConcierto.artista}</td>
            <td>${objConcierto.descr}</td>
            <td>$${objConcierto.precio}</td>
            <td>${objConcierto.oferta ? "Sí" : "No"}</td>
            <td><img src="${objConcierto.img}"></td>
            </tr>`
        }
    };
    sistema.mostrarTxt("#tablaConciertosOferta", texto);
};

// SECCIÓN DE FUNCIONALIDADES PARA LOS ADMINISTRADORES Y CLIENTES

// F05: INICIO DE SESIÓN --- CLIENTE Y ADMIN
function iniciarSesion() {
    let form = document.querySelector("#formInicio");

    if (form.reportValidity()) {
        let nombreUsuario = document.querySelector("#usuarioLogin").value;
        let pass = document.querySelector("#passwordLogin").value;

        if (sistema.realizarLoginAdmin(nombreUsuario, pass)) {
            // Eliminamos el texto de los campos, enviamos un mensaje al admin y cargamos la sección.
            form.reset();
            alert(`¡Inicio de sesión exitoso!`);
            actualizarSeccionAdmin(nombreUsuario);
        } else if (sistema.realizarLoginUsuario(nombreUsuario, pass)) {
            // Eliminamos el texto de los campos, enviamos un mensaje al usuario, cargamos la sección del cliente y el historial de reservas.
            form.reset();
            alert(`¡Inicio de sesión exitoso!`);
            actualizarSeccionUsuario(nombreUsuario);
            cargarHistorialCliente()
        } else {
            // Enviamos un mensaje al usuario para que sepa que ante algun error en los datos no se le permitió el acceso.
            alert("Datos incorrectos");
        }
    }
}

// CERRAR SESIÓN
function logout() {
    sistema.realizarLogout();
    sistema.mostrarSeccion("#seccionInicioSesion");
}

// Función para actualizar la sección admin cada vez que algo en las tablas que ven los admin cambie.
function actualizarSeccionAdmin(nombreUsuario) {
    sistema.mostrarTxt("#tituloSectionAdmin", nombreUsuario);
    sistema.mostrarSeccion("#sectionInicioAdmin");
    visualizarConciertosAdmin();
    sistema.mostrarTxt("#modificarCuposConcierto", sistema.cargarCombo(sistema.listaConciertos));
}

// Función para actualizar la sección cliente cada vez que algo en las tablas que ven los clientes cambie.
function actualizarSeccionUsuario(nombreUsuario) {
    sistema.mostrarTxt("#tituloSectionCliente", nombreUsuario);
    sistema.mostrarSeccion("#sectionInicioCliente");
    // CARGAR LA TABLA DE CONCIERTOS --- CLIENTE
    mostrarConciertosDisponibles();
    // CARGAR EL COMBO DE CONCIERTOS PARA LA RESERVA --- CLIENTE
    cargarCombosReservas(listarCanceladosCliente());
    // MOSTRAR CONCIERTOS EN OFERTA --- CLIENTE
    mostrarConciertosEnOferta()
}