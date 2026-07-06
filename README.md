```markdown
# 🧬 PokeClicker Save Editor

Un editor visual para archivos de guardado de [PokeClicker](https://www.pokeclicker.com/).  
Carga tu partida, modifica sus parámetros de forma intuitiva y descarga el save editado listo para importar.

## ✨ Características

- **Carga rápida** – arrastra tu archivo `.txt` o pega el código Base64.
- **Edición por secciones** – Entrenador, objetos, crianza, estadísticas, opciones del juego y más.
- **Editor de Pokémon** – con sprites oficiales, edición de ataque, shiny, shadow y género.
- **Granja de bayas** – inventario, parcelas con fases de crecimiento, mutaciones completas.
- **Descarga segura** – mantiene la estructura JSON; el juego reconoce el archivo editado.
- **100% cliente** – tus datos nunca salen de tu navegador.

## 🚀 Usar en línea

[**Abrir editor en GitHub Pages**](https://Jagudelo-dev.github.io/pokeclicker-save-editor/)

## 💻 Instalación local

```bash
git clone https://github.com/Jagudelo-dev/pokeclicker-save-editor.git
cd pokeclicker-save-editor
yarn install
yarn dev
```

Luego abre `http://localhost:5173` en tu navegador.

## 🛠️ Tecnologías

- React 19 + TypeScript
- Vite
- Tailwind CSS 4
- Zustand
- PokeAPI (sprites de bayas)
- Lucide Icons

## 📂 Estructura del proyecto

```
src/
├── components/
│   ├── layout/        # Sidebar, MainLayout
│   ├── sections/      # Entrenador, Objetos, Pokémon, Bayas, etc.
│   └── ui/            # FileUploader, Footer, componentes reutilizables
├── store/             # Zustand (saveStore)
├── types/             # Interfaces TypeScript del save
├── utils/             # Codificación/decodificación, exportación
└── App.tsx
```

## 🤝 Cómo contribuir

¿Encontraste un bug o quieres añadir algo?  
Haz un fork, crea una rama con tu feature y abre un Pull Request.  
También puedes abrir un Issue para discutir ideas.

## 📝 Licencia

MIT – Siéntete libre de usar, modificar y compartir.

---

Hecho con ❤️ por [Jagudelo-dev]


---

### 4. Iniciar repositorio local y subir a GitHub

Ahora ejecuta estos comandos en orden. Asegúrate de que estás en la raíz del proyecto.

```bash
# Inicializar git
git init

# Añadir todos los archivos (el .gitignore ya debería excluir node_modules y dist)
git add .

# Crear el primer commit
git commit -m "Primera versión del PokeClicker Save Editor"