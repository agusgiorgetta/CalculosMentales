# Cálculo Mental

Aplicación móvil desarrollada con React Native y Expo para practicar cálculo mental bajo presión de tiempo.

## Funcionalidades

- 4 modos de juego: Clásico, Verdadero/Falso, Múltiple Choice y Contra Reloj
- 3 niveles de dificultad: Fácil, Medio y Difícil
- Cantidad de preguntas configurable por partida
- Sistema de puntaje basado en precisión y velocidad
- Historial de partidas y mejores puntajes por dificultad y modo
- Persistencia local con AsyncStorage

## Sistema de puntaje

| Situación | Puntos |
|---|---|
| Respuesta correcta rápida (< 75% del tiempo) | +100 |
| Respuesta correcta en tiempo | +70 |
| Respuesta incorrecta | -30 |
| Sin respuesta | -50 |

## Tecnologías

- React Native con Expo SDK 54
- React Navigation (Stack)
- AsyncStorage

## Requisitos

- Node.js 18 o superior
- npm 9 o superior
- Expo Go (SDK 54) instalado en el celular

## Cómo correr el proyecto

```bash
# Instalar dependencias
npm install

# Iniciar el servidor
npx expo start
```

Luego escanear el QR con Expo Go o presionar `w` para abrir en el navegador.

## Autor

Agustina Giorgetta

## Contexto académico

Trabajo desarrollado para la materia **Desarrollo de Aplicaciones I**.