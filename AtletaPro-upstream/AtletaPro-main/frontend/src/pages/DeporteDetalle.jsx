import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./DeporteDetalle.css";

const DeporteDetalle = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { deporte, perfil } = location.state || {};

  if (!deporte || !perfil) {
    return (
      <div className="deporte-detalle-container">
        <h2>Información incompleta</h2>
        <button onClick={() => navigate("/dashboard")}>Volver al Dashboard</button>
      </div>
    );
  }
    // Datos dinámicos de ejemplo
 const generarRutina = () => {
  const { edad, peso, objetivo } = perfil;

  const rutinas = {
    // 🏆 DEPORTES DE EQUIPO
    "Fútbol": {
      ejercicios: [
        { dia: "Lunes", actividad: "Calentamiento 15 min + Técnica de pases 45 min" },
        { dia: "Miércoles", actividad: "Resistencia en cancha 60 min + Estiramientos" },
        { dia: "Viernes", actividad: "Juego táctico 1h + Fuerza piernas 30 min" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Avena + Fruta + Huevo" },
        { comida: "Almuerzo", plan: "Pollo a la plancha + Arroz integral + Verduras" },
        { comida: "Cena", plan: "Sopa de verduras + Pescado al horno" },
      ],
      consejos: ["Hidratación constante", "Dormir 7-8 horas", "Estiramientos diarios"],
    },

    "Básquetbol": {
      ejercicios: [
        { dia: "Lunes", actividad: "Dribbling y tiros 45 min + Fuerza brazos 20 min" },
        { dia: "Miércoles", actividad: "Juego en equipo 60 min + Resistencia" },
        { dia: "Viernes", actividad: "Agilidad y coordinación 40 min + Tiros libres 20 min" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Pan integral + Huevos + Fruta" },
        { comida: "Almuerzo", plan: "Arroz integral + Pollo + Verduras" },
        { comida: "Cena", plan: "Ensalada + Proteína ligera" },
      ],
      consejos: ["Calentamiento antes del juego", "Buena hidratación", "Practicar tiros libres"],
    },

    "Voleibol": {
      ejercicios: [
        { dia: "Martes", actividad: "Recepción y saques 45 min + Saltos explosivos 15 min" },
        { dia: "Jueves", actividad: "Juego en equipo 1h + Abdominales 15 min" },
        { dia: "Sábado", actividad: "Partido completo + Estiramiento" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Yogur + Fruta + Avena" },
        { comida: "Almuerzo", plan: "Pasta + Pollo + Ensalada" },
        { comida: "Cena", plan: "Sopa ligera + Verduras al vapor" },
      ],
      consejos: ["Mejorar salto vertical", "Practicar coordinación", "Descansar bien"],
    },

    "Rugby": {
      ejercicios: [
        { dia: "Lunes", actividad: "Entrenamiento de contacto 1h" },
        { dia: "Miércoles", actividad: "Fuerza total cuerpo 45 min" },
        { dia: "Viernes", actividad: "Estrategias y resistencia 1h" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Huevos + Pan integral + Fruta" },
        { comida: "Almuerzo", plan: "Carne roja + Arroz + Verduras" },
        { comida: "Cena", plan: "Ensalada + Pollo o pescado" },
      ],
      consejos: ["Calentamiento antes del contacto", "Hidratación constante", "Masajes post-juego"],
    },

    "Béisbol": {
      ejercicios: [
        { dia: "Martes", actividad: "Bateo 45 min + Lanzamientos 30 min" },
        { dia: "Jueves", actividad: "Defensa y reacción 1h" },
        { dia: "Sábado", actividad: "Partido de práctica" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Avena + Banano + Café" },
        { comida: "Almuerzo", plan: "Pechuga + Pasta + Verduras" },
        { comida: "Cena", plan: "Pescado + Ensalada" },
      ],
      consejos: ["Fortalecer hombros y muñeca", "Buena postura al batear", "Descansar el brazo"],
    },

    "Hockey": {
      ejercicios: [
        { dia: "Lunes", actividad: "Técnica con stick 1h" },
        { dia: "Miércoles", actividad: "Resistencia y control de puck 45 min" },
        { dia: "Viernes", actividad: "Simulación de partido + Fuerza piernas" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Batido proteico + Fruta" },
        { comida: "Almuerzo", plan: "Carne magra + Arroz + Verduras" },
        { comida: "Cena", plan: "Sopa + Yogur o batido" },
      ],
      consejos: ["Practicar control de stick", "Mejorar equilibrio", "Protecciones adecuadas"],
    },

    // 🧍 DEPORTES INDIVIDUALES
    "Tenis": {
      ejercicios: [
        { dia: "Lunes", actividad: "Técnica de saque y volea 1h" },
        { dia: "Miércoles", actividad: "Juego en movimiento + Cardio" },
        { dia: "Viernes", actividad: "Partido completo 1h" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Avena + Huevo + Fruta" },
        { comida: "Almuerzo", plan: "Pollo + Pasta + Ensalada" },
        { comida: "Cena", plan: "Verduras + Pescado" },
      ],
      consejos: ["Mejorar reflejos", "Controlar la respiración", "Practicar coordinación ojo-mano"],
    },

    "Golf": {
      ejercicios: [
        { dia: "Martes", actividad: "Práctica de swings 1h" },
        { dia: "Jueves", actividad: "Campo de práctica + Precisión" },
        { dia: "Sábado", actividad: "Ronda completa + Caminata ligera" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Tostadas + Yogur + Fruta" },
        { comida: "Almuerzo", plan: "Pollo + Arroz + Verduras" },
        { comida: "Cena", plan: "Ensalada + Proteína ligera" },
      ],
      consejos: ["Mantener calma y concentración", "Postura correcta", "Hidratación"],
    },

    "Boxeo": {
      ejercicios: [
        { dia: "Lunes", actividad: "Sombra 30 min + Golpes en saco 30 min" },
        { dia: "Miércoles", actividad: "Sparring + Saltar la cuerda 45 min" },
        { dia: "Viernes", actividad: "Fuerza + Core 30 min" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Batido + Pan integral + Huevo" },
        { comida: "Almuerzo", plan: "Pollo + Arroz + Ensalada" },
        { comida: "Cena", plan: "Pescado + Verduras" },
      ],
      consejos: ["Mantener guardia alta", "Respirar bien", "Evitar sobreentrenamiento"],
    },

    "Artes Marciales": {
      ejercicios: [
        { dia: "Lunes", actividad: "Técnica básica 45 min + Estiramientos 15 min" },
        { dia: "Miércoles", actividad: "Sparring 1h + Core 20 min" },
        { dia: "Viernes", actividad: "Resistencia y meditación" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Avena + Fruta + Café" },
        { comida: "Almuerzo", plan: "Arroz + Pollo + Verduras" },
        { comida: "Cena", plan: "Tortilla + Ensalada + Yogur" },
      ],
      consejos: ["Concentración", "Respiración controlada", "Técnica sobre fuerza"],
    },

    "Atletismo": {
      ejercicios: [
        { dia: "Martes", actividad: "Sprints + Calentamiento 15 min" },
        { dia: "Jueves", actividad: "Resistencia 45 min + Estiramientos" },
        { dia: "Sábado", actividad: "Saltos o lanzamientos" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Pan + Huevos + Fruta" },
        { comida: "Almuerzo", plan: "Pasta + Pollo + Ensalada" },
        { comida: "Cena", plan: "Sopa + Pescado" },
      ],
      consejos: ["Evita el sobreesfuerzo", "Calzado adecuado", "Buena hidratación"],
    },

    "Gimnasia": {
      ejercicios: [
        { dia: "Lunes", actividad: "Flexibilidad 30 min + Equilibrio 30 min" },
        { dia: "Miércoles", actividad: "Fuerza corporal 1h" },
        { dia: "Viernes", actividad: "Core + Estiramientos" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Yogur + Frutas + Avena" },
        { comida: "Almuerzo", plan: "Pollo + Arroz + Verduras" },
        { comida: "Cena", plan: "Ensalada + Batido" },
      ],
      consejos: ["Postura correcta", "Estiramientos diarios", "Respirar con control"],
    },

    // 🌊 ACUÁTICOS
    "Natación": {
      ejercicios: [
        { dia: "Martes", actividad: "Crol 30 min + técnica respiración" },
        { dia: "Jueves", actividad: "Braza + espalda 45 min" },
        { dia: "Sábado", actividad: "Natación continua 1h" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Batido proteico + Fruta" },
        { comida: "Almuerzo", plan: "Pasta + Pollo + Verduras" },
        { comida: "Cena", plan: "Ensalada + Pescado" },
      ],
      consejos: ["Respiración lateral", "Core activo", "Estirar hombros"],
    },

    "Surf": {
      ejercicios: [
        { dia: "Lunes", actividad: "Equilibrio + Paddling 1h" },
        { dia: "Miércoles", actividad: "Resistencia + Brazos 45 min" },
        { dia: "Viernes", actividad: "Práctica en olas 1h" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Avena + Fruta" },
        { comida: "Almuerzo", plan: "Pescado + Arroz" },
        { comida: "Cena", plan: "Ensalada + Proteína ligera" },
      ],
      consejos: ["Mejorar equilibrio", "Estudiar olas", "Cuidar articulaciones"],
    },

    "Remo": {
      ejercicios: [
        { dia: "Martes", actividad: "Remo ergómetro 45 min" },
        { dia: "Jueves", actividad: "Técnica + Core 30 min" },
        { dia: "Sábado", actividad: "Remo en agua 1h" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Avena + Huevo" },
        { comida: "Almuerzo", plan: "Pollo + Pasta" },
        { comida: "Cena", plan: "Ensalada + Batido" },
      ],
      consejos: ["Sincronía en movimientos", "Fortalecer espalda", "Buena postura"],
    },

    // 💪 FUERZA Y FITNESS
    "Crossfit": {
      ejercicios: [
        { dia: "Lunes", actividad: "WOD de fuerza 1h" },
        { dia: "Miércoles", actividad: "Cardio HIIT 45 min" },
        { dia: "Viernes", actividad: "WOD mixto + Movilidad" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Huevos + Pan integral + Fruta" },
        { comida: "Almuerzo", plan: "Pechuga + Arroz + Verduras" },
        { comida: "Cena", plan: "Batido + Ensalada" },
      ],
      consejos: ["Buena técnica antes de intensidad", "Descansar bien", "Hidratación constante"],
    },

    "Levantamiento de Pesas": {
      ejercicios: [
        { dia: "Lunes", actividad: "Sentadillas + Press banca" },
        { dia: "Miércoles", actividad: "Peso muerto + Press militar" },
        { dia: "Viernes", actividad: "Accesorios + Core" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Avena + Huevos + Café" },
        { comida: "Almuerzo", plan: "Arroz + Carne + Verduras" },
        { comida: "Cena", plan: "Batido + Yogur" },
      ],
      consejos: ["Progresión de carga", "Buena técnica", "Descanso entre series"],
    },

    "Yoga": {
      ejercicios: [
        { dia: "Lunes", actividad: "Vinyasa flow 45 min" },
        { dia: "Miércoles", actividad: "Ashtanga + Meditación" },
        { dia: "Viernes", actividad: "Estiramientos suaves + Respiración" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Fruta + Té verde" },
        { comida: "Almuerzo", plan: "Ensalada + Legumbres" },
        { comida: "Cena", plan: "Sopa + Yogur" },
      ],
      consejos: ["Respiración consciente", "Evita tensiones", "Constancia diaria"],
    },

    "Pilates": {
      ejercicios: [
        { dia: "Martes", actividad: "Fortalecimiento del core 1h" },
        { dia: "Jueves", actividad: "Control postural 45 min" },
        { dia: "Sábado", actividad: "Sesión de respiración y flexibilidad" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Batido de avena + Fruta" },
        { comida: "Almuerzo", plan: "Pescado + Arroz integral + Verduras" },
        { comida: "Cena", plan: "Ensalada + Yogur" },
      ],
      consejos: ["Postura correcta", "Movimientos controlados", "Respirar profundamente"],
    },

    // 🏕️ AVENTURA Y OUTDOOR
    "Ciclismo": {
      ejercicios: [
        { dia: "Lunes", actividad: "Rodada ligera 1h" },
        { dia: "Miércoles", actividad: "Subidas + Resistencia" },
        { dia: "Sábado", actividad: "Ruta larga 2h" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Avena + Banano + Café" },
        { comida: "Almuerzo", plan: "Arroz + Pollo + Verduras" },
        { comida: "Cena", plan: "Sopa + Yogur" },
      ],
      consejos: ["Mantén el ritmo", "Usa hidratación constante", "Revisa presión de llantas"],
    },

    "Escalada": {
      ejercicios: [
        { dia: "Martes", actividad: "Técnica de agarres + Core 45 min" },
        { dia: "Jueves", actividad: "Boulder + Resistencia" },
        { dia: "Domingo", actividad: "Escalada libre 1h" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Yogur + Fruta + Avena" },
        { comida: "Almuerzo", plan: "Pasta + Pollo" },
        { comida: "Cena", plan: "Ensalada + Pescado" },
      ],
      consejos: ["Usa tiza para agarre", "Fuerza de dedos", "Evita lesiones de muñeca"],
    },

    "Senderismo": {
      ejercicios: [
        { dia: "Sábado", actividad: "Caminata 2h + Estiramientos" },
        { dia: "Domingo", actividad: "Ascenso 1h + Cardio suave" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Pan integral + Fruta + Café" },
        { comida: "Almuerzo", plan: "Comida ligera + Agua" },
        { comida: "Cena", plan: "Sopa + Verduras" },
      ],
      consejos: ["Lleva hidratación", "Usa calzado cómodo", "Protección solar"],
    },

    "Skateboard": {
      ejercicios: [
        { dia: "Martes", actividad: "Equilibrio + giros básicos" },
        { dia: "Jueves", actividad: "Saltos + Trucos simples" },
        { dia: "Sábado", actividad: "Sesión libre en parque" },
      ],
      alimentacion: [
        { comida: "Desayuno", plan: "Avena + Fruta" },
        { comida: "Almuerzo", plan: "Arroz + Pollo" },
        { comida: "Cena", plan: "Pasta + Verduras" },
      ],
      consejos: ["Usa protecciones", "Practica equilibrio", "Evita sobrecarga de rodillas"],
    },
  };

    // Si el deporte no está definido, usamos uno genérico
    return rutinas[deporte.nombre] || {
      ejercicios: [{ dia: "Todos los días", actividad: "Rutina general adaptada al objetivo" }],
      alimentacion: [{ comida: "Todos", plan: "Plan balanceado adaptado" }],
      consejos: ["Mantener disciplina", "Dormir bien", "Hidratación"]
    };
  };

  const rutina = generarRutina();

  return (
    <div className="deporte-detalle-container">
      <h1>{deporte.nombre}</h1>
      <img src={deporte.imagen} alt={deporte.nombre} />
      <p>{deporte.descripcion}</p>

      <h2>Rutina de Ejercicios</h2>
      <table>
        <thead>
          <tr>
            <th>Día</th>
            <th>Actividad</th>
          </tr>
        </thead>
        <tbody>
          {rutina.ejercicios.map((e, idx) => (
            <tr key={idx}>
              <td>{e.dia}</td>
              <td>{e.actividad}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Plan de Alimentación</h2>
      <table>
        <thead>
          <tr>
            <th>Comida</th>
            <th>Plan</th>
          </tr>
        </thead>
        <tbody>
          {rutina.alimentacion.map((a, idx) => (
            <tr key={idx}>
              <td>{a.comida}</td>
              <td>{a.plan}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Consejos</h2>
      <ul>
        {rutina.consejos.map((c, idx) => (
          <li key={idx}>{c}</li>
        ))}
      </ul>

      <button onClick={() => navigate("/dashboard")}>← Volver al Dashboard</button>
    </div>
  );
};

export default DeporteDetalle;
