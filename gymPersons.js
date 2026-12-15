const configuracion = {
    correo: "jatuno83@gmail.com",
    telefono: "",
    whatsapp: "https://wa.me/529811933100",
    instagram: "https://www.instagram.com/jatotun/",
    facebook: "https://www.facebook.com/jato.tun",
    analytics: "G-W4BCJRYEK1"
};

const menu = document.getElementById("menu");
const botonMenu = document.getElementById("boton_menu");

if (menu && botonMenu) {

    botonMenu.addEventListener("click", function() {

        botonMenu.setAttribute(
            "aria-expanded",
            menu.classList.toggle("mostrar")
        );

    });

    menu.querySelectorAll("a").forEach(function(enlace) {

        enlace.addEventListener("click", function() {

            menu.classList.remove("mostrar");

            botonMenu.setAttribute("aria-expanded", "false");

        });

    });

}

document.querySelectorAll("[data-foto]").forEach(function(contenedor) {

    const imagen = new Image();

    imagen.alt = contenedor.textContent.trim();

    imagen.onload = function() {

        contenedor.replaceChildren(imagen);

    };

    imagen.src = "assets/Imagenes/" + contenedor.dataset.foto;

});

const formulario = document.getElementById("formulario");

if (formulario) {

    const parametros = new URLSearchParams(window.location.search);

    const planSeleccionado = parametros.get("plan");

    const planesDisponibles = ["Básico", "Premium", "VIP"];

    if (planesDisponibles.includes(planSeleccionado)) {

        document.getElementById("plan").value = planSeleccionado;

        document.getElementById("mensaje").value =
            "Me gustaría obtener más información sobre la membresía " +
            planSeleccionado;

    }

    document.querySelectorAll(".elegir").forEach(function(boton) {

        boton.addEventListener("click", function() {

            const plan = boton.dataset.plan;

            document.getElementById("plan").value = plan;

            document.getElementById("mensaje").value =
                "Me gustaría obtener más información sobre " + plan;

            document.getElementById("contacto").scrollIntoView({
                behavior: "smooth"
            });

            document.getElementById("nombre").focus({
                preventScroll: true
            });

        });

    });

    const datos = [
        configuracion.correo,
        configuracion.telefono
    ].filter(Boolean);

    if (datos.length) {

        document.getElementById("datos_contacto").textContent =
            datos.join(" · ");

    }

    document.querySelectorAll("[data-red]").forEach(function(boton) {

        boton.addEventListener("click", function() {

            const red = boton.dataset.red;

            const enlace = configuracion[red];

            const estado = document.getElementById("estado_redes");

            if (!enlace) {

                estado.textContent =
                    "Este canal de atención aún no está configurado";

                return;

            }

            estado.textContent = "";

            window.open(enlace, "_blank", "noopener,noreferrer");

        });

    });

    formulario.addEventListener("submit", function(evento) {

        evento.preventDefault();

        const nombre = document.getElementById("nombre").value;

        const correo = document.getElementById("correo").value;

        const plan = document.getElementById("plan").value;

        const mensaje = document.getElementById("mensaje").value;

        const estado = document.getElementById("estado");

        const texto =
            "Nombre: " + nombre + "\n" +
            "Correo: " + correo + "\n" +
            "Motivo: " + plan + "\n\n" +
            "Mensaje: " + mensaje;

        if (!configuracion.correo) {

            estado.textContent =
                "El correo del gimnasio aún no está configurado";

            return;

        }

        window.location.href =
            "mailto:" + configuracion.correo +
            "?subject=" + encodeURIComponent("Dudas y aclaraciones - GymPersons") +
            "&body=" + encodeURIComponent(texto);

        estado.textContent =
            "Envía la consulta desde tu aplicación de correo";

    });

}

if (/^G-[A-Z0-9]+$/.test(configuracion.analytics)) {

    window.dataLayer = window.dataLayer || [];

    function gtag() {

        window.dataLayer.push(arguments);

    }

    const script = document.createElement("script");

    script.async = true;

    script.src =
        "https://www.googletagmanager.com/gtag/js?id=" +
        configuracion.analytics;

    document.head.appendChild(script);

    gtag("js", new Date());

    gtag("config", configuracion.analytics);

}

const gruposMusculares = {

    pecho: {

        nombre: "Pecho",

        descripcion: "El pecho está formado por diferentes regiones del músculo pectoral. Participa en movimientos de empuje y aproximación de los brazos",

        consejo: "Controla el descenso del peso y evita levantar los hombros durante los presses",

        ejercicios: [

            {
                nombre: "Press de banca",
                descripcion: "Acostado en un banco, baja la barra de forma controlada hacia el pecho y empuja hacia arriba",
                series: "4 series de 12 repeticiones"
            },

            {
                nombre: "Press inclinado",
                descripcion: "Utiliza un banco inclinado y empuja las mancuernas hacia arriba manteniendo el control",
                series: "4 series de 12 repeticiones"
            },

            {
                nombre: "Aperturas en peck deck",
                descripcion: "Con los codos ligeramente flexionados, abre los brazos y vuelve a juntarlos lentamente",
                series: "4 series de 12 repeticiones"
            }

        ]

    },

    espalda: {

        nombre: "Espalda",

        descripcion: "La espalda está formada por músculos como los dorsales, trapecios y romboides. Participa en los movimientos de tracción y ayuda a mantener una buena postura",

        consejo: "Controla el movimiento y evita utilizar demasiado impulso durante los ejercicios",

        ejercicios: [

            {
                nombre: "Jalón al pecho",
                descripcion: "Lleva la barra hacia el pecho manteniendo la espalda estable y controla el regreso",
                series: "4 series de 12 repeticiones"
            },

            {
                nombre: "Remo sentado",
                descripcion: "Lleva el agarre hacia el abdomen manteniendo el torso estable",
                series: "4 series de 12 repeticiones"
            },

            {
                nombre: "Remo con mancuerna",
                descripcion: "Apoya una mano en un banco y lleva la mancuerna hacia la cadera",
                series: "4 series de 12 repeticiones"
            }

        ]

    },

    piernas: {

        nombre: "Piernas",

        descripcion: "Las piernas incluyen cuádriceps, isquiotibiales, glúteos y pantorrillas. Son fundamentales para caminar, correr y mantener la estabilidad",

        consejo: "Utiliza un rango de movimiento que puedas controlar y mantén una postura estable",

        ejercicios: [

            {
                nombre: "Sentadilla",
                descripcion: "Flexiona caderas y rodillas para descender de manera controlada y vuelve a levantarte",
                series: "4 series de 12 repeticiones"
            },

            {
                nombre: "Peso muerto rumano",
                descripcion: "Lleva la cadera hacia atrás manteniendo la espalda estable y el peso cerca de las piernas",
                series: "4 series de 12 repeticiones"
            },

            {
                nombre: "Elevación de pantorrillas",
                descripcion: "Eleva los talones lentamente, mantén un instante y vuelve a bajar",
                series: "4 series de 12 repeticiones"
            }

        ]

    },

    hombros: {

        nombre: "Hombros",

        descripcion: "Los deltoides tienen porciones anterior, lateral y posterior. Participan en diferentes movimientos de los brazos",

        consejo: "Evita utilizar impulso y selecciona pesos que permitan movimientos controlados",

        ejercicios: [

            {
                nombre: "Press militar",
                descripcion: "Empuja las mancuernas hacia arriba sin arquear excesivamente la espalda",
                series: "4 series de 12 repeticiones"
            },

            {
                nombre: "Elevaciones laterales",
                descripcion: "Levanta las mancuernas hacia los lados con los codos ligeramente flexionados",
                series: "4 series de 12 repeticiones"
            },

            {
                nombre: "Pájaros",
                descripcion: "Inclina el torso y abre los brazos para trabajar la parte posterior del hombro",
                series: "4 series de 12 repeticiones"
            }

        ]

    },

    biceps: {

        nombre: "Bíceps",

        descripcion: "Los bíceps se encuentran en la parte anterior del brazo y ayudan a flexionar el codo y girar el antebrazo",

        consejo: "Mantén los codos relativamente estables y evita balancear el cuerpo",

        ejercicios: [

            {
                nombre: "Curl con mancuernas",
                descripcion: "Flexiona los codos para subir las mancuernas y bájalas lentamente",
                series: "4 series de 12 repeticiones"
            },

            {
                nombre: "Curl martillo",
                descripcion: "Sube las mancuernas manteniendo las palmas orientadas hacia el cuerpo",
                series: "4 series de 12 repeticiones"
            },

            {
                nombre: "Curl en polea",
                descripcion: "Flexiona los codos manteniendo tensión en el cable durante el movimiento",
                series: "4 series de 12 repeticiones"
            }

        ]

    },

    triceps: {

        nombre: "Tríceps",

        descripcion: "El tríceps se encuentra detrás del brazo y es responsable principalmente de extender el codo",

        consejo: "Evita mover demasiado los hombros y controla tanto la subida como la bajada",

        ejercicios: [

            {
                nombre: "Extensión en polea",
                descripcion: "Empuja el agarre hacia abajo extendiendo los codos sin balancearte",
                series: "4 series de 12 repeticiones"
            },

            {
                nombre: "Extensión por encima de la cabeza",
                descripcion: "Flexiona y extiende los codos manteniendo los brazos elevados",
                series: "4 series de 12 repeticiones"
            },

            {
                nombre: "Press cerrado",
                descripcion: "Realiza un press con un agarre relativamente estrecho y los codos controlados",
                series: "4 series de 12 repeticiones"
            }

        ]

    },

    abdomen: {

        nombre: "Abdomen",

        descripcion: "Los músculos abdominales ayudan a estabilizar el tronco, mantener la postura y controlar los movimientos del cuerpo",

        consejo: "Prioriza la estabilidad y la respiración en lugar de hacer repeticiones rápidamente",

        ejercicios: [

            {
                nombre: "Plancha",
                descripcion: "Mantén el cuerpo alineado apoyándote sobre antebrazos y puntas de los pies",
                series: "3 series de 30 segundos"
            },

            {
                nombre: "Crunch abdominal",
                descripcion: "Eleva ligeramente el tronco contrayendo el abdomen sin tirar del cuello",
                series: "3 series de 20 repeticiones"
            },

            {
                nombre: "Dead bug",
                descripcion: "Acostado boca arriba, extiende lentamente un brazo y la pierna contraria manteniendo el tronco estable",
                series: "3 series de 20 repeticiones por lado"
            }

        ]

    }

};

const informacionMusculo = document.getElementById("informacion_musculo");

const botonesMusculos = document.querySelectorAll(".boton_musculo");

function mostrarMusculo(nombreMusculo) {

    const musculo = gruposMusculares[nombreMusculo];

    if (!musculo || !informacionMusculo) {

        return;

    }

    informacionMusculo.innerHTML = "";

    const titulo = document.createElement("h3");

    titulo.textContent = musculo.nombre;

    const descripcion = document.createElement("p");

    descripcion.textContent = musculo.descripcion;

    const subtitulo = document.createElement("h4");

    subtitulo.textContent = "Ejercicios recomendados";

    const lista = document.createElement("div");

    lista.className = "lista_ejercicios";

    musculo.ejercicios.forEach(function(ejercicio) {

        const tarjeta = document.createElement("article");

        tarjeta.className = "ejercicio";

        const nombre = document.createElement("h4");

        nombre.textContent = ejercicio.nombre;

        const explicacion = document.createElement("p");

        explicacion.textContent = ejercicio.descripcion;

        const series = document.createElement("span");

        series.textContent = ejercicio.series;

        tarjeta.append(nombre, explicacion, series);

        lista.appendChild(tarjeta);

    });

    const consejo = document.createElement("p");

    consejo.style.marginTop = "20px";

    consejo.textContent = "Consejo: " + musculo.consejo;

    informacionMusculo.append(
        titulo,
        descripcion,
        subtitulo,
        lista,
        consejo
    );

    botonesMusculos.forEach(function(boton) {

        const seleccionado =
            boton.dataset.musculo === nombreMusculo;

        boton.classList.toggle("activo", seleccionado);

        boton.setAttribute("aria-pressed", seleccionado);

    });

}

botonesMusculos.forEach(function(boton) {

    boton.addEventListener("click", function() {

        mostrarMusculo(boton.dataset.musculo);

    });

});

const rutinas = {

    3: [

        {
            dia: "Lunes",
            entrenamiento: "Pecho, espalda, hombros y cardio"
        },

        {
            dia: "Miércoles",
            entrenamiento: "Pierna completa y abdomen"
        },

        {
            dia: "Viernes",
            entrenamiento: "Bíceps, tríceps y cardio"
        }

    ],

    4: [

        {
            dia: "Lunes",
            entrenamiento: "Pecho, espalda, hombros y cardio"
        },

        {
            dia: "Martes",
            entrenamiento: "Pierna parte delantera, pantorrillas y abdomen"
        },

        {
            dia: "Jueves",
            entrenamiento: "Bíceps, tríceps y cardio"
        },

        {
            dia: "Viernes",
            entrenamiento: "Pierna parte trasera, pantorrillas y abdomen"
        }

    ],

    5: [

        {
            dia: "Lunes",
            entrenamiento: "Pecho, espalda, hombros y cardio"
        },

        {
            dia: "Martes",
            entrenamiento: "Pierna parte delantera, pantorrillas y abdomen"
        },

        {
            dia: "Miércoles",
            entrenamiento: "Bíceps, tríceps y cardio"
        },

        {
            dia: "Jueves",
            entrenamiento: "Pierna parte trasera, pantorrillas y abdomen"
        },

        {
            dia: "Viernes",
            entrenamiento: "Pecho, espalda, hombros y cardio"
        }

    ],

    6: [

        {
            dia: "Lunes",
            entrenamiento: "Pecho, espalda, hombros y cardio"
        },

        {
            dia: "Martes",
            entrenamiento: "Pierna parte delantera, pantorrillas y abdomen"
        },

        {
            dia: "Miércoles",
            entrenamiento: "Bíceps, tríceps y cardio"
        },

        {
            dia: "Jueves",
            entrenamiento: "Pierna parte trasera, pantorrillas y abdomen"
        },

        {
            dia: "Viernes",
            entrenamiento: "Pecho, espalda, hombros y cardio"
        },

        {
            dia: "Sábado",
            entrenamiento: "Bíceps, tríceps y cardio"
        }

    ]

};

const selectorDias = document.getElementById("dias_entrenamiento");

const botonGenerar = document.getElementById("generar_rutina");

const resultadoRutina = document.getElementById("resultado_rutina");

function generarRutina() {

    if (!selectorDias || !resultadoRutina) {

        return;

    }

    const dias = selectorDias.value;

    const rutinaSeleccionada = rutinas[dias];

    if (!rutinaSeleccionada) {

        return;

    }

    resultadoRutina.innerHTML = "";

    rutinaSeleccionada.forEach(function(dia) {

        const tarjeta = document.createElement("article");

        tarjeta.className = "dia_rutina";

        const titulo = document.createElement("h3");

        titulo.textContent = dia.dia;

        const entrenamiento = document.createElement("p");

        entrenamiento.textContent = dia.entrenamiento;

        tarjeta.append(titulo, entrenamiento);

        resultadoRutina.appendChild(tarjeta);

    });

}

if (botonGenerar) {

    botonGenerar.addEventListener("click", generarRutina);

    generarRutina();

}

if (informacionMusculo) {

    mostrarMusculo("pecho");

}
