(function () {
  "use strict";

  var GUIA = window.GUIA;
  var CLAVE = "guia-fallout-v1";
  var DIA = 86400000;
  var $ = function (id) { return document.getElementById(id); };
  var estado = cargar();
  var juego = "f1";
  var zona = "inicio";

  function cargar() {
    var base = { marcas: {}, fecha: {}, abrir: false };
    try {
      var guardado = JSON.parse(localStorage.getItem(CLAVE));
      if (guardado && typeof guardado === "object") {
        base.marcas = guardado.marcas || {};
        base.fecha = guardado.fecha || {};
        base.abrir = !!guardado.abrir;
      }
    } catch (e) { /* sin almacenamiento: se avisa al guardar */ }
    return base;
  }

  function guardar() {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(estado));
    } catch (e) {
      $("sin-guardado").hidden = false;
    }
  }

  function crear(etiqueta, atributos, hijos) {
    var nodo = document.createElement(etiqueta);
    Object.keys(atributos || {}).forEach(function (k) {
      if (k === "texto") nodo.textContent = atributos[k];
      else nodo.setAttribute(k, atributos[k]);
    });
    (hijos || []).forEach(function (h) { if (h) nodo.append(h); });
    return nodo;
  }

  function datos() { return GUIA[juego]; }
  function elementos(z) { return z.misiones.concat(z.extras); }
  function todos() { return datos().zonas.reduce(function (a, z) { return a.concat(elementos(z)); }, []); }
  function hechas(lista) { return lista.filter(function (i) { return estado.marcas[i.id]; }).length; }

  function paginas() {
    var lista = [{ id: "inicio", nombre: "Antes de empezar" }].concat(datos().zonas);
    if (datos().finales.length) lista.push({ id: "finales", nombre: "Finales" });
    return lista;
  }

  /* Rutas del tipo #f1-hub o #f2-klamath (las zonas de Fallout 2 ya empiezan por "f2-") */
  function enlace(idZona) { return "#" + (idZona.indexOf(juego + "-") === 0 ? idZona : juego + "-" + idZona); }

  /* ---------- Calendario ---------- */

  function inicio() { return Date.parse(datos().inicio + "T00:00:00Z"); }

  function diaActual() {
    var fecha = estado.fecha[juego];
    if (!fecha) return 0;
    var n = Math.round((Date.parse(fecha + "T00:00:00Z") - inicio()) / DIA);
    return isNaN(n) || n < 0 ? 0 : n;
  }

  function fechaDeDia(n) { return new Date(inicio() + n * DIA).toISOString().slice(0, 10); }

  function plazos() {
    return datos().plazos.map(function (p) {
      var dia = p.dia + (p.amplia && estado.marcas[p.amplia] ? 100 : 0);
      var resuelto = !!(estado.marcas[p.id] || (p.resuelve && estado.marcas[p.resuelve]));
      return {
        id: p.id, dia: dia, texto: p.texto, resuelto: resuelto,
        porMision: !!(p.resuelve && estado.marcas[p.resuelve]),
        vencido: !resuelto && diaActual() >= dia
      };
    }).sort(function (a, b) { return a.dia - b.dia; });
  }

  function claseDe(p) { return p.resuelto ? "resuelto" : p.vencido ? "vencido" : ""; }

  function pintarCalendario() {
    var max = datos().maximoRegla;
    var hoy = diaActual();
    var lista = plazos();

    $("fecha").min = datos().inicio;
    if (document.activeElement !== $("fecha")) $("fecha").value = fechaDeDia(hoy);
    $("dias").max = max;
    $("dias").value = Math.min(hoy, max);
    $("dias").setAttribute("aria-valuetext", "Día " + hoy);

    $("marcas").replaceChildren.apply($("marcas"), lista.map(function (p, i) {
      var marca = crear("div", { class: "marca " + (i % 2 ? "abajo " : "") + claseDe(p) }, [crear("span", { texto: p.dia })]);
      marca.style.left = Math.min(p.dia / max, 1) * 100 + "%";
      return marca;
    }));

    var vencidos = lista.filter(function (p) { return p.vencido; });
    var siguiente = lista.filter(function (p) { return !p.resuelto && p.dia > hoy; })[0];
    var frase = "Día " + hoy + ". ";
    if (vencidos.length) frase += "Vencido y sin marcar: día " + vencidos.map(function (p) { return p.dia; }).join(", ") + ". ";
    if (siguiente) {
      var quedan = siguiente.dia - hoy;
      frase += "Próximo plazo: día " + siguiente.dia + ", dentro de " + quedan + (quedan === 1 ? " día" : " días") + ". " + siguiente.texto + ".";
    } else if (!vencidos.length) {
      frase += "No quedan plazos pendientes.";
    }
    $("proximo").textContent = frase;
    $("proximo").className = vencidos.length ? "vencido" : "";

    $("plazos").replaceChildren.apply($("plazos"), lista.map(function (p) {
      var casilla = crear("input", { type: "checkbox", "data-plazo": p.id });
      casilla.checked = p.resuelto;
      casilla.disabled = p.porMision;
      return crear("li", { class: claseDe(p) }, [
        crear("label", {}, [casilla, crear("b", { texto: "Día " + p.dia }), crear("span", { texto: p.texto })])
      ]);
    }));
  }

  /* ---------- Índice y progreso ---------- */

  function pintarIndice() {
    var lista = paginas();
    $("indice").replaceChildren.apply($("indice"), lista.map(function (z) {
      var items = z.misiones ? elementos(z) : [];
      var a = crear("a", { href: enlace(z.id) }, [crear("span", { texto: z.nombre })]);
      if (items.length) {
        a.append(crear("span", { class: "num", texto: hechas(items) + "/" + items.length }));
        if (hechas(items) === items.length) a.classList.add("completa");
      }
      if (z.id === zona) a.setAttribute("aria-current", "page");
      return crear("li", {}, [a]);
    }));

    $("selector").replaceChildren.apply($("selector"), lista.map(function (z) {
      var items = z.misiones ? elementos(z) : [];
      var texto = z.nombre + (items.length ? " (" + hechas(items) + " de " + items.length + ")" : "");
      return crear("option", { value: z.id, texto: texto });
    }));
    $("selector").value = zona;

    var total = todos();
    $("barra").max = total.length;
    $("barra").value = hechas(total);
    $("cuenta").textContent = hechas(total) + " de " + total.length + " completadas";
  }

  /* ---------- Contenido ---------- */

  function item(i) {
    var idCasilla = "c-" + i.id;
    var casilla = crear("input", { type: "checkbox", id: idCasilla, "data-item": i.id });
    casilla.checked = !!estado.marcas[i.id];

    var cuerpo = crear("div", {}, [crear("label", { class: "titulo", for: idCasilla, texto: i.t })]);
    if (i.en) cuerpo.append(crear("span", { class: "original", lang: "en", texto: i.en }));
    if (i.plazo || i.bando) {
      cuerpo.append(crear("div", { class: "etiquetas" }, [
        i.plazo && crear("span", { class: "etiqueta plazo", texto: i.plazo }),
        i.bando && crear("span", { class: "etiqueta bando", texto: i.bando })
      ]));
    }
    var como = i.como || [];
    if (como.length || i.premio) {
      var pasos = crear("details", { class: "pasos" }, [
        crear("summary", { texto: como.length ? "Cómo se hace" : "Qué consigues" }),
        como.length && crear("ul", {}, como.map(function (p) { return crear("li", { texto: p }); })),
        i.premio && crear("p", { class: "premio" }, [crear("b", { texto: "Recompensa: " }), document.createTextNode(i.premio)])
      ]);
      pasos.open = estado.abrir;
      cuerpo.append(pasos);
    }
    return crear("li", { class: "item" + (casilla.checked ? " hecha" : "") }, [casilla, cuerpo]);
  }

  function lista(items) { return crear("ul", { class: "lista" }, items.map(item)); }

  function vistaInicio() {
    var d = datos();
    var nodos = [
      crear("h2", { texto: "Antes de empezar " + d.nombre }),
      crear("ul", { class: "avisos" }, d.avisos.map(function (a) { return crear("li", { texto: a }); }))
    ];
    if (d.consejos.length) {
      nodos.push(crear("h3", { texto: "Consejos" }));
      nodos.push(crear("ul", {}, d.consejos.map(function (c) { return crear("li", { texto: c }); })));
    }
    if (d.enObras) nodos.push(crear("p", { class: "pasos-pendientes", texto: d.enObras }));
    nodos.push(crear("h3", { texto: "Cuánto se tarda" }));
    nodos.push(crear("table", {}, [
      crear("tr", {}, [crear("th", { texto: "Solo la historia" }), crear("td", { texto: "unas " + d.duracion.historia + " horas" })]),
      crear("tr", {}, [crear("th", { texto: "Completándolo todo" }), crear("td", { texto: "unas " + d.duracion.todo + " horas" })])
    ]));
    nodos.push(crear("h3", { texto: "Tu progreso" }));
    nodos.push(crear("p", { class: "intro", texto: "Se guarda en este navegador, sin cuentas: cada persona tiene el suyo y nadie más lo ve. Para llevarlo a otro dispositivo, descarga una copia aquí y cárgala allí. La copia incluye los dos juegos." }));
    nodos.push(crear("div", { class: "acciones" }, [
      crear("button", { type: "button", class: "boton", id: "descargar", texto: "Descargar copia" }),
      crear("label", { class: "boton archivo" }, [
        document.createTextNode("Cargar copia"),
        crear("input", { type: "file", id: "cargar", accept: ".json,application/json" })
      ]),
      crear("button", { type: "button", class: "boton peligro", id: "borrar", texto: "Borrar mi progreso de " + d.nombre })
    ]));
    nodos.push(crear("p", { id: "aviso-copia", role: "status" }));
    return nodos;
  }

  function vistaFinales() {
    return [
      crear("h2", { texto: "Finales" }),
      crear("p", { class: "intro", texto: "Cada lugar tiene su propio final. Ábrelo solo si no te importa saber qué lo decide." }),
      crear("ul", { class: "lista" }, datos().finales.map(function (f) {
        return crear("li", { class: "item" }, [crear("span"), crear("details", { class: "pasos" }, [
          crear("summary", { texto: f.lugar }),
          crear("p", { texto: f.texto })
        ])]);
      }))
    ];
  }

  function vistaZona(z) {
    var nodos = [crear("h2", { texto: z.nombre })];
    if (z.intro) nodos.push(crear("p", { class: "intro", texto: z.intro }));
    var ambos = z.misiones.length && z.extras.length;
    if (ambos) nodos.push(crear("h3", { texto: "Misiones del diario" }));
    if (z.misiones.length) nodos.push(lista(z.misiones));
    if (ambos) nodos.push(crear("h3", { texto: "Además, para no perderte nada" }));
    if (z.extras.length) nodos.push(lista(z.extras));
    return nodos;
  }

  function normal(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }

  function vistaBusqueda(q) {
    var nodos = [];
    datos().zonas.forEach(function (z) {
      var coinciden = elementos(z).filter(function (i) {
        return normal([z.nombre, i.t, i.en || "", i.premio || ""].concat(i.como || []).join(" ")).indexOf(q) !== -1;
      });
      if (coinciden.length) nodos.push(crear("h3", { texto: z.nombre }), lista(coinciden));
    });
    if (!nodos.length) nodos.push(crear("p", { texto: "Nada coincide. Prueba con otra palabra o con el nombre en inglés de la misión." }));
    return nodos;
  }

  function pintarVista() {
    var q = normal($("buscar").value.trim());
    var paginasJuego = paginas();
    var pos = paginasJuego.map(function (z) { return z.id; }).indexOf(zona);
    if (pos < 0) { pos = 0; zona = "inicio"; }

    var nodos;
    if (q) nodos = vistaBusqueda(q);
    else {
      nodos = zona === "inicio" ? vistaInicio() : zona === "finales" ? vistaFinales() : vistaZona(paginasJuego[pos]);
      var antes = paginasJuego[pos - 1];
      var despues = paginasJuego[pos + 1];
      nodos.push(crear("div", { class: "paso-zona" }, [
        antes ? crear("a", { class: "boton", href: enlace(antes.id), texto: "Anterior: " + antes.nombre }) : crear("span"),
        despues && crear("a", { class: "boton", href: enlace(despues.id), texto: "Siguiente: " + despues.nombre })
      ]));
    }
    $("vista").replaceChildren.apply($("vista"), nodos);
  }

  function pintarTodo() {
    document.querySelectorAll("[data-juego]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.juego === juego));
    });
    $("abrir").checked = estado.abrir;
    pintarCalendario();
    pintarIndice();
    pintarVista();
  }

  /* ---------- Copia del progreso ---------- */

  function idsValidos() {
    var ids = Object.create(null);
    ["f1", "f2"].forEach(function (j) {
      GUIA[j].plazos.forEach(function (p) { ids[p.id] = true; });
      GUIA[j].zonas.forEach(function (z) { elementos(z).forEach(function (i) { ids[i.id] = true; }); });
    });
    return ids;
  }

  function avisarCopia(texto) {
    if ($("aviso-copia")) $("aviso-copia").textContent = texto;
  }

  function descargarCopia() {
    var copia = { guia: "fallout", version: 1, marcas: estado.marcas, fecha: estado.fecha };
    var url = URL.createObjectURL(new Blob([JSON.stringify(copia, null, 2)], { type: "application/json" }));
    var a = crear("a", { href: url, download: "progreso-fallout.json" });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    avisarCopia("Copia descargada: progreso-fallout.json");
  }

  /* Cargar suma las marcas de la copia a las que ya hay: nunca borra nada */
  function cargarCopia(archivo) {
    var fallo = "Ese archivo no es una copia de esta guía. Elige un progreso-fallout.json.";
    if (archivo.size > 200000) { avisarCopia(fallo); return; }
    archivo.text().then(function (texto) {
      var copia = JSON.parse(texto);
      if (!copia || copia.guia !== "fallout" || !copia.marcas || typeof copia.marcas !== "object") throw new Error("formato");
      var validos = idsValidos();
      var nuevas = 0;
      Object.keys(copia.marcas).forEach(function (id) {
        if (!validos[id] || copia.marcas[id] !== true) return;
        if (!estado.marcas[id]) nuevas += 1;
        estado.marcas[id] = true;
      });
      ["f1", "f2"].forEach(function (j) {
        var f = copia.fecha && copia.fecha[j];
        if (typeof f === "string" && /^\d{4}-\d{2}-\d{2}$/.test(f) && !isNaN(Date.parse(f))) estado.fecha[j] = f;
      });
      guardar();
      pintarTodo();
      avisarCopia("Copia cargada. Casillas nuevas: " + nuevas + ".");
    }).catch(function () { avisarCopia(fallo); });
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest("#descargar")) descargarCopia();
  });

  document.addEventListener("change", function (e) {
    if (e.target.id !== "cargar" || !e.target.files.length) return;
    cargarCopia(e.target.files[0]);
    e.target.value = "";
  });

  /* Si la guía está abierta en dos pestañas, las dos muestran lo mismo */
  window.addEventListener("storage", function (e) {
    if (e.key !== CLAVE) return;
    estado = cargar();
    pintarTodo();
  });

  /* ---------- Navegación y eventos ---------- */

  function leerRuta() {
    var ruta = location.hash.slice(1);
    var partes = /^(f[12])-(.+)$/.exec(ruta);
    if (!partes) return false;
    juego = partes[1];
    var larga = datos().zonas.some(function (z) { return z.id === ruta; });
    zona = larga ? ruta : partes[2];
    return true;
  }

  window.addEventListener("hashchange", function () {
    if (!leerRuta()) return;
    $("buscar").value = "";
    pintarTodo();
    var arriba = $("contenido").getBoundingClientRect().top;
    if (arriba < 0) $("contenido").scrollIntoView();
  });

  document.querySelectorAll("[data-juego]").forEach(function (b) {
    b.addEventListener("click", function () { location.hash = b.dataset.juego + "-inicio"; });
  });

  $("selector").addEventListener("change", function () { location.hash = enlace(this.value).slice(1); });
  $("buscar").addEventListener("input", pintarVista);

  $("abrir").addEventListener("change", function () {
    estado.abrir = this.checked;
    guardar();
    document.querySelectorAll("#vista .item details").forEach(function (d) { d.open = estado.abrir; });
  });

  $("dias").addEventListener("input", function () {
    estado.fecha[juego] = fechaDeDia(Number(this.value));
    guardar();
    pintarCalendario();
  });

  $("fecha").addEventListener("change", function () {
    if (!this.value) return;
    estado.fecha[juego] = this.value;
    guardar();
    pintarCalendario();
  });

  document.addEventListener("change", function (e) {
    var id = e.target.dataset.item || e.target.dataset.plazo;
    if (!id) return;
    if (e.target.checked) estado.marcas[id] = true;
    else delete estado.marcas[id];
    var fila = e.target.closest(".item");
    if (fila) fila.classList.toggle("hecha", e.target.checked);
    guardar();
    pintarCalendario();
    pintarIndice();
    if (e.target.dataset.plazo) {
      var otra = document.querySelector('[data-plazo="' + id + '"]');
      if (otra) otra.focus();
    }
  });

  /* Borrar pide un segundo clic en el mismo botón, sin ventanas emergentes */
  document.addEventListener("click", function (e) {
    var boton = e.target.closest("#borrar");
    if (!boton) return;
    if (!boton.dataset.seguro) {
      boton.dataset.seguro = "1";
      boton.textContent = "Pulsa otra vez para borrar. No se puede deshacer";
      setTimeout(function () {
        delete boton.dataset.seguro;
        boton.textContent = "Borrar mi progreso de " + datos().nombre;
      }, 5000);
      return;
    }
    todos().concat(datos().plazos).forEach(function (i) { delete estado.marcas[i.id]; });
    delete estado.fecha[juego];
    guardar();
    pintarTodo();
  });

  leerRuta();
  pintarTodo();
})();
