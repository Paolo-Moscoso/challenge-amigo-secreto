
<div align="center">

# 🎁 Amigo Secreto — Web App

Aplicación web para organizar sorteos de _amigo secreto_: añade participantes a una lista y realiza el sorteo de manera aleatoria.

<p>
<img src="https://img.shields.io/badge/STATUS-FINISHED-success">
<img src="https://img.shields.io/badge/HTML-5-E34F26?logo=html5&logoColor=white">
<img src="https://img.shields.io/badge/CSS-3-1572B6?logo=css3&logoColor=white">
<img src="https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black">
</p>

</div>


## 📌 Descripción

**Amigo Secreto** permite ingresar nombres en una lista y realizar un sorteo aleatorio que muestra un único resultado por ronda. El enfoque del proyecto es practicar **lógica de programación**, **manipulación del DOM**, **validaciones** y **control de eventos** usando **HTML, CSS y JavaScript puro (vanilla)**.

---

## ✨ Características

- ➕ **Agregar participantes:** campo de texto + botón _Adicionar_.
- 📝 **Lista dinámica:** renderiza los nombres agregados en `<ul>`.
- 🎲 **Sorteo aleatorio:** selección de un participante al azar por ronda.
- 🧯 **Validaciones:** evita sorteos sin participantes, entradas vacías y duplicados.
- ♿ **Accesibilidad básica:** `aria-live` para resultados y roles de lista.
- 🎨 **UI limpia:** tipografías de Google Fonts y paleta consistente.

---

## 🎮 Cómo usar

1. Escribe un nombre en el campo **"Escribe un nombre"** y pulsa **Adicionar** o presiona Enter.
2. Repite el proceso para todos los participantes.
3. Presiona **Sortear amigo** para obtener el resultado.
4. El resultado se mostrará en la sección **resultado**.

> Tip: puedes limpiar el campo y seguir agregando más nombres antes de volver a sortear.

---

## 🖼️ Capturas de pantalla

<details>
<summary>Agregar amigo</summary>

![Agregar amigo](assets/amigo-secreto-add.png)
</details>

<details>
<summary>Validación de nombre vacío</summary>

![Validación de nombre vacío](assets/amigo-secreto-validation.png)
</details>

<details>
<summary>Validación de nombre repetido</summary>

![Validación de nombre repetido](assets/amigo-secreto-name-validation.png)
</details>

<details>
<summary>Sorteo de amigo secreto</summary>

![Sorteo amigo secreto](assets/amigo-secreto-sort.png)
</details>

---

## 🛠️ Stack y estructura de archivos

**Tecnologías:** HTML5 · CSS3 · JavaScript (Vanilla)

```
amigo_secreto/
│
├── assets/
│   ├── amigo-secreto.png
│   ├── play_circle_outline.png
│   ├── amigo-secreto-add.png
│   ├── amigo-secreto-sort.png
│   ├── amigo-secreto-validation.png
│   └── amigo-secreto-name-validation.png
├── index.html        # Estructura principal y accesibilidad
├── style.css         # Estilos: variables CSS, layout y componentes
├── app.js            # Lógica: agregar, listar y sortear amigos
└── README.md
```

---

## 🚀 Instalación y ejecución local

1. Clona el repositorio:

    ```bash
    git clone https://github.com/laocorp/challenge-amigo-secreto.git
    ```

2. Navega al directorio del proyecto:

    ```bash
    cd challenge-amigo-secreto
    ```

3. Abre el archivo HTML en tu navegador:
    ```bash
    open index.html
    # o simplemente haz doble clic en el archivo
    ```

---

## 🧩 Retos superados (learning outcomes)

- ✅ Manipulación de arrays y del DOM sin librerías.
- ✅ Validación de entradas y manejo de estados simples.
- ✅ Diseño UI con variables CSS y componentes reutilizables.
- ✅ Estructuración de funciones y limpieza del flujo de interacción.

---

## 👤 Autor

**Vicente Paolo Moscoso Lizarazu**

---

Desarrollado como parte de un desafío de programación.
