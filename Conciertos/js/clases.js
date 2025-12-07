class Sistema {
    constructor() {

        this.listaAdministradores = [
            new Administrador("Admin1", "Aa1234"),
            new Administrador("Admin2", "Aa2345")
        ];

        this.listaUsuarios = [
            new Usuario("Ana", "Montes", "AMontes", "Am1234"),
            new Usuario("Pedro", "Suárez", "PSuarez", "Ps1234"),
            new Usuario("Lucía", "Pérez", "LPerez", "Lp1234"),
            new Usuario("Matías", "Gómez", "MGomez", "Mg1234"),
            new Usuario("Sofía", "Vega", "SVega", "Sv1234"),
            new Usuario("Juan", "Ramos", "JRamos", "Jr1234"),
            new Usuario("Laura", "Silva", "LSilva", "Ls1234"),
            new Usuario("Diego", "Fernández", "DFernandez", "Df1234"),
            new Usuario("Camila", "Rivas", "CRivas", "Cr1234"),
            new Usuario("Marcos", "López", "MLopez", "Ml1234")
        ];

        this.listaConciertos = [
            new Concierto("The Eras Tour", "Taylor Swift", 180, "Estadio Centenario", "img/img1.jpg", 7, true, true),
            new Concierto("Music of the Spheres", "Coldplay", 150, "Estadio Centenario", "img/img2.jpg", 5000, true, true),
            new Concierto("Houdini Live", "Dua Lipa", 120, "Antel Arena", "img/img3.jpg", 4000, true, false),
            new Concierto("Love On Tour", "Harry Styles", 175, "Estadio Centenario", "img/img4.jpg", 6000, false, false),
            new Concierto("Positions Tour", "Ariana Grande", 160, "Antel Arena", "img/img5.jpg", 4500, false, true)
        ];

        this.listaReservas = []

        let a = new Reserva(this.listaUsuarios[0], this.listaConciertos[0], 7, "aprobada");
        let b = new Reserva(this.listaUsuarios[1], this.listaConciertos[1], 1, "cancelada");
        let c = new Reserva(this.listaUsuarios[2], this.listaConciertos[2], 3, "pendiente");
        let d = new Reserva(this.listaUsuarios[3], this.listaConciertos[3], 4, "aprobada");
        let e = new Reserva(this.listaUsuarios[4], this.listaConciertos[4], 2, "cancelada");
        let f = new Reserva(this.listaUsuarios[5], this.listaConciertos[0], 7, "pendiente");
        let g = new Reserva(this.listaUsuarios[6], this.listaConciertos[1], 2, "aprobada");
        let h = new Reserva(this.listaUsuarios[7], this.listaConciertos[2], 1, "aprobada");
        let i = new Reserva(this.listaUsuarios[8], this.listaConciertos[3], 2, "aprobada");
        let j = new Reserva(this.listaUsuarios[9], this.listaConciertos[4], 3, "aprobada");

        this.listaUsuarios[0].miLista.push(a);
        this.listaUsuarios[1].miLista.push(b);
        this.listaUsuarios[2].miLista.push(c);
        this.listaUsuarios[3].miLista.push(d);
        this.listaUsuarios[4].miLista.push(e);
        this.listaUsuarios[5].miLista.push(f);
        this.listaUsuarios[6].miLista.push(g);
        this.listaUsuarios[7].miLista.push(h);
        this.listaUsuarios[8].miLista.push(i);
        this.listaUsuarios[9].miLista.push(j);

        this.listaReservas.push(a);
        this.listaReservas.push(b);
        this.listaReservas.push(c);
        this.listaReservas.push(d);
        this.listaReservas.push(e);
        this.listaReservas.push(f);
        this.listaReservas.push(g);
        this.listaReservas.push(h);
        this.listaReservas.push(i);
        this.listaReservas.push(j);

        this.usuarioLogueado = null;

    }

    //////////////////////////////////////////////////////////////////////////////////

    //////////////////////////////////////////////////////////////////////////////////

    // FUNCIONALIDADES GENERALES

    // CARGA LAS OPCIONES DEL SELECT A PARTIR DE LOS ELEMENTOS DE UNA LISTA CON ID Y NOMBRE.
    cargarCombo(lista) {
        let texto = ``;
        for (let i = 0; i < lista.length; i++) {
            let obj = lista[i];
            texto += `<option value="${obj.id}"> ${obj} </option>`;
        }
        return texto;
    }

    // MÉTODO PARA CARGAR UN TEXTO MEDIANTE UN ID.
    mostrarTxt(id, texto) {
        document.querySelector(id).innerHTML = texto;
    }

    // CARGAMOS BOTONES ÚNICOS PARA EDITAR LOS CONCIERTOS Y LAS RESERVAS
    cargarBotones(objParametroLista, value1, value2, id, idPlus) {
        let txt = ``;

        //Creamos un ID único para el botón que se muestre en la lista.
        let idBtn = "CON_" + idPlus + "_ID_" + id.substring(7);

        // Creamos los botones: si da "true" carga el primer botón y si da "false" carga el segundo, no carga los dos a la vez.
        objParametroLista == true ?
            txt = `<input type="button" class="btn${value1}${idPlus}" value=${value1} id="${idBtn}">` :
            txt = `<input type="button" class="btn${value2}${idPlus}" value=${value2} id="${idBtn}">`;
        return txt;
    }

    // MÉTODO PARA MOSTRAR UNA SECCIÓN Y OCULTAR LAS DEMÁS.
    mostrarSeccion(id) {
        let secciones = document.querySelectorAll("section");
        for (let i = 0; i < secciones.length; i++) {
            let section = secciones[i];
            section.style.display = "none";
        }

        document.querySelector(id).style.display = "block";
    }

    //////////////////////////////////////////////////////////////////////////////////

    //////////////////////////////////////////////////////////////////////////////////

    // F01 : CREAR CONCIERTO

    // CREAR EL OBJETO CONCIERTO
    agregarConcierto(nombre, artista, precioEntradas, descripcion, imagen, cuposConcierto, ofertaConcierto) {
        let concierto = new Concierto(nombre, artista, precioEntradas, descripcion, imagen, cuposConcierto, ofertaConcierto);
        this.listaConciertos.push(concierto);
    }

    // DETERMINA SI UN NOMBRE DE CONCIERTO EXISTE EN LA LISTA DE CONCIERTOS O NO.
    existeConcierto(nombre) {
        let existe = false;

        for (let i = 0; i < this.listaConciertos.length && !existe; i++) {
            let concierto = this.listaConciertos[i].nombre;
            if (concierto.trim().toLowerCase() == nombre.trim().toLowerCase()) {
                existe = true;
            }
        }
        return existe;
    }

    // VALIDAR QUE LOS DATOS CORRESPONDIENTES SEAN NÚMEROS MAYORES A CERO.
    validarConcierto(dato) {
        let esValido = isNaN(dato) || dato <= 0 ? false : true;
        return esValido;
    }

    // A PARTIR DEL NÚMERO DEL ID RECUPERAMOS EL ID COMPLETO DEL CONCIERTO.
    obtenerConciertoPorID(id) {
        let obj = null;
        let idConcierto = `CON_ID_${id}`;
        for (let i = 0; i < this.listaConciertos.length && obj == null; i++) {
            let concierto = this.listaConciertos[i];
            if (concierto.id == idConcierto) {
                obj = concierto;
            }
        }
        return obj;
    }

    //////////////////////////////////////////////////////////////////////////////////

    //////////////////////////////////////////////////////////////////////////////////

    // F09: RESERVA

    // A PARTIR DEL NÚMERO DEL ID RECUPERAMOS EL ID COMPLETO DE LA RESERVA.
    obtenerReservaPorID(id) {
        let obj = null;
        for (let i = 0; i < this.listaReservas.length && obj == null; i++) {
            let reserva = this.listaReservas[i];
            if (reserva.id == id) {
                obj = reserva;
            }
        }
        return obj;
    }

    reservaValida(idConciertoSeleccionado) {
        let valido = true;

        for (let i = 0; i < this.usuarioLogueado.miLista.length && valido; i++) {
            const reserva = this.usuarioLogueado.miLista[i];

            if (reserva.concierto.id == idConciertoSeleccionado) {
                valido = false;
            }
        }
        return valido;
    }

    //////////////////////////////////////////////////////////////////////////////////

    //////////////////////////////////////////////////////////////////////////////////

    // F03 : ACCEDER A LAS ESTADÍSTICAS

    // Función para calcular el balance de las reservas de un mismo estado (aprobado, pendiente o cancelado).
    // Además esta función muestra el texto resultante en el id que le indiquen.
    calcularBalanceReservas(id, estado) {
        let monto = 0;

        for (let i = 0; i < this.listaReservas.length; i++) {
            let reserva = this.listaReservas[i];
            if (reserva.estado == estado) {
                monto += (reserva.monto - reserva.descuento());
            }
        }
        this.mostrarTxt(id, monto);
    }
    //////////////////////////////////////////////////////////////////////////////////////////////////////////

    //////////////////////////////////////////////////////

    // F1O : VER CONCIERTOS EN OFERTA

    // CREA UNA LISTA DE LOS CONCIERTOS EN OFERTA
    listarConciertosEnOferta() {
        let listaDeConciertosEnOferta = [];

        for (let concierto of this.listaConciertos) {
            if (concierto.oferta == true) {
                listaDeConciertosEnOferta.push(concierto);
            }
        }
        return listaDeConciertosInactivos;
    }

    //////////////////////////////////////////////////////

    //////////////////////////////////////////////////////

    // LISTAR CONCIERTOS DISPONIBLES PARA EL CLIENTE
    listarConciertosDisponibles() {
        let listaDeConciertosDisponibles = [];

        for (let concierto of this.listaConciertos) {
            if (concierto.estado === true && concierto.cupos > 0) {
                listaDeConciertosDisponibles.push(concierto);
            }
        }
        return listaDeConciertosDisponibles;
    }

    ///////////////////////////////////////////////////////////

    ///////////////////////////////////////////////////////////

    // INICIAR SESIÓN //

    // VALIDAR NOMBRE DE USUARIO
    existeNombreUsuario(nombreUsuario) {
        let existe = false;
        for (let i = 0; i < this.listaUsuarios.length && !existe; i++) {
            let usuario = this.listaUsuarios[i];
            if (usuario.nombreDeUsuario.toLowerCase().trim() === nombreUsuario.toLowerCase().trim()) existe = true;
        }
        return existe;
    }

    // VALIDAR CONTRASEÑA
    validarPassword(pass) {
        if (pass.length >= 5) {
            let mayus = false;
            let minus = false;
            let nro = false;

            for (let i = 0; i < pass.length; i++) {
                let char = pass[i];
                if (char >= 'A' && char <= 'Z') mayus = true;
                else if (char >= 'a' && char <= 'z') minus = true;
                else if (char >= '0' && char <= '9') nro = true;
            }

            if (!mayus || !minus || !nro) {
                return false;
            }
            return true;

        }
        return false;
    }

    // INICIO DE SESIÓN --- CLIENTE
    realizarLoginUsuario(nombreUsuario, pass) {
        let loginExitoso = false;

        for (let i = 0; i < this.listaUsuarios.length && !loginExitoso; i++) {
            let usuario = this.listaUsuarios[i];
            if (usuario.nombreDeUsuario.toLowerCase() === nombreUsuario.toLowerCase() && usuario.pass === pass) {
                loginExitoso = true;
                this.usuarioLogueado = usuario;
            }
        }
        return loginExitoso;
    }

    // INICIO DE SESIÓN --- ADMIN
    realizarLoginAdmin(nombreUsuario, pass) {
        let loginExitoso = false;

        for (let i = 0; i < this.listaAdministradores.length && !loginExitoso; i++) {
            let usuario = this.listaAdministradores[i];
            if (usuario.nombreDeUsuario.toLowerCase() === nombreUsuario.toLowerCase() && usuario.pass === pass) {
                loginExitoso = true;
                this.usuarioLogueado = usuario;
            }
        }
        return loginExitoso;
    }

    // CERRAR SESIÓN --- ADMIN Y CLIENTE
    realizarLogout() {
        this.usuarioLogueado = null;
    }

    ///////////////////////////////////////////////////////////

    ///////////////////////////////////////////////////////////

    // PROCESAR RESERVA - ADMIN

    aprobarReserva(id) {
        let objReserva = this.obtenerReservaPorID(id);

        if (this.validarReservaPendiente(objReserva)) {
            objReserva.estado = "aprobada";
        } else {
            objReserva.estado = "cancelada";
        }
    }

    validarReservaPendiente(objReserva) {
        let valido = false;

        if (objReserva.usuario.saldo >= (objReserva.monto - objReserva.descuento()) &&
            objReserva.concierto.cupos >= objReserva.cantidadEntradas &&
            objReserva.concierto.estado == true) {

            valido = true;
            // AL SALDO DEL CLIENTE SE LE APLICA LA RESTA DEL MONTO QUE DEBE ABONAR POR LA COMPRA.
            objReserva.usuario.saldo -= (objReserva.monto - (objReserva.monto / 10));
            // TAMBIÉN SE RESTAN LOS CUPOS QUE HAYA COMPRADO DEL CONCIERTO.
            objReserva.concierto.cupos -= objReserva.cantidadEntradas;

            if (objReserva.concierto.cupos == 0) {
                objReserva.concierto.estado = false;
            }
        }
        return valido;
    }

    // F02: EDITAR LOS CONCIERTOS --- ADMIN

    activarEstadoConcierto(id) {
        let objConcierto = this.obtenerConciertoPorID(id);
        objConcierto.estado = true;
    }

    desactivarEstadoConcierto(id) {
        let objConcierto = this.obtenerConciertoPorID(id);
        objConcierto.estado = false;
    }

    activarOfertaConcierto(id) {
        let objConcierto = this.obtenerConciertoPorID(id);
        objConcierto.oferta = true;
    }

    desactivarOfertaConcierto(id) {
        let objConcierto = this.obtenerConciertoPorID(id);
        objConcierto.oferta = false;
    }

    actualizarCupos(id, valor) {
        let objConcierto = this.obtenerConciertoPorID(id);
        objConcierto.cupos = valor;
    }
}

// SECCIÓN DE CLASES //

let sigIDUsuario = 1;
class Usuario {
    constructor(unNombre, unApellido, nombreDeUsuario, pass) {
        this.id = sigIDUsuario++;
        this.nombre = unNombre;
        this.apellido = unApellido;
        this.nombreDeUsuario = nombreDeUsuario;
        this.pass = pass;
        this.saldo = 10000;
        this.miLista = [];
    }

    toString() {
        return this.nombreDeUsuario;
    }
}

class Administrador {
    constructor(nombreDeUsuario, pass) {
        this.nombreDeUsuario = nombreDeUsuario;
        this.pass = pass;
    }

    toString() {
        return this.nombreDeUsuario;
    }
}

let sigIDConcierto = 1;
class Concierto {
    constructor(nombre, artista, precio, descr, rutaImg, cupos, oferta, estado = true) {
        this.id = `CON_ID_${sigIDConcierto++}`;
        this.nombre = nombre;
        this.artista = artista;
        this.precio = precio;
        this.descr = descr;
        this.img = rutaImg;
        this.cupos = cupos;
        this.oferta = oferta;
        this.estado = estado;
    }

    toString() {
        return this.nombre;
    }
}

let sigIDReserva = 1;
class Reserva {
    constructor(usuario, concierto, cantidadEntradas, estado = "pendiente") {
        this.id = sigIDReserva++;
        this.usuario = usuario;
        this.concierto = concierto;
        this.cantidadEntradas = cantidadEntradas;
        this.estado = estado;
        this.monto = concierto.precio * cantidadEntradas;
    }

    toString() {
        return this.concierto.nombre;
    }

    descuento() {
        let desc = 0;
        let entradas = this.cantidadEntradas;
        if (entradas >= 4) {
            desc = this.monto / 10;
            return desc;
        }
        return desc;
    }
}