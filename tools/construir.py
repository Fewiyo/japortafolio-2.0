# -*- coding: utf-8 -*-
"""
construir.py — escribe el sitio completo como HTML de verdad.

Por que existe
--------------
Hasta ahora cada pagina era un <div id="app"> vacio que main.js llenaba
en el navegador. Eso significaba que el archivo servido no tenia ni una
palabra de texto, y hay tres publicos que no ejecutan JavaScript:

  - los previsualizadores de enlaces (WhatsApp, LinkedIn, Slack)
  - los rastreadores de IA: GPTBot, ClaudeBot y PerplexityBot piden el
    HTML crudo, leen lo que hay y se van. No reintentan.
  - Google lo ejecuta, pero en una segunda pasada y sin garantias

Este script recorre js/data.js y deja el HTML escrito en disco, con todo
el texto adentro. main.js queda solo para lo que de verdad necesita al
navegador: el tema, el filtro y la animacion de entrada.

Se ejecuta solo, en cada commit, desde .githooks/pre-commit.
"""
import io
import os
import re
import sys
import html
import hashlib
import urllib.parse
import datetime

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQUI)
sys.path.insert(0, AQUI)
from leer_data import cargar  # noqa: E402

# La direccion publica del sitio. Al migrar a Hostinger se cambia SOLO
# esta linea: de aca salen las urls canonicas, las de compartir y el
# sitemap completo.
BASE = "https://japortafolio.com"

ANIO = datetime.date.today().year
HOY = datetime.date.today().isoformat()

# Idioma que se esta construyendo. main() arma primero el sitio en espanol
# en la raiz y despues el ingles dentro de en/. SUB sube un nivel extra en
# las paginas inglesas (para llegar a assets/), PREF es la carpeta del
# idioma y RUTA la direccion limpia de la pagina en curso, para el selector.
LANG, SUB, PREF, RUTA = "es", "", "", ""

UI = {
    "catalogo": ("Catálogo", "Catalog"), "servicios": ("Servicios", "Services"),
    "historia": ("Sobre mí", "About"), "cv": ("CV", "CV"), "menu": ("Menú", "Menu"),
    "ver_proyectos": ("Ver proyectos", "See projects"),
    "mas_filtros": ("Más filtros", "More filters"), "mi_cargo": ("Mi cargo", "My role"),
    "oscuro": ("Modo oscuro", "Dark mode"),
    "otro_idioma": ("English version", "Versión en español"),
    "proximamente": ("Próximamente", "Coming soon"),
    "cerrar": ("Cerrar", "Close"), "nombre": ("Nombre", "Name"), "correo": ("Correo", "Email"),
    "institucion_org": ("Institución u organización", "Institution or organization"),
    "opcional": ("(opcional)", "(optional)"), "mensaje": ("Mensaje", "Message"),
    "asunto": ("Nuevo mensaje desde japortafolio.com", "New message from japortafolio.com (English site)"),
    "enviar": ("Enviar mensaje", "Send message"),
    "curriculum": ("Currículum", "Résumé"),
    "escribeme": ("Escríbeme a", "Write to me at"),
    "propios_t": ("Mis proyectos propios", "My own projects"),
    "propios_d": ("Aplicaciones, plataformas y experimentos que construyo por mi cuenta, sin cliente. Los desarrollo y comparto en Proyecto Ja.",
                  "Apps, platforms and experiments I build on my own, with no client. I develop and share them at Proyecto Ja."),
    "ver_otras": ("Ver las otras", "Show the other"), "todo": ("Todo", "All"),
    "volver": ("Volver al catálogo", "Back to the catalog"),
    "cliente": ("Cliente", "Client"), "anio": ("Año", "Year"),
    "proyecto_de": ("Proyecto de", "A project by"), "proyecto_propio": ("Proyecto propio", "Personal project"), "curso_para": ("Curso para", "A course for"), "mi_rol": ("Mi rol", "My role"),
    "actualmente": ("Actualmente", "Currently"), "aprendizaje": ("Aprendizaje", "What I learned"),
    "autoria": ("Este es un proyecto de %s, hecho por su equipo. Aquí muestro la parte en que participé.",
                "This is a project by %s, made by its team. Here I show the part I worked on."),
    "sig_proyecto": ("Siguiente proyecto", "Next project"), "sig_curso": ("Siguiente curso", "Next course"),
    "foto": ("Foto", "Photo"),
    "periodo": ("Periodo", "Period"), "institucion": ("Institución", "Institution"),
    "cargo": ("Cargo", "Role"), "nivel": ("Nivel", "Level"), "duracion": ("Duración", "Length"),
    "equipo": ("Equipo", "Team"), "temario": ("Temario", "Syllabus"), "registro": ("Registro", "Gallery"),
    "tipo": ("Tipo", "Type"), "fecha": ("Fecha", "Date"), "estado": ("Estado", "Status"),
    "dominio": ("Dominio", "Field"), "construido": ("Construido con", "Built with"),
    "abrir": ("Abrir el proyecto", "Open the project"), "sitio_web": ("Ver el sitio web", "Visit the website"), "whatsapp": ("Escríbeme por WhatsApp", "Message me on WhatsApp"), "codigo": ("Ver el código en GitHub", "View the code on GitHub"),
    "bitacora": ("Bitácora", "Log"), "pantallas": ("Pantallas", "Screens"), "etiquetas": ("Etiquetas", "Tags"),
    "trayectoria": ("Trayectoria", "Experience"), "formacion": ("Formación", "Education"),
    "volver_blog": ("Volver al blog", "Back to the blog"),
    "video_vacio": ("Aquí va el video", "The video goes here"),
    "herramienta": ("Herramienta", "Tool"), "plantado": ("Plantado", "Planted"),
    "actualizado": ("Actualizado", "Updated"), "serie": ("Serie", "Series"),
    "para_quien": ("Para quién es:", "Who it is for:"), "contenido": ("Contenido", "Contents"),
    "posdata": ("Posdata", "Postscript"), "relacionados": ("Relacionados", "Related"),
    "ejemplo": ("Ejemplo", "Example"), "en_construccion": ("En construcción.", "Under construction."),
    "ficha_ejemplo": ("Ficha de ejemplo: el texto y los datos son de muestra, para ver cómo se verá un proyecto real.",
                      "Sample entry: the text and data are placeholders, to show how a real project will look."), "licencia": ("Licencia", "License"),
    "licencia_codigo": ("Licencia del código", "Code license"), "tiempo": ("Tiempo", "Time"),
    "materiales": ("Materiales", "Materials"), "pasos": ("Paso a paso", "Step by step"),
    "archivos": ("Archivos", "Files"), "publicado": ("También está en", "Also on"),
    "permite": ("Puedes", "You can"), "pide": ("Te pido", "I ask you to"),
    "abierto": ("Proyecto abierto", "Open project"),
    "mencion_ficha": ("Este proyecto es abierto: puedes copiarlo y adaptarlo si me mencionas.",
                      "This project is open: you can copy and adapt it if you credit me."),
    "ver_licencias": ("Qué significa esta licencia", "What this license means"),
    "sig_abierto": ("Siguiente proyecto abierto", "Next open project"),
    "herramientas": ("Herramientas", "Tools"), "reconocimientos": ("Reconocimientos", "Awards"),
    "idiomas": ("Idiomas", "Languages"), "instituciones": ("Instituciones", "Institutions"),
}


def tr(k):
    return UI[k][0 if LANG == "es" else 1]


def enlace_idioma(pre):
    """El boton ES/EN: lleva a esta misma pagina en el otro idioma."""
    otro = "en" if LANG == "es" else "es"
    destino = pre + ("en/" if otro == "en" else "") + (RUTA or "index.html")
    return ('<a class="lang-btn" href="%s" hreflang="%s" lang="%s" aria-label="%s">%s</a>'
            % (esc(destino), otro, otro, tr("otro_idioma"), otro.upper()))


# ---------------------------------------------------------------- utilidades

def esc(v):
    """Mismo escapado que hacia main.js: & < > y comillas dobles."""
    return (str(v).replace("&", "&amp;").replace("<", "&lt;")
            .replace(">", "&gt;").replace('"', "&quot;"))


def sin_html(v):
    """Texto plano, para los meta. Quita etiquetas y normaliza espacios."""
    t = re.sub(r"<[^>]+>", "", str(v))
    return html.unescape(re.sub(r"\s+", " ", t)).strip()


def recortar(t, n=155):
    t = sin_html(t)
    if len(t) <= n:
        return t
    return t[:n].rsplit(" ", 1)[0].rstrip(" ,.;:") + "…"


def hash_de(rel):
    ruta = os.path.join(RAIZ, rel)
    with open(ruta, "rb") as f:
        return hashlib.sha256(f.read()).hexdigest()[:8]


def absoluta(rel):
    if not rel:
        return ""
    if rel.startswith("http"):
        return rel
    return BASE.rstrip("/") + "/" + rel.lstrip("/")


def mayus(s):
    return s[0].upper() + s[1:] if s else ""


def ultimo_anio(a):
    nums = re.findall(r"\d{4}", str(a or ""))
    return max(int(n) for n in nums) if nums else 0


# ---------------------------------------------------------------- piezas

def portada_lisa(label, i):
    """Portada sin imagen. Los colores salen del tema, no van fijos."""
    return (
        '<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" class="portada-lisa" '
        'role="img" aria-label="%s">'
        '<defs><pattern id="p%d" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">'
        '<line x1="0" y1="0" x2="0" y2="26" stroke="var(--line)" stroke-width="9"/></pattern></defs>'
        '<rect width="800" height="600" fill="var(--card)"/>'
        '<rect width="800" height="600" fill="url(#p%d)"/>'
        "</svg>" % (esc(label), i, i)
    )


def portada(src, label, i, pre=""):
    """La foto grande del encabezado de una ficha. Tambien se abre al pincharla."""
    if not src:
        return media(src, label, i, pre)
    return '<a class="ampliar" href="%s%s%s">%s</a>' % (pre, esc(src), version(src), media(src, label, i, pre, TAM_ANCHA))


def media(src, label, i, pre="", tam=None):
    if not src:
        return portada_lisa(label, i)
    return imagen(src, label, pre, tam or TAM_TARJETA)


# ---------------------------------------------------------------- fotos livianas
# Las fotos originales miden hasta 1600 px y pesan hasta 500 KB. En un
# celular una tarjeta se ve a ~100 px y una foto de ficha a ~340 px, asi
# que el navegador bajaba 5 MB solo en la portada. Por cada foto se
# generan copias WebP de 480 y 960 px en assets/min/ (misma ruta que en
# assets/img/), y el <img> las ofrece con srcset para que el navegador
# elija la mas chica que le sirva. El original queda para el visor.
# Solo se regenera una copia si falta o si el original es mas nuevo.
# Sin Pillow el sitio se construye igual, con las fotos originales.
try:
    from PIL import Image
except ImportError:
    Image = None

ANCHOS = (480, 960)
# cuanto ocupa cada foto en pantalla, para que el navegador elija copia
TAM_TARJETA = "(min-width:1100px) 380px, (min-width:820px) 50vw, 104px"
TAM_FICHA = "(min-width:1200px) 576px, (min-width:820px) 50vw, 100vw"
TAM_ANCHA = "(min-width:1200px) 1152px, 100vw"
_medidas = {}


def _copias(src):
    """Devuelve ((ancho, alto), [(ruta_copia, ancho), ...]) o None."""
    if src in _medidas:
        return _medidas[src]
    res = None
    origen = os.path.join(RAIZ, src)
    if (Image and src.startswith("assets/img/") and os.path.isfile(origen)
            and src.lower().endswith((".jpg", ".jpeg", ".png"))):
        with Image.open(origen) as im:
            w, h = im.size
            copias = []
            for ancho in ANCHOS:
                if ancho >= w * 0.9:
                    continue
                rel = "assets/min/" + os.path.splitext(src[len("assets/img/"):])[0] + "-%d.webp" % ancho
                destino = os.path.join(RAIZ, rel)
                if not os.path.exists(destino) or os.path.getmtime(destino) < os.path.getmtime(origen):
                    os.makedirs(os.path.dirname(destino), exist_ok=True)
                    chica = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
                    chica = chica.resize((ancho, round(h * ancho / w)), Image.LANCZOS)
                    chica.save(destino, "WEBP", quality=78, method=6)
                copias.append((rel, ancho))
        res = ((w, h), copias)
    _medidas[src] = res
    return res


def version(src):
    """?v=huella para archivos locales, vacio si no existe el archivo."""
    return "?v=" + hash_de(src) if os.path.isfile(os.path.join(RAIZ, src)) else ""


def imagen(src, alt, pre="", tam=TAM_FICHA):
    """Un <img> con copias livianas, medidas (para que la pagina no salte
    mientras carga) y carga diferida."""
    datos = _copias(src)
    if not datos:
        return '<img src="%s%s" alt="%s" loading="lazy" decoding="async">' % (pre, esc(src), esc(alt))
    (w, h), copias = datos
    # ?v= con la huella del original: si la foto cambia (por ejemplo, un
    # mockup nuevo con el mismo nombre), cambia la direccion y el navegador
    # no sigue mostrando la version guardada en cache.
    v = version(src)
    srcset = ", ".join("%s%s%s %dw" % (pre, esc(r), v, a) for r, a in copias + [(src, w)])
    return ('<img src="%s%s%s" srcset="%s" sizes="%s" width="%d" height="%d" alt="%s" loading="lazy" decoding="async">'
            % (pre, esc(src), v, srcset, tam, w, h, esc(alt)))


def abiertos_visibles(sitio):
    return [a for a in sitio.get("abiertos", []) if not a.get("oculto")]


def nav(activa, pre, sitio):
    inicio = pre + PREF + "index.html"
    enlaces = [
        (tr("catalogo"), "#catalogo" if activa == "home" else inicio + "#catalogo", "catalogo", False),
        (tr("servicios"), "#servicios" if activa == "home" else inicio + "#servicios", "servicios", False),
        (tr("historia"), pre + PREF + "historia.html", "historia", False),
        (tr("cv"), "#cv", "cv", False),
        ((sitio["blog"]["texto"], pre + PREF + "blog/", "blog", False) if abiertos_visibles(sitio) and not sitio["blog"]["url"]
         else (sitio["blog"]["texto"], sitio["blog"]["url"], "blog", sitio["blog"]["url"].startswith("http") and "proyectoja" not in sitio["blog"]["url"])),
    ]
    partes = sitio["nombre"].split(" ")
    pila, apellidos = partes[0], " ".join(partes[1:])

    trozos = []
    for texto, href, clave, externo in enlaces:
        if externo and not href:
            trozos.append('<a href="#" aria-disabled="true" title="%s">%s</a>' % (tr("proximamente"), esc(texto)))
            continue
        attrs = ' target="_blank" rel="noopener"' if externo else ""
        if activa == clave:
            attrs += ' aria-current="page"'
        trozos.append('<a href="%s"%s>%s</a>' % (esc(href), attrs, esc(texto)))

    return (
        '<nav class="nav" id="nav"><div class="nav__in">'
        '<a class="nav__name" href="%s">'
        '<span class="nav__marca" aria-hidden="true"></span>%s'
        '<span class="nav__name-resto"> %s</span>'
        '<span class="nav__name-rol"> — %s</span></a>'
        # En el celular los destinos van en un panel que abre este boton
        # (referente: rots.cl); en el escritorio el boton no se ve.
        '<button class="nav__burger" id="menu-btn" type="button" aria-expanded="false" '
        'aria-controls="nav-menu" aria-label="%s"><span></span><span></span><span></span></button>'
        '<div class="nav__links" id="nav-menu"><div class="nav__menu">%s</div>'
        '<div class="nav__ctrl">%s'
        '<button class="theme-btn" id="theme" type="button" role="switch" aria-checked="true" aria-label="%s">'
        '<span class="switch" aria-hidden="true"><span class="switch__knob">'
        '<svg class="ico-sol" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><g stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 1.5v2.5M12 20v2.5M1.5 12H4M20 12h2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8"/></g></svg>'
        '<svg class="ico-luna" viewBox="0 0 24 24"><path fill="currentColor" d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1z"/></svg>'
        '</span></span>'
        "</button>"
        "</div></div></div></nav>"
        % (esc(inicio), esc(pila), esc(apellidos), esc(sitio["rol"]), tr("menu"), "".join(trozos),
           enlace_idioma(pre), tr("oscuro"))
    )


ICONOS = {
    "LinkedIn": '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11.5H3zM9.5 9.75h3.83v1.57h.05c.53-1 1.84-2.07 3.79-2.07 4.05 0 4.8 2.67 4.8 6.13v5.87h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29h-4z"/>',
    "Instagram": '<path d="M12 2.2c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.21 8.8 2.2 12 2.2zm0 4.86a4.94 4.94 0 1 0 0 9.88 4.94 4.94 0 0 0 0-9.88zm0 8.15a3.21 3.21 0 1 1 0-6.42 3.21 3.21 0 0 1 0 6.42zm5.14-9.5a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3z"/>',
    "GitHub": '<path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/>',
    "Behance": '<path d="M8.2 11.3c.9-.4 1.5-1.1 1.5-2.3 0-2.3-1.7-2.9-3.7-2.9H0v12.3h6.2c2.3 0 4.4-1.1 4.4-3.6 0-1.6-.8-2.8-2.4-3.5zM2.7 8.2h2.6c1 0 1.9.3 1.9 1.4 0 1.1-.7 1.5-1.7 1.5H2.7zm2.9 7.9H2.7v-3.4h3c1.2 0 2 .5 2 1.8 0 1.3-1 1.6-2.1 1.6zM21.6 7.3h-5.9V5.9h5.9zM24 14.3c0-2.6-1.5-4.8-4.3-4.8-2.7 0-4.5 2-4.5 4.7 0 2.8 1.7 4.7 4.5 4.7 2.1 0 3.5-1 4.2-3h-2.2c-.2.8-1.2 1.2-1.9 1.2-1.4 0-2.1-.8-2.1-2.2h6.3v-.6zm-6.3-1c.1-1.1.8-1.8 1.9-1.8 1.2 0 1.8.7 1.9 1.8z"/>',
}


def icono_red(r):
    """Enlace a una red como icono; si la red no tiene icono, va como texto."""
    svg = ICONOS.get(r["nombre"])
    externo = ' target="_blank" rel="noopener"' if r["url"].startswith("http") else ""
    if not svg:
        return '<a href="%s"%s>%s</a>' % (esc(r["url"]), externo, esc(r["nombre"]))
    return ('<a class="red" href="%s"%s aria-label="%s" title="%s">'
            '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">%s</svg></a>'
            % (esc(r["url"]), externo, esc(r["nombre"]), esc(r["nombre"]), svg))


ICONO_WA = ('<svg class="btn__wa" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z"/></svg>')


def whatsapp(sitio):
    """Enlace al chat de WhatsApp con el primer mensaje ya escrito."""
    return "https://wa.me/%s?text=%s" % (sitio["whatsapp"], urllib.parse.quote(sitio["whatsappMensaje"]))


def pie(pre, sitio):
    descargas = [d for d in sitio.get("descargas", []) if d.get("url")]
    bloque_desc = ""
    if descargas:
        bloque_desc = (
            '<div class="footer__descargas rise">'
            + "".join(
                '<a class="btn btn--linea" href="%s%s" download>%s</a>'
                % (pre if not d["url"].startswith("http") else "", esc(d["url"]), esc(d["nombre"]))
                for d in descargas
            )
            + "</div>"
        )
    redes = "".join(icono_red(r) for r in sitio["redes"])
    cvs = "".join(
        '<a class="cv-doc" href="%s%s" target="_blank" rel="noopener">'
        '<span class="cv-doc__ico" aria-hidden="true">PDF</span>'
        '<span class="cv-doc__txt"><b>%s</b><span>%s</span></span>'
        '<span class="cv-doc__flecha" aria-hidden="true">↗</span></a>'
        % (pre, esc(c["url"] if LANG == "es" else c["url"].replace(".pdf", "-en.pdf")),
           esc(c["titulo"]), esc(c["detalle"]))
        for c in sitio.get("cv", []))
    bloque_cv = ('<div class="cv-bloque rise" id="cv"><p class="eyebrow">%s</p>'
                 '<div class="cv-docs">%s</div></div>' % (tr("curriculum"), cvs)) if cvs else ""
    return (
        '<footer class="footer" id="contacto"><div class="wrap">'
        '<p class="eyebrow">%s</p>'
        '<h2 class="rise">%s <a href="mailto:%s">%s</a></h2>'
        '<div class="footer__acciones rise">'
        '<a class="btn btn--wa" href="%s" target="_blank" rel="noopener">%s%s</a>'
        '<div class="redes">%s</div></div>'
        "%s%s"
        '<div class="footer__bottom">'
        "<div>© %d %s</div>"
        "</div></div></footer>"
        % (esc(sitio["footer"]), tr("escribeme"), esc(sitio["email"]), esc(sitio["email"]),
           esc(whatsapp(sitio)), ICONO_WA, tr("whatsapp"), redes, bloque_cv, bloque_desc, ANIO, esc(sitio["nombre"]))
    )


def encabezado_seccion(s):
    intro = '<p class="intro">%s</p>' % esc(s["intro"]) if s.get("intro") else ""
    return ('<div class="section-head rise"><p class="eyebrow">%s</p><h2>%s</h2>%s</div>'
            % (esc(s["eyebrow"]), esc(s["titulo"]), intro))


def pieza(g, label, i, pre=""):
    if g.get("tipo") == "youtube" and g.get("src"):
        cuerpo = ('<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/%s" '
                  'title="%s" loading="lazy" allowfullscreen></iframe></div>' % (esc(g["src"]), esc(label)))
    elif g.get("tipo") == "video" and g.get("src"):
        cuerpo = '<video src="%s%s" controls preload="metadata" playsinline></video>' % (pre, esc(g["src"]))
    elif g.get("src"):
        return foto_ampliable(g["src"], g.get("pie"), label, pre, g.get("credito"))
    else:
        cuerpo = media(g.get("src"), label, i, pre)
    pie_txt = "<figcaption>%s</figcaption>" % esc(g["pie"]) if g.get("pie") else ""
    return '<figure class="rise">%s%s</figure>' % (cuerpo, pie_txt)


# ---------------------------------------------------------------- catalogo

def _inv(f):
    return [-ord(c) for c in f]


def franja_propios(sitio):
    """Cierre del catalogo: lo propio vive en proyectoja.cl."""
    return ('<a class="franja-propios rise" href="https://proyectoja.cl/">'
            '<span class="franja-propios__t">%s</span><span class="franja-propios__d">%s</span>'
            '<span class="franja-propios__b">proyectoja.cl <span aria-hidden="true">&rarr;</span></span></a>'
            % (tr("propios_t"), tr("propios_d")))


def catalogo(sitio, pre=""):
    items = []
    # nombre del estudio -> id de la organizacion ("Ideo Maker" -> "ideo-maker")
    por_nombre = {o["nombre"]: o["id"] for o in sitio.get("organizaciones", [])}
    for p in sitio.get("proyectos", []):
        # Los proyectos de Ideo Maker se muestran como de Ideo Maker: el
        # estudio va sobre el titulo, el cliente en la meta y abajo la
        # parte en que participe. Ademas suman la etiqueta del estudio.
        estudio = p.get("estudio")
        items.append({
            "href": pre + "proyectos/%s/" % p["id"], "img": p.get("img"), "titulo": p["titulo"],
            "etiquetas": p.get("tags", []),
            "org": p.get("org") or por_nombre.get(estudio, ""),
            "meta": [mayus(p.get("cliente")), p.get("anio")], "anio": p.get("anio"),
            "sello": sello_proyecto(p),
            "participacion": p.get("participacion"),
        })
    for c in sitio.get("cursos", []):
        items.append({
            "href": pre + "cursos/%s/" % c["id"], "img": c.get("portada"), "titulo": c["nombre"],
            "etiquetas": [v for v in (c.get("etiqueta"), c.get("anio"), c.get("nivel")) if v],
            # igual que los proyectos de Ideo Maker: de quien es va primero
            "sello": "%s %s" % (tr("curso_para"), c["institucion"]) if c.get("institucion") else "",
            "org": c.get("org", "penta-uc"),
            "meta": [c.get("cargo"), c.get("anio")], "anio": c.get("anio"),
        })
    for a in sitio.get("apps", []):
        # Los proyectos propios (sin cliente) viven en proyectoja.cl; aca
        # solo queda el trabajo para otros. Sus fichas siguen existiendo.
        if a.get("oculto") or a.get("org", "propios") == "propios":
            continue
        items.append({
            "href": pre + "apps/%s/" % a["id"], "img": a.get("portada"), "titulo": a["titulo"],
            "etiquetas": [v for v in (a.get("tipo"), a.get("anio")) if v]
                         + [h for h in re.split(r" y | and ", a.get("herramienta") or "") if h],
            "meta": [mayus(a.get("estado")), a.get("dominio")], "anio": a.get("anio"),
            "fecha": a.get("fecha") or "",
            "sello": a.get("sello") or tr("proyecto_propio"),
            "org": a.get("org", "propios"),
        })
    # mismo año: primero lo que tiene fecha mas reciente (las apps la traen)
    items.sort(key=lambda x: (-ultimo_anio(x["anio"]), x.get("fecha", "") == "", _inv(x.get("fecha", ""))))
    return items


def tarjeta(it, i, pre=""):
    etiquetas = ""
    if it["etiquetas"]:
        etiquetas = ('<div class="card__tags">'
                     + "".join('<span class="tag">%s</span>' % esc(t) for t in it["etiquetas"])
                     + "</div>")
    # en escritorio cada dato va en su linea; en el celular, en una sola
    meta = '<span class="card__sep"></span>'.join(esc(m) for m in it["meta"] if m)
    estudio = ""
    if it.get("sello"):
        estudio = '<span class="card__estudio">%s</span>' % esc(it["sello"])
    rol = ""
    if it.get("desc"):
        rol = '<p class="card__desc">%s</p>' % esc(it["desc"])
    if it.get("participacion"):
        rol = '<p class="card__rol"><span>%s:</span> %s</p>' % (tr("mi_rol"), esc(it["participacion"]))
    return (
        '<a class="card rise" href="%s" data-org="%s" data-tags="%s">'
        '<div class="card__media">%s</div>'
        '<div class="card__info">'
        '<div class="card__bar"><span class="card__title">%s%s</span>'
        '<span class="card__meta">%s</span></div>'
        "%s%s</div></a>"
        % (esc(it["href"]), esc(it.get("org", "")), esc("|".join(it["etiquetas"])),
           media(it["img"], it["titulo"], i, pre), estudio, esc(it["titulo"]), meta, rol, etiquetas)
    )


VISIBLES = 7


def barra_filtros(items, sitio):
    """Dos niveles de filtro. Arriba, las organizaciones: cada tarjeta
    pertenece a una sola, asi que se leen como pestañas (Ideo Maker, PENTA
    UC, FAAD UDP...). Al elegir una, aparece bajo la fila su presentacion,
    sus enlaces y mi cargo ahi. Los temas (Educacion, FabLab, 2026...)
    quedan detras de "Mas filtros". Referente: la seccion Experiencia de
    LinkedIn (organizacion, cargo con fechas y luego los proyectos)."""
    cuenta = {}
    por_org = {}
    for it in items:
        for t in it["etiquetas"]:
            cuenta[t] = cuenta.get(t, 0) + 1
        if it.get("org"):
            por_org[it["org"]] = por_org.get(it["org"], 0) + 1
    tags = sorted(cuenta, key=lambda t: (-cuenta[t], t.lower()))
    # De los temas quedan a la vista los 7 mas usados (VISIBLES); el resto
    # se despliega con "Ver las otras".
    repetidas = [t for t in tags if cuenta[t] > 1][:VISIBLES]
    unicas = [t for t in tags if t not in repetidas]

    def chip(t, extra):
        return ('<button class="filtro%s" type="button" aria-pressed="false" data-tag="%s">%s'
                '<span class="filtro__n">%d</span></button>'
                % (" filtro--extra" if extra else "", esc(t), esc(t), cuenta[t]))

    orgs = [o for o in sitio.get("organizaciones", []) if por_org.get(o["id"])]
    chips_org = "".join(
        '<button class="filtro filtro--org" type="button" aria-pressed="false" data-org="%s">%s'
        '<span class="filtro__n">%d</span></button>' % (esc(o["id"]), esc(o["nombre"]), por_org[o["id"]])
        for o in orgs)

    def panel(o):
        enlaces = "".join('<a href="%s" target="_blank" rel="noopener">%s <span aria-hidden="true">&#8599;</span></a>'
                          % (esc(e["url"]), esc(e["texto"])) for e in o.get("enlaces", []))
        cargo = ""
        if o.get("cargo"):
            cargo = ('<p class="org__cargo"><span>%s</span>%s%s</p>'
                     % (tr("mi_cargo"), esc(o["cargo"]),
                        ' <span class="org__fechas">· %s</span>' % esc(o["fechas"]) if o.get("fechas") else ""))
        return ('<section class="org" id="org-%s" data-org="%s" aria-label="%s" hidden>'
                '<h3 class="org__nombre">%s</h3><p class="org__texto">%s</p>%s%s</section>'
                % (esc(o["id"]), esc(o["id"]), esc(o["nombre"]), esc(o["nombre"]), esc(o["texto"]),
                   '<p class="org__enlaces">%s</p>' % enlaces if enlaces else "", cargo))

    mas = ""
    if unicas:
        mas = ('<button class="filtro filtro--mas" type="button" id="filtros-mas" aria-expanded="false">'
               "%s %d</button>" % (tr("ver_otras"), len(unicas)))
    return (
        '<div class="filtros-caja rise" id="filtros">'
        '<div class="filtros">'
        '<button class="filtro is-on" type="button" aria-pressed="true" data-tag="" data-org="">%s'
        '<span class="filtro__n">%d</span></button>%s'
        '<button class="filtro filtro--temas" type="button" id="filtros-temas-btn" aria-expanded="false" '
        'aria-controls="filtros-temas">%s</button></div>'
        '<div class="filtros filtros--temas" id="filtros-temas" hidden>%s%s%s</div>'
        '</div>'
        '<p class="filtros__estado" id="filtros-estado" role="status"></p>'
        '%s'
        % (tr("todo"), len(items), chips_org, tr("mas_filtros"),
           "".join(chip(t, False) for t in repetidas), "".join(chip(t, True) for t in unicas), mas,
           "".join(panel(o) for o in orgs))
    )


def bloque_analitica(sitio):
    """GoatCounter: sin cookies, no bloquea el render (async), y no manda
    nada mientras SITE.analitica.codigo este vacio."""
    codigo = sitio.get("analitica", {}).get("codigo")
    if not codigo:
        return ""
    return (
        '<script data-goatcounter="https://%s.goatcounter.com/count" '
        'async src="//gc.zgo.at/count.js"></script>\n' % esc(codigo)
    )


# ---------------------------------------------------------------- envoltura

def documento(sitio, pre, titulo, descripcion, ruta, imagen, cuerpo, hashes, jsonld=None, tipo_og="website"):
    """El <head> completo y el <body> ya lleno. `ruta` es la url relativa
    limpia de esta pagina, sin barra inicial: "" para el inicio."""
    canonica = BASE.rstrip("/") + "/" + PREF + ruta
    alt_es = BASE.rstrip("/") + "/" + ruta
    alt_en = BASE.rstrip("/") + "/en/" + ruta
    og_img = absoluta(imagen) if imagen else absoluta("assets/img/marca/ja-oscuro.png")
    bloque_jsonld = ""
    if jsonld:
        bloque_jsonld = '<script type="application/ld+json">%s</script>\n' % jsonld
    return """<!doctype html>
<html lang="%(lang)s">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#FFF4DD">
<title>%(titulo)s</title>
<meta name="description" content="%(desc)s">
<link rel="canonical" href="%(canonica)s">
<link rel="alternate" hreflang="es" href="%(alt_es)s">
<link rel="alternate" hreflang="en" href="%(alt_en)s">
<link rel="alternate" hreflang="x-default" href="%(alt_es)s">
<meta property="og:site_name" content="%(nombre)s">
<meta property="og:title" content="%(titulo)s">
<meta property="og:description" content="%(desc)s">
<meta property="og:type" content="%(tipo_og)s">
<meta property="og:url" content="%(canonica)s">
<meta property="og:image" content="%(ogimg)s">
<meta property="og:locale" content="%(locale)s">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="%(pre)sassets/img/marca/favicon-32-claro.png" sizes="32x32" media="(prefers-color-scheme: dark)">
<link rel="icon" href="%(pre)sassets/img/marca/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="%(pre)sassets/img/marca/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@300..700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="%(pre)scss/style.css?v=%(hcss)s">
<link rel="stylesheet" href="%(pre)scss/identidad.css?v=%(hid)s">
%(jsonld)s<script>document.documentElement.classList.add("js");var t="light";try{t=localStorage.getItem("tema")||"light";}catch(e){}document.documentElement.dataset.theme=t;if(t=="light")document.querySelector('meta[name="theme-color"]').content="#ffffff";</script>
</head>
<body>
<div id="app">%(cuerpo)s</div>
<script src="%(pre)sjs/main.js?v=%(hjs)s"></script>
%(analitica)s</body>
</html>
""" % {
        "titulo": esc(titulo), "desc": esc(descripcion), "canonica": esc(canonica),
        "alt_es": esc(alt_es), "alt_en": esc(alt_en), "lang": LANG,
        "locale": "es_CL" if LANG == "es" else "en_US",
        "ogimg": esc(og_img), "pre": pre, "cuerpo": cuerpo, "jsonld": bloque_jsonld,
        "tipo_og": tipo_og, "nombre": esc("Vicente Cáceres Farías"),
        "hcss": hashes["css"], "hid": hashes["id"], "hjs": hashes["js"],
        "analitica": bloque_analitica(sitio),
    }


def escribir(ruta_rel, contenido):
    destino = os.path.join(RAIZ, ruta_rel)
    os.makedirs(os.path.dirname(destino), exist_ok=True)
    # Si el archivo ya dice lo mismo no se toca. Ademas de ahorrar
    # escrituras, evita un error de Windows: durante `git commit` git
    # puede tener el archivo mapeado en memoria y reescribirlo falla con
    # "Invalid argument" (Errno 22).
    if os.path.exists(destino):
        with io.open(destino, encoding="utf-8", newline="") as f:
            if f.read() == contenido:
                return ruta_rel
    with io.open(destino, "w", encoding="utf-8", newline="\n") as f:
        f.write(contenido)
    return ruta_rel


# ---------------------------------------------------------------- paginas

def ahora(sitio):
    """Bloque "Actualmente" bajo el titular: quien soy hoy, en tres lineas.
    Referente: rots.cl, que abre con los cargos vigentes."""
    filas = sitio.get("actualmente") or []
    if not filas:
        return ""
    return (
        '<section class="ahora"><div class="wrap"><div class="ahora__in rise">'
        '<p class="eyebrow">%s</p><dl class="ahora__lista">%s</dl></div></div></section>'
        % (tr("actualmente"), "".join(
            "<div><dt>%s</dt><dd>%s</dd></div>" % (esc(f["area"]), esc(f["texto"])) for f in filas))
    )


def pagina_inicio(sitio, hashes):
    pre = SUB
    items = catalogo(sitio, pre + PREF)
    tarjetas = "".join(tarjeta(it, i, pre) for i, it in enumerate(items))
    servicios = "".join(
        '<div class="service rise"><h3>%s</h3><p>%s</p></div>' % (esc(s["titulo"]), esc(s["texto"]))
        for s in sitio["servicios"]
    )
    cuerpo = (
        nav("home", pre, sitio)
        + '<header class="hero"><div class="wrap">'
        + ('<img class="hero__foto rise" src="%s%s" alt="%s" width="96" height="96">'
           % (pre, esc(sitio["historia"]["retrato"]), esc(sitio["nombre"])) if sitio["historia"].get("retrato") else "")
        + '<h1 class="rise">%s</h1>' % sitio["titular"]          # trae <em>, no se escapa
        + '<p class="hero__note rise">%s</p>' % esc(sitio["bajada"])
        # Dos salidas desde la portada: bajar directo a los proyectos, o escribir.
        + '<div class="hero__acciones rise">'
        + '<a class="btn" href="#catalogo">%s <span aria-hidden="true">&darr;</span></a>' % tr("ver_proyectos")
        + '<a class="btn btn--wa" href="%s" target="_blank" rel="noopener">%s%s</a>' % (esc(whatsapp(sitio)), ICONO_WA, esc(sitio["cta"]))
        + "</div></div></header>"
        + ahora(sitio)
        + '<section class="section" id="catalogo"><div class="wrap">'
        + encabezado_seccion(sitio["secciones"]["catalogo"])
        + barra_filtros(items, sitio)
        + '<div class="projects" id="projects">%s</div>' % tarjetas
        + franja_propios(sitio)
        + "</div></section>"
        + '<section class="section" id="servicios"><div class="wrap">'
        + encabezado_seccion(sitio["secciones"]["servicios"])
        + '<div class="services">%s</div>' % servicios
        + "</div></section>"
        + pie(pre, sitio)
    )
    jsonld = ('{"@context":"https://schema.org","@type":"Person",'
              '"name":"%s","jobTitle":"%s","email":"mailto:%s","url":"%s/",'
              '"image":"%s","knowsAbout":["Diseno industrial","Educacion STEAM",'
              '"Fabricacion digital","FabLab","Robotica educativa","Diseno de servicios"],'
              '"sameAs":[%s]}'
              % (sitio["nombre"], sitio["rol"], sitio["email"], BASE,
                 absoluta("assets/img/retrato.jpg"),
                 ",".join('"%s"' % r["url"] for r in sitio["redes"] if r["url"].startswith("http"))))
    return documento(
        sitio=sitio, pre=pre, titulo="%s — %s" % (sitio["nombre"], sitio["rol"]),
        descripcion=recortar(sitio["bajada"]), ruta="", imagen="assets/img/compartir.jpg",
        cuerpo=cuerpo, hashes=hashes, jsonld=jsonld, tipo_og="website")


def pagina_historia(sitio, hashes):
    h = sitio["historia"]
    pre = SUB
    retrato = ""
    if h.get("retrato"):
        retrato = ('<figure class="retrato rise">%s</figure>'
                   % imagen(h["retrato"], sitio["nombre"], pre, "300px"))
    filas = "".join(
        '<div class="row rise"><span class="yr">%s</span><span>%s</span><span class="org">%s</span></div>'
        % (esc(r[0]), esc(r[1]), esc(r[2])) for r in h["trayectoria"])
    chips = "".join('<span class="chip">%s</span>' % esc(c) for c in h["colaboraciones"])
    def filas_de(lista):
        return "".join(
            '<div class="row rise"><span class="yr">%s</span><span>%s</span><span class="org">%s</span></div>'
            % (esc(r[0]), esc(r[1]), esc(r[2])) for r in lista)
    herramientas = "".join(
        '<div class="herr rise"><h3>%s</h3><div class="chips">%s</div></div>'
        % (esc(grupo), "".join('<span class="chip">%s</span>' % esc(x) for x in xs))
        for grupo, xs in h.get("herramientas", []))
    idiomas = "".join('<span class="chip">%s</span>' % esc(x) for x in h.get("idiomas", []))
    cuerpo = (
        nav("historia", pre, sitio)
        + '<header class="case-head"><div class="wrap"><h1 class="rise">%s</h1></div></header>' % esc(h["titular"])
        + '<section class="section" style="padding-top:0"><div class="wrap">'
        + '<div class="bio"><div class="prose rise">'
        + "".join("<p>%s</p>" % esc(p) for p in h["parrafos"]) + "</div>" + retrato + "</div>"
        + '<h2 class="subhead">%s</h2><div class="rows">%s</div>' % (tr("trayectoria"), filas)
        + '<h2 class="subhead">%s</h2><div class="rows">%s</div>' % (tr("formacion"), filas_de(h.get("formacion", [])))
        + '<h2 class="subhead">%s</h2><div class="herramientas">%s</div>' % (tr("herramientas"), herramientas)
        + '<h2 class="subhead">%s</h2><div class="rows">%s</div>' % (tr("reconocimientos"), filas_de(h.get("reconocimientos", [])))
        + '<h2 class="subhead">%s</h2><div class="chips rise">%s</div>' % (tr("idiomas"), idiomas)
        + '<h2 class="subhead">%s</h2><div class="chips rise">%s</div>' % (tr("instituciones"), chips)
        + "</div></section>" + pie(pre, sitio)
    )
    return documento(
        sitio=sitio, pre=pre, titulo="%s — %s" % (tr("historia"), sitio["nombre"]),
        descripcion=recortar(h["parrafos"][0]), ruta="historia.html",
        imagen="assets/img/compartir.jpg", cuerpo=cuerpo, hashes=hashes, tipo_og="profile")


def foto_ampliable(src, pie, label, pre="", credito=None):
    """Una foto de ficha: se ve entera dentro de un marco parejo y se abre
    en grande al pincharla. Sin JavaScript el enlace abre el archivo.
    `credito` es para fotos de terceros: sale como "Foto: ..." bajo el pie."""
    cred = '<span class="credito">%s: %s</span>' % (tr("foto"), esc(credito)) if credito else ""
    pie_txt = "<figcaption>%s%s</figcaption>" % (esc(pie or ""), cred) if (pie or credito) else ""
    return ('<figure class="rise"><a class="ampliar" href="%s%s%s">%s</a>%s</figure>'
            % (pre, esc(src), version(src), imagen(src, pie or label, pre), pie_txt))


def sello_proyecto(p):
    """De quien es el proyecto, sobre el titulo: "Proyecto de Ideo Maker" si
    tiene estudio, o el sello propio del dato ("Proyecto universitario UDP")."""
    if p.get("sello"):
        return p["sello"]
    if p.get("estudio"):
        return "%s %s" % (tr("proyecto_de"), p["estudio"])
    return ""


def pagina_proyecto(p, sig, idx, sitio, hashes):
    pre = SUB + "../../"
    estudio = p.get("estudio")
    trozos = []
    fotos = []   # imagenes seguidas: se juntan en una grilla

    def soltar_fotos():
        if fotos:
            clase = "fotos fotos--una" if len(fotos) == 1 else "fotos"
            trozos.append('<div class="%s">%s</div>' % (clase, "".join(fotos)))
            del fotos[:]

    # Las secciones del relato van numeradas (01, 02...), como un caso de
    # estudio: se lee el recorrido del proyecto de principio a fin. Se
    # numeran los textos con titulo y "Mi rol"; los equipos, la prensa y
    # las fichas tecnicas son datos de consulta y quedan sin numero.
    n = 0
    for i, b in enumerate(p["bloques"]):
        t = ""
        if b.get("titulo"):
            if b["tipo"] == "texto" or b["titulo"] in ("Mi rol", "My role"):
                n += 1
                t = '<h2><span class="num">%02d</span>%s</h2>' % (n, esc(b["titulo"]))
            else:
                t = "<h2>%s</h2>" % esc(b["titulo"])
        if b["tipo"] == "imagen":
            fotos.append(foto_ampliable(b["valor"], b.get("pie"), p["titulo"], pre, b.get("credito")))
            continue
        soltar_fotos()
        if b["tipo"] == "youtube":
            trozos.append('<div class="prose">%s</div>%s'
                          % (t, pieza({"tipo": "youtube", "src": b["valor"], "pie": b.get("pie")}, b.get("titulo") or p["titulo"], i, pre)))
        elif b["tipo"] == "aprendizaje":
            trozos.append('<blockquote class="quote aprendizaje"><span class="eyebrow">%s</span>%s</blockquote>'
                          % (tr("aprendizaje"), esc(b["valor"])))
        elif b["tipo"] == "cita":
            trozos.append('<blockquote class="quote">%s</blockquote>' % esc(b["valor"]))
        elif b["tipo"] == "enlaces":
            trozos.append(
                '<div class="prose">%s</div><div class="enlaces">%s</div>'
                % (t, "".join(
                    '<a class="cv-doc" href="%s" target="_blank" rel="noopener">'
                    '<span class="cv-doc__txt"><b>%s</b><span>%s</span></span>'
                    '<span class="cv-doc__flecha" aria-hidden="true">↗</span></a>'
                    % (esc(e["url"] if e["url"].startswith(("http", "mailto:")) else pre + e["url"]),
                       esc(e["texto"]), esc(e["fuente"])) for e in b["valor"])))
        elif b["tipo"] == "lista":
            trozos.append('<div class="prose">%s<ul>%s</ul></div>'
                          % (t, "".join("<li>%s</li>" % esc(v) for v in b["valor"])))
        else:
            trozos.append('<div class="prose">%s<p>%s</p></div>' % (t, esc(b["valor"])))
    soltar_fotos()
    cuerpo = (
        nav("catalogo", pre, sitio)
        + '<header class="case-head"><div class="wrap">'
        + '<a class="back" href="%s%sindex.html#catalogo">&larr; %s</a>' % (pre, PREF, tr("volver"))
        + ('<p class="case-estudio rise">%s</p>' % esc(sello_proyecto(p)) if sello_proyecto(p) else "")
        + '<h1 class="rise">%s</h1>' % esc(p["titulo"])
        + '<p class="lead rise">%s</p>' % esc(p["resumen"])
        + '<div class="case-facts rise">'
        + ("<div><span>%s</span>%s</div>" % (tr("proyecto_de"), esc(estudio + (", " + p["cliente"] if p.get("cliente") else "")))
           if estudio else "<div><span>%s</span>%s</div>" % (tr("cliente"), esc(p["cliente"])))
        + "<div><span>%s</span>%s</div>" % (tr("anio"), esc(p["anio"]))
        + ("<div><span>%s</span>%s</div>" % (tr("mi_rol"), esc(p["participacion"])) if p.get("participacion") else "")
        + "<div><span>%s</span>%s</div>" % (tr("servicios"), " · ".join(esc(t) for t in p["tags"]))
        + "</div>"
        + ('<p class="case-autoria rise">%s</p>' % (tr("autoria") % esc(estudio)) if estudio else "")
        + "</div></header>"
        + '<section class="section" style="padding-top:0"><div class="wrap">'
        + '<figure style="margin-top:0">%s%s</figure>' % (
            portada(p.get("img"), p["titulo"], idx, pre),
            '<figcaption class="credito-portada">%s: %s</figcaption>' % (tr("foto"), esc(p["img_credito"])) if p.get("img_credito") else "")
        + "".join(trozos)
        + '<a class="next" href="%s%sproyectos/%s/">' % (pre, PREF, sig["id"])
        + '<span><span class="eyebrow" style="margin:0;display:block">%s</span>' % tr("sig_proyecto")
        + "<strong>%s</strong></span><span>&rarr;</span></a>" % esc(sig["titulo"])
        + "</div></section>" + pie(pre, sitio)
    )
    autor = '{"@type":"Person","name":"%s"}' % sitio["nombre"]
    if estudio:
        autor = ('{"@type":"Organization","name":"%s"},"contributor":{"@type":"Person","name":"%s"}'
                 % (estudio, sitio["nombre"]))
    jsonld = ('{"@context":"https://schema.org","@type":"CreativeWork",'
              '"name":"%s","description":"%s","creator":%s,'
              '"dateCreated":"%s","url":"%s/proyectos/%s/","keywords":"%s"}'
              % (p["titulo"], recortar(p["resumen"], 200), autor,
                 str(p["anio"])[:4], BASE, p["id"], ", ".join(p["tags"])))
    return documento(
        sitio=sitio, pre=pre, titulo="%s — %s" % (p["titulo"], sitio["nombre"]),
        descripcion=recortar(p["resumen"]), ruta="proyectos/%s/" % p["id"],
        imagen=p.get("img"), cuerpo=cuerpo, hashes=hashes, jsonld=jsonld, tipo_og="article")


def pagina_curso(c, sig, idx, sitio, hashes):
    pre = SUB + "../../"
    datos = [(tr("periodo"), c.get("periodo") or c.get("anio")), (tr("institucion"), c.get("institucion")),
             (tr("cargo"), c.get("cargo")), (tr("nivel"), c.get("nivel")),
             (tr("duracion"), c.get("duracion")), (tr("equipo"), c.get("equipo"))]
    facts = "".join("<div><span>%s</span>%s</div>" % (esc(k), esc(v)) for k, v in datos if v)
    destacados = "".join('<div class="nota rise"><h3>%s</h3><p>%s</p></div>' % (esc(d["titulo"]), esc(d["texto"]))
                         for d in c.get("destacados", []))
    temario = "".join(
        '<li class="rise"><span class="temario__n">%02d</span><span class="temario__t">%s%s</span></li>'
        % (n + 1, esc(t["titulo"]),
           '<span class="temario__d">%s</span>' % esc(t["detalle"]) if t.get("detalle") else "")
        for n, t in enumerate(c.get("temario", [])))
    galeria = "".join(pieza(g, c["nombre"], idx + n, pre) for n, g in enumerate(c.get("galeria", [])))
    cuerpo = (
        nav("catalogo", pre, sitio)
        + '<header class="case-head"><div class="wrap">'
        + '<a class="back" href="%s%sindex.html#catalogo">&larr; %s</a>' % (pre, PREF, tr("volver"))
        + ('<p class="case-estudio rise">%s %s</p>' % (tr("curso_para"), esc(c["institucion"])) if c.get("institucion") else "")
        + '<h1 class="rise">%s</h1>' % esc(c["nombre"])
        + ('<p class="subtitulo rise">%s</p>' % esc(c["subtitulo"]) if c.get("subtitulo") else "")
        + ('<p class="lead rise">%s</p>' % esc(c["resumen"]) if c.get("resumen") else "")
        + '<div class="case-facts rise">%s</div></div></header>' % facts
        + '<section class="section section--tight"><div class="wrap">'
        + '<figure class="rise" style="margin-top:0">%s</figure>' % portada(c.get("portada"), c["nombre"], idx, pre)
        + '<div class="prose rise">%s</div>' % "".join("<p>%s</p>" % esc(p) for p in c.get("descripcion", []))
        + ('<div class="notas">%s</div>' % destacados if destacados else "")
        + ('<h2 class="subhead">%s</h2><ol class="temario">%s</ol>' % (tr("temario"), temario) if temario else "")
        + ('<h2 class="subhead">%s</h2><div class="fotos">%s</div>' % (tr("registro"), galeria) if galeria else "")
        + '<a class="next" href="%s%scursos/%s/">' % (pre, PREF, sig["id"])
        + '<span><span class="eyebrow" style="margin:0;display:block">%s</span>' % tr("sig_curso")
        + "<strong>%s</strong></span><span>&rarr;</span></a>" % esc(sig["nombre"])
        + "</div></section>" + pie(pre, sitio)
    )
    jsonld = ('{"@context":"https://schema.org","@type":"Course",'
              '"name":"%s","description":"%s","url":"%s/cursos/%s/",'
              '"provider":{"@type":"Organization","name":"%s"},'
              '"author":{"@type":"Person","name":"%s"},"inLanguage":"%s"}'
              % (c["nombre"], recortar(c.get("resumen", ""), 200), BASE, c["id"],
                 c.get("institucion", ""), sitio["nombre"], LANG))
    return documento(
        sitio=sitio, pre=pre, titulo="%s — %s" % (c["nombre"], sitio["nombre"]),
        descripcion=recortar(c.get("resumen") or c.get("subtitulo") or c["nombre"]),
        ruta="cursos/%s/" % c["id"], imagen=c.get("portada"),
        cuerpo=cuerpo, hashes=hashes, jsonld=jsonld, tipo_og="article")


def pagina_app(a, sig, idx, sitio, hashes):
    pre = SUB + "../../"
    datos = [(tr("tipo"), a.get("tipo")), (tr("fecha"), a.get("fecha")), (tr("estado"), mayus(a.get("estado"))),
             (tr("dominio"), a.get("dominio")), (tr("construido"), a.get("herramienta"))]
    facts = "".join("<div><span>%s</span>%s</div>" % (esc(k), esc(v)) for k, v in datos if v)
    acciones = ""
    if a.get("link") or a.get("sitioWeb") or (a.get("repo") and a.get("repoPublico")):
        botones = ""
        # El sitio web, si existe, va primero: ahi esta toda la informacion.
        if a.get("sitioWeb"):
            botones += ('<a class="btn" href="%s" target="_blank" rel="noopener">'
                        '<span class="dot"></span>%s</a>' % (esc(a["sitioWeb"]), tr("sitio_web")))
        if a.get("link"):
            botones += ('<a class="btn%s" href="%s" target="_blank" rel="noopener">%s%s</a>'
                        % (" btn--linea" if a.get("sitioWeb") else "", esc(a["link"]),
                           "" if a.get("sitioWeb") else '<span class="dot"></span>', tr("abrir")))
        if a.get("repo") and a.get("repoPublico"):
            botones += ('<a class="btn btn--linea" href="%s" target="_blank" rel="noopener">'
                        "%s</a>" % (esc(a["repo"]), tr("codigo")))
        acciones = '<p class="acciones rise">%s</p>' % botones
    bitacora = "".join(
        '<li class="rise"><span class="temario__n">%s</span><span class="temario__t">%s%s</span></li>'
        % (esc(b["fecha"]), esc(b["titulo"]),
           '<span class="temario__d">%s</span>' % esc(b["texto"]) if b.get("texto") else "")
        for b in a.get("bitacora", []))
    galeria = "".join(pieza({"tipo": "imagen", "src": g.get("src"), "pie": g.get("pie"), "credito": g.get("credito")},
                            a["titulo"], idx + n, pre) for n, g in enumerate(a.get("galeria", [])))
    chips = "".join('<span class="chip">%s</span>' % esc(t) for t in a.get("etiquetas", []))
    cuerpo = (
        nav("catalogo", pre, sitio)
        + '<header class="case-head"><div class="wrap">'
        + '<a class="back" href="%s%sindex.html#catalogo">&larr; %s</a>' % (pre, PREF, tr("volver"))
        + '<p class="case-estudio rise">%s</p>' % esc(a.get("sello") or tr("proyecto_propio"))
        + '<h1 class="rise">%s</h1>' % esc(a["titulo"])
        + ('<p class="lead rise">%s</p>' % esc(a["resumen"]) if a.get("resumen") else "")
        + acciones
        + '<div class="case-facts rise">%s</div></div></header>' % facts
        + '<section class="section section--tight"><div class="wrap">'
        + '<figure class="rise" style="margin-top:0">%s</figure>' % portada(a.get("portada"), a["titulo"], idx, pre)
        + '<div class="prose rise">%s</div>' % "".join("<p>%s</p>" % esc(p) for p in a.get("descripcion", []))
        + ('<h2 class="subhead">%s</h2><ol class="temario">%s</ol>' % (tr("bitacora"), bitacora) if bitacora else "")
        + ('<h2 class="subhead">%s</h2><div class="fotos">%s</div>' % (tr("pantallas"), galeria) if galeria else "")
        + ('<h2 class="subhead">%s</h2><div class="chips rise">%s</div>' % (tr("etiquetas"), chips) if chips else "")
        + '<a class="next" href="%s%sapps/%s/">' % (pre, PREF, sig["id"])
        + '<span><span class="eyebrow" style="margin:0;display:block">%s</span>' % tr("sig_proyecto")
        + "<strong>%s</strong></span><span>&rarr;</span></a>" % esc(sig["titulo"])
        + "</div></section>" + pie(pre, sitio)
    )
    jsonld = ('{"@context":"https://schema.org","@type":"SoftwareApplication",'
              '"name":"%s","description":"%s","applicationCategory":"%s",'
              '"author":{"@type":"Person","name":"%s"},"url":"%s/apps/%s/","inLanguage":"%s"}'
              % (a["titulo"], recortar(a.get("resumen", ""), 200), a.get("tipo", ""),
                 sitio["nombre"], BASE, a["id"], LANG))
    return documento(
        sitio=sitio, pre=pre, titulo="%s — %s" % (a["titulo"], sitio["nombre"]),
        descripcion=recortar(a.get("resumen") or a["titulo"]), ruta="apps/%s/" % a["id"],
        imagen=a.get("portada"), cuerpo=cuerpo, hashes=hashes, jsonld=jsonld, tipo_og="article")


# ---------------------------------------------------------------- blog

def licencia_chip(sitio, lid):
    """Nombre de una licencia, para el sello de la tarjeta."""
    l = sitio.get("licencias", {}).get(lid)
    return l["nombre"] if l else ""


def items_blog(sitio):
    items = []
    for a in abiertos_visibles(sitio):
        items.append({
            "href": a["id"] + "/", "img": a.get("portada"), "titulo": a["titulo"],
            "etiquetas": a.get("etiquetas", []), "org": "",
            "meta": [a.get("etapa"), a.get("tipo")], "anio": a.get("anio"),
            "sello": " · ".join(x for x in (tr("ejemplo") if a.get("ejemplo") else "",
                                            licencia_chip(sitio, a.get("licencia"))) if x),
            "desc": a.get("resumen"),
        })
    items.sort(key=lambda x: -ultimo_anio(x["anio"]))
    return items


def barra_blog(items):
    """Los mismos filtros del catalogo, sin organizaciones: solo temas.
    Reusa los ids de la barra para que main.js los maneje igual."""
    cuenta = {}
    for it in items:
        for t in it["etiquetas"]:
            cuenta[t] = cuenta.get(t, 0) + 1
    tags = sorted(cuenta, key=lambda t: (-cuenta[t], t.lower()))
    chips = "".join(
        '<button class="filtro" type="button" aria-pressed="false" data-tag="%s">%s'
        '<span class="filtro__n">%d</span></button>' % (esc(t), esc(t), cuenta[t]) for t in tags)
    return (
        '<div class="filtros-caja rise" id="filtros"><div class="filtros">'
        '<button class="filtro is-on" type="button" aria-pressed="true" data-tag="" data-org="">%s'
        '<span class="filtro__n">%d</span></button>%s</div></div>'
        '<p class="filtros__estado" id="filtros-estado" role="status"></p>'
        % (tr("todo"), len(items), chips))


def bloque_licencias(sitio):
    b = sitio["secciones"]["blog"]
    tarjetas = ""
    for lid, l in sitio.get("licencias", {}).items():
        tarjetas += (
            '<article class="licencia rise" id="licencia-%s"><p class="licencia__para">%s</p>'
            '<h3><a href="%s" target="_blank" rel="noopener">%s <span aria-hidden="true">&#8599;</span></a></h3>'
            '<p>%s</p>'
            '<p class="licencia__lista"><strong>%s</strong></p><ul>%s</ul>'
            '<p class="licencia__lista"><strong>%s</strong></p><ul>%s</ul></article>'
            % (esc(lid), esc(l["para"]), esc(l["url"]), esc(l["nombre"]), esc(l["resumen"]),
               tr("permite"), "".join("<li>%s</li>" % esc(x) for x in l["permite"]),
               tr("pide"), "".join("<li>%s</li>" % esc(x) for x in l["pide"])))
    return (
        '<section class="section" id="licencia"><div class="wrap">'
        '<div class="section-head rise"><h2>%s</h2><p class="intro">%s</p></div>'
        '<div class="licencias">%s</div>'
        '<p class="licencia__ejemplo rise">%s</p></div></section>'
        % (esc(b["licenciaTitulo"]), esc(b["licenciaIntro"]), tarjetas, esc(b["licenciaEjemplo"])))


def pagina_blog(sitio, hashes):
    pre = SUB + "../"
    items = items_blog(sitio)
    tarjetas = "".join(tarjeta(it, i, pre) for i, it in enumerate(items))
    b = sitio["secciones"]["blog"]
    cuerpo = (
        nav("blog", pre, sitio)
        + '<section class="section" id="blog"><div class="wrap">'
        + encabezado_seccion(b)
        + ('<p class="aviso-construccion rise"><strong>%s</strong> %s</p>' % (tr("en_construccion"), esc(b["construccion"]))
           if b.get("construccion") else "")
        + (barra_blog(items) + '<div class="projects" id="projects">%s</div>' % tarjetas
           if items else '<p class="intro">%s</p>' % tr("proximamente"))
        + "</div></section>"
        + (bloque_licencias(sitio) if sitio.get("licencias") else "")
        + pie(pre, sitio)
    )
    return documento(
        sitio=sitio, pre=pre, titulo="%s | %s" % (b["titulo"].rstrip("."), sitio["nombre"]),
        descripcion=recortar(b["intro"]), ruta="blog/", imagen="assets/img/compartir.jpg",
        cuerpo=cuerpo, hashes=hashes, tipo_og="website")


def video_abierto(b, titulo, pre):
    """Un video del proyecto. Horizontal (YouTube) o vertical (Short, Reel,
    TikTok). Sin `src` se ve el marco vacio, para ver como queda."""
    vertical = b.get("formato") == "vertical"
    clase = "video video--vertical" if vertical else "video"
    if b.get("src"):
        marco = ('<div class="%s"><iframe src="https://www.youtube-nocookie.com/embed/%s" title="%s" '
                 'loading="lazy" allowfullscreen></iframe></div>' % (clase, esc(b["src"]), esc(titulo)))
    else:
        marco = '<div class="%s video--vacio"><span>%s</span></div>' % (clase, tr("video_vacio"))
    pie_txt = "<figcaption>%s</figcaption>" % esc(b["pie"]) if b.get("pie") else ""
    return '<figure class="rise">%s%s</figure>' % (marco, pie_txt)


def pagina_abierto(a, sig, idx, sitio, hashes):
    pre = SUB + "../../"
    lic = sitio.get("licencias", {})
    l = lic.get(a.get("licencia"))
    lc = lic.get(a.get("licenciaCodigo"))

    def enlace_lic(x):
        return '<a href="%s" target="_blank" rel="noopener">%s</a>' % (esc(x["url"]), esc(x["nombre"]))

    # Datos de consulta, bajo el titular (como los de un caso de estudio).
    datos = [(tr("tipo"), esc(a.get("tipo") or "")), (tr("nivel"), esc(a.get("nivel") or "")),
             (tr("tiempo"), esc(a.get("tiempo") or "")), (tr("herramienta"), esc(a.get("herramienta") or "")),
             (tr("licencia"), enlace_lic(l) if l else ""),
             (tr("licencia_codigo"), enlace_lic(lc) if lc else "")]
    facts = "".join("<div><span>%s</span>%s</div>" % (k, v) for k, v in datos if v)

    # Linea de crecimiento: etapa del proyecto y fechas, como en las
    # notas de Maggie Appleton (budding, planted, tended).
    crecimiento = ""
    if a.get("etapa"):
        fechas = " · ".join(x for x in (
            "%s %s" % (tr("plantado"), esc(a["fecha"])) if a.get("fecha") else "",
            "%s %s" % (tr("actualizado"), esc(a["actualizado"])) if a.get("actualizado") else "") if x)
        crecimiento = ('<p class="crecimiento rise"><span class="etapa etapa--%s">%s</span>%s%s</p>'
                       % (esc(a["etapa"].lower()), esc(a["etapa"]),
                          '<span>%s</span>' % fechas if fechas else "",
                          '<span>%s: %s</span>' % (tr("serie"), esc(a["serie"])) if a.get("serie") else ""))

    para = ('<p class="para-quien rise"><span>%s</span> %s</p>' % (tr("para_quien"), esc(a["paraQuien"]))
            if a.get("paraQuien") else "")

    # Donde ver el video (YouTube, Short, Reel, TikTok) y donde mas esta publicado.
    def botones(lista, campo):
        return "".join('<a class="btn btn--linea" href="%s" target="_blank" rel="noopener">%s</a>'
                       % (esc(x["url"]), esc(x[campo])) for x in lista)

    formatos = ""
    if a.get("formatos"):
        formatos = '<p class="acciones rise">%s</p>' % botones(a["formatos"], "nombre")

    # Cuerpo: bloques en el orden en que se cuentan. Una nota va al margen
    # junto al bloque anterior; el titulo de cada bloque entra al indice.
    trozos, indice = [], []
    n = 0
    for b in a.get("bloques", []):
        t = ""
        if b.get("titulo"):
            n += 1
            indice.append(("s%d" % n, b["titulo"]))
            t = '<h2 id="s%d">%s</h2>' % (n, esc(b["titulo"]))
        k = b["tipo"]
        if k == "nota":
            if trozos:
                trozos[-1][1].append('<aside class="nota-margen">%s</aside>' % esc(b["valor"]))
            continue
        if k == "texto":
            v = b["valor"] if isinstance(b["valor"], list) else [b["valor"]]
            html_b = '<div class="prose">%s%s</div>' % (t, "".join("<p>%s</p>" % esc(p) for p in v))
        elif k == "lista":
            html_b = '<div class="prose">%s<ul>%s</ul></div>' % (t, "".join("<li>%s</li>" % esc(x) for x in b["valor"]))
        elif k == "pasos":
            html_b = '<div class="prose">%s</div><ol class="temario">%s</ol>' % (t, "".join(
                '<li><span class="temario__n">%d</span><span class="temario__t">%s%s</span></li>'
                % (i + 1, esc(x["titulo"]), '<span class="temario__d">%s</span>' % esc(x["texto"]) if x.get("texto") else "")
                for i, x in enumerate(b["valor"])))
        elif k == "archivos":
            html_b = '<div class="prose">%s</div><p class="acciones">%s</p>' % (t, botones(b["valor"], "texto"))
        elif k == "cita":
            html_b = '<blockquote class="quote">%s</blockquote>' % esc(b["valor"])
        elif k == "video":
            html_b = (('<div class="prose">%s</div>' % t if t else "") + video_abierto(b, a["titulo"], pre))
        elif k == "imagen":
            pie_txt = "<figcaption>%s</figcaption>" % esc(b["pie"]) if b.get("pie") else ""
            cuerpo_img = (foto_ampliable(b["src"], b.get("pie"), a["titulo"], pre) if b.get("src")
                          else '<figure class="rise">%s%s</figure>' % (portada_lisa(a["titulo"], idx * 10 + len(trozos)), pie_txt))
            html_b = cuerpo_img
        else:
            continue
        trozos.append([html_b, []])
    cuerpo_html = "".join('<div class="fila rise"><div class="fila__col">%s</div>%s</div>'
                          % (h, "".join(notas)) for h, notas in trozos)

    posdata = ""
    if a.get("posdata"):
        posdata = ('<div class="posdata rise" id="posdata"><h2>%s</h2><p>%s</p></div>'
                   % (tr("posdata"), esc(a["posdata"])))
        indice.append(("posdata", tr("posdata")))
    publicado = ""
    if a.get("publicado"):
        publicado = ('<h2 class="subhead" id="publicado">%s</h2><p class="acciones rise">%s</p>'
                     % (tr("publicado"), botones(a["publicado"], "nombre")))
        indice.append(("publicado", tr("publicado")))
    por_id = {x["id"]: x for x in sitio.get("abiertos", [])}
    rel = [por_id[i] for i in a.get("relacionados", []) if i in por_id]
    relacionados = ""
    if rel:
        # Cada relacionado lleva su portada, como una tarjeta del blog.
        relacionados = ('<h2 class="subhead" id="relacionados">%s</h2><ul class="relacionados rise">%s</ul>' % (
            tr("relacionados"), "".join(
                '<li><a href="%s%sblog/%s/"><div class="card__media">%s</div>'
                '<strong>%s</strong><span>%s</span></a></li>'
                % (pre, PREF, x["id"], media(x.get("portada"), x["titulo"], 700 + idx * 10 + k, pre),
                   esc(x["titulo"]), esc(x.get("resumen", ""))) for k, x in enumerate(rel))))
        indice.append(("relacionados", tr("relacionados")))

    # Indice flotante a la derecha: lleva los titulos de cada parte y marca
    # la que se esta leyendo (main.js). En el celular pasa arriba del texto.
    toc = ""
    if indice:
        toc = ('<aside class="toc-flotante" aria-label="%s"><nav><p class="eyebrow">%s</p><ol>%s</ol></nav></aside>'
               % (tr("contenido"), tr("contenido"),
                  "".join('<li><a href="#%s">%s</a></li>' % (i, esc(t)) for i, t in indice)))
    chips = "".join('<span class="chip">%s</span>' % esc(t) for t in a.get("etiquetas", []))
    aviso_lic = ""
    if l:
        aviso_lic = ('<p class="case-autoria rise">%s <a href="%s%sblog/#licencia">%s</a></p>'
                     % (esc(tr("mencion_ficha")), pre, PREF, tr("ver_licencias")))
    aviso_ej = '<p class="aviso-construccion rise">%s</p>' % esc(tr("ficha_ejemplo")) if a.get("ejemplo") else ""
    siguiente = ""
    if sig and sig["id"] != a["id"]:
        siguiente = ('<a class="next" href="%s%sblog/%s/"><span><span class="eyebrow" style="margin:0;display:block">%s</span>'
                     '<strong>%s</strong></span><span>&rarr;</span></a>'
                     % (pre, PREF, sig["id"], tr("sig_abierto"), esc(sig["titulo"])))
    cuerpo = (
        nav("blog", pre, sitio)
        + '<header class="case-head"><div class="wrap">'
        + '<a class="back" href="%s%sblog/">&larr; %s</a>' % (pre, PREF, tr("volver_blog"))
        + '<p class="case-estudio rise">%s</p>' % tr("abierto")
        + '<h1 class="rise">%s</h1>' % esc(a["titulo"])
        + crecimiento
        + ('<p class="lead rise">%s</p>' % esc(a["resumen"]) if a.get("resumen") else "")
        + para + formatos
        + '<div class="case-facts rise">%s</div></div></header>' % facts
        + '<section class="section section--tight"><div class="wrap abierto"><div class="abierto__cols">'
        + '<div class="abierto__main">'
        + aviso_ej + aviso_lic + cuerpo_html + posdata + publicado + relacionados
        + ('<h2 class="subhead">%s</h2><div class="chips rise">%s</div>' % (tr("etiquetas"), chips) if chips else "")
        + siguiente
        + "</div>" + toc + "</div></div></section>" + pie(pre, sitio)
    )
    jsonld = ('{"@context":"https://schema.org","@type":"CreativeWork","name":"%s","description":"%s",'
              '"author":{"@type":"Person","name":"%s"},"url":"%s/blog/%s/","inLanguage":"%s"%s}'
              % (a["titulo"], recortar(a.get("resumen", ""), 200), sitio["nombre"], BASE, a["id"], LANG,
                 ',"license":"%s"' % l["url"] if l else ""))
    return documento(
        sitio=sitio, pre=pre, titulo="%s | %s" % (a["titulo"], sitio["nombre"]),
        descripcion=recortar(a.get("resumen") or a["titulo"]), ruta="blog/%s/" % a["id"],
        imagen=a.get("portada"), cuerpo=cuerpo, hashes=hashes, jsonld=jsonld, tipo_og="article")


# ---------------------------------------------------------------- redirecciones

def redireccion(destino_rel, titulo):
    """Las urls viejas con ?id= no se pueden pre-renderizar: un mismo
    archivo servia siete proyectos. Quedan como redireccion para no
    romper enlaces ya compartidos."""
    return """<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>%s</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="%s">
<script>
/* Las fichas ahora viven en su propia direccion. Se traduce el ?id= viejo. */
(function () {
  var id = new URLSearchParams(location.search).get("id");
  location.replace(id ? "%s" + encodeURIComponent(id) + "/" : "%s");
})();
</script>
</head>
<body>
<p style="font:14px system-ui;margin:3rem">
  Esta ficha se movió. <a href="%s">Ir al catálogo</a>.
</p>
</body>
</html>
""" % (titulo, BASE + "/", destino_rel, "index.html", "index.html")


# Proyectos propios que ya viven en proyectoja.cl: aqui solo queda un
# aviso que redirige (conservando ?query y #hash, que los demos usan para
# guardar la configuracion). Regla: cada proyecto vive en un solo sitio.
PROYECTOJA = "https://proyectoja.cl/"
MOVIDOS = {
    "carta-astral": "carta-astral/",
    "mirada-activa": "mirada-activa/",
    "plataforma-grasshopper": "plataforma-grasshopper/",
    "nesting-laser": "nesting-laser/",
    "sku": "sku/",
    "ansiosos": "ansiosos/",
    "app-escalada": "app-escalada/",
    "granada-tareas-del-hogar": "granada/",
    "maker-lab": "maker-lab/",
    "mercado-publico": "mercado-publico/",
    "estudiar-futuro": "estudiar-futuro/",
    "reporte-web-diseno": "reporte-diseno/",
    "proyecto-iot-01": "proyecto-iot-01/",
}
# Fichas viejas que no estan en data.js pero siguen publicadas.
MOVIDOS_EXTRA = {"gasto-publico-chile": "https://gasto.proyectoja.cl/"}
# Demos a mano (demos/<id>/): tambien redirigen.
DEMOS_MOVIDOS = ["mirada-activa", "plataforma-grasshopper", "nesting-laser"]


def redireccion_proyectoja(destino, titulo):
    """Pagina minima que lleva a proyectoja.cl sin perder ?query ni #hash."""
    return """<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>%(t)s · Proyecto Ja</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="%(d)s">
<noscript><meta http-equiv="refresh" content="0; url=%(d)s"></noscript>
<script>location.replace("%(d)s" + location.search + location.hash);</script>
</head>
<body>
<p style="font:16px system-ui;margin:3rem">
  %(t)s se mudó a Proyecto Ja. <a href="%(d)s">Ir a proyectoja.cl</a>.
</p>
</body>
</html>
""" % {"t": titulo, "d": destino}


def sitemap(rutas):
    filas = "".join(
        "  <url><loc>%s</loc><lastmod>%s</lastmod></url>\n" % (BASE.rstrip("/") + "/" + r, HOY)
        for r in rutas)
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n%s</urlset>\n' % filas)


def robots():
    return ("User-agent: *\n"
            "Allow: /\n\n"
            "# Los rastreadores de IA son bienvenidos: este sitio existe para\n"
            "# que se pueda citar lo que hay adentro.\n"
            "User-agent: GPTBot\nAllow: /\n\n"
            "User-agent: ClaudeBot\nAllow: /\n\n"
            "User-agent: PerplexityBot\nAllow: /\n\n"
            "Sitemap: %s/sitemap.xml\n" % BASE.rstrip("/"))


# ---------------------------------------------------------------- principal

def traducir(v, dic, faltan, clave=None):
    """Copia de los datos con cada texto reemplazado por su version en
    ingles. Lo que no esta en el diccionario queda igual y se anota."""
    if isinstance(v, dict):
        return {k: (x if k in NO_TRADUCIR else traducir(x, dic, faltan, k)) for k, x in v.items()}
    if isinstance(v, list):
        return [traducir(x, dic, faltan, clave) for x in v]
    if isinstance(v, str):
        t = v.strip()
        if t in dic:
            return dic[t]
        if (t and re.search(r"[a-záéíóúñ]", t) and t not in ESTRUCTURA
                and not re.match(r"^(https?:|assets/|[\w./-]+\.(jpe?g|png|webp|pdf|mp4)$)", t)):
            faltan.add(t)
    return v


NO_TRADUCIR = {"id", "img", "src", "url", "link", "sitioWeb", "whatsapp", "repo", "portada", "retrato", "email", "codigo", "fecha", "org", "licencia", "licenciaCodigo"}
ESTRUCTURA = {"imagen", "texto", "lista", "cita", "enlaces", "video", "youtube",
              "YouTube", "YouTube Shorts", "Instagram", "TikTok", "Instructables", "Tinkercad",
              "MakerWorld", "GitHub", "Printables", "nota", "pasos", "archivos", "horizontal", "vertical"}


def construir_idioma(sitio, hashes, escritos, rutas):
    ruta = lambda r: rutas.append(PREF + r)
    global RUTA
    RUTA = ""
    escritos.append(escribir(PREF + "index.html", pagina_inicio(sitio, hashes)))
    ruta("")
    RUTA = "historia.html"
    escritos.append(escribir(PREF + "historia.html", pagina_historia(sitio, hashes)))
    ruta("historia.html")

    ps = sitio["proyectos"]
    for i, p in enumerate(ps):
        sig = ps[(i + 1) % len(ps)]
        RUTA = "proyectos/%s/" % p["id"]
        escritos.append(escribir(PREF + RUTA + "index.html", pagina_proyecto(p, sig, i, sitio, hashes)))
        ruta(RUTA)

    cs = sitio["cursos"]
    for i, c in enumerate(cs):
        sig = cs[(i + 1) % len(cs)]
        RUTA = "cursos/%s/" % c["id"]
        escritos.append(escribir(PREF + RUTA + "index.html", pagina_curso(c, sig, i, sitio, hashes)))
        ruta(RUTA)

    apps = sitio["apps"]
    visibles = [a for a in apps if not a.get("oculto")]
    for i, a in enumerate(apps):
        if visibles:
            pos = next((k for k, x in enumerate(visibles) if x["id"] == a["id"]), -1)
            sig = visibles[(pos + 1) % len(visibles)] if pos >= 0 else visibles[0]
        else:
            sig = apps[(i + 1) % len(apps)]
        RUTA = "apps/%s/" % a["id"]
        if a["id"] in MOVIDOS:
            escritos.append(escribir(PREF + RUTA + "index.html",
                                     redireccion_proyectoja(PROYECTOJA + MOVIDOS[a["id"]], a["titulo"])))
            continue
        escritos.append(escribir(PREF + RUTA + "index.html", pagina_app(a, sig, i, sitio, hashes)))
        # las escondidas existen pero no entran al sitemap
        if not a.get("oculto"):
            ruta(RUTA)
    for mid, dest in MOVIDOS_EXTRA.items():
        escritos.append(escribir(PREF + "apps/%s/index.html" % mid, redireccion_proyectoja(dest, mid)))

    # blog: proyectos maker abiertos. Escondidos o no, las paginas existen;
    # solo las visibles entran al sitemap.
    abiertos = sitio.get("abiertos", [])
    vis = abiertos_visibles(sitio)
    RUTA = "blog/"
    escritos.append(escribir(PREF + RUTA + "index.html", pagina_blog(sitio, hashes)))
    if vis:
        ruta(RUTA)
    for i, a in enumerate(abiertos):
        pos = next((k for k, x in enumerate(vis) if x["id"] == a["id"]), -1)
        sig = vis[(pos + 1) % len(vis)] if pos >= 0 else (vis[0] if vis else a)
        RUTA = "blog/%s/" % a["id"]
        escritos.append(escribir(PREF + RUTA + "index.html", pagina_abierto(a, sig, i, sitio, hashes)))
        if not a.get("oculto"):
            ruta(RUTA)


def main():
    global LANG, SUB, PREF
    import json
    sitio = cargar(os.path.join(RAIZ, "js", "data.js"))
    hashes = {"css": hash_de("css/style.css"), "id": hash_de("css/identidad.css"), "js": hash_de("js/main.js")}
    escritos, rutas = [], []

    LANG, SUB, PREF = "es", "", ""
    construir_idioma(sitio, hashes, escritos, rutas)

    # Ingles: el mismo contenido pasado por i18n/en.json
    dic = json.load(io.open(os.path.join(RAIZ, "i18n", "en.json"), encoding="utf-8"))
    faltan = set()
    sitio_en = traducir(sitio, dic, faltan)
    LANG, SUB, PREF = "en", "../", "en/"
    construir_idioma(sitio_en, hashes, escritos, rutas)
    LANG, SUB, PREF = "es", "", ""

    # urls viejas
    escritos.append(escribir("proyecto.html", redireccion("proyectos/", "Proyecto")))
    escritos.append(escribir("curso.html", redireccion("cursos/", "Curso")))
    escritos.append(escribir("proyecto-ia.html", redireccion("apps/", "Proyecto")))

    for d in DEMOS_MOVIDOS:
        titulo = next(a["titulo"] for a in sitio["apps"] if a["id"] == d)
        escritos.append(escribir("demos/%s/index.html" % d,
                                 redireccion_proyectoja(PROYECTOJA + MOVIDOS[d], titulo)))

    escritos.append(escribir("sitemap.xml", sitemap(rutas)))
    escritos.append(escribir("robots.txt", robots()))

    print("  css v=%s | js v=%s" % (hashes["css"], hashes["js"]))
    print("  paginas escritas: %d | urls en el sitemap: %d" % (len(escritos), len(rutas)))
    aviso = os.path.join(RAIZ, "i18n", "sin-traducir.txt")
    if not faltan and os.path.exists(aviso):
        os.remove(aviso)
    if faltan:
        # Textos que siguen en espanol dentro del sitio en ingles. Se
        # agregan a i18n/en.json con su traduccion.
        io.open(os.path.join(RAIZ, "i18n", "sin-traducir.txt"), "w", encoding="utf-8", newline="\n").write(
            "\n".join(sorted(faltan)) + "\n")
        print("  AVISO: %d textos sin traducir al ingles (ver i18n/sin-traducir.txt)" % len(faltan))
    return escritos


if __name__ == "__main__":
    main()
