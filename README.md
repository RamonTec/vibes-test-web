# Proyecto Frontend – Prueba Técnica

Este repositorio contiene la implementación de la **prueba técnica** realizada para el proceso de selección.  
El objetivo es demostrar conocimientos en **HTML, RECT, NEXTJS, JavaScript** y buenas prácticas de desarrollo frontend.

---

## 📋 Descripción del Proyecto
El proyecto consiste en desarrollar una aplicación frontend que cumpla con los siguientes requisitos:

- [ ] Diseño responsivo y adaptativo.  
- [ ] Implementación de componentes reutilizables.  
- [ ] Manejo de estado y lógica de interacción.  
- [ ] Buenas prácticas de organización del código.  
- [ ] Documentación clara y concisa.  

---

## 🛠️ Tecnologías Utilizadas
- **Lenguaje:** JavaScript (ES6+)
- **Framework/Librería:** React, NextJS
- **Estilos:** CSS Modules / MUI / Styled Components
- **Control de versiones:** Git & GitHub  

---

## 📄 Decisiones Técnicas y Aclaraciones

Se utilizó REACT QUERY debido a la forma sencilla en que podemos manejar consultas y caching, ademas que nos permite evitar crear tantos
useState para manejar flags de loading, errores y states para salvar la informacion en componentes locales, aparte que, nos permite intergar estrategias
de caching en caso de que sea necesario evitar hacer consultas innecesarias a la API o hacer que la informacion este siempre actualizada
me parecio una herramienta muy util.

Se implementaron el uso de PAGE y que dentro del page se llame al componente view que haga referencia al dominio de la API, por ejemplo al dominio de Productos
para buscar a separar responsabilidades y mantener el codigo limpio, aparte se busco a implementar el uso de custom hooks para reutilizar logica, tambien una carpeta
services para manejar consultas a la API y no directamente en los hooks y una carpeta utils para manejar funciones comunes.

En esta parte si senti dudas en cuanto a la organizacion, como estamoms hablando de un solo flujo / dominio de productos puede que no sea necesario crear tantas carpertas para
separar responsabilidades y hacer el codigo mas limpio, pero me decidi agregarlas para demostrar criterio en cuanto temas como buenas practicas de desarrollo frontend para
sistemas que estaran en ambientes productivos.

Considero que si me falto agregar otras cosas pero por temas de tiempo, igual forma, si esta la posibilidad de que las pueda agregar y a medida de que se agreguen esos
cambios ir haciendo PR para evaluar flujos con GIT.

---

## 📄 Licencia

Este proyecto fue desarrollado únicamente como parte de una prueba técnica.
No está destinado a producción ni uso comercial.

---


## 🚀 Instalación y Ejecución
Clonar el repositorio y ejecutar el proyecto en local:

```bash
# Clonar el repositorio
git clone https://github.com/usuario/proyecto-frontend.git

# Entrar al directorio
cd web

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Compilar para producción
npm run build
