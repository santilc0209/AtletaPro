// Dashboard.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ChatBot from "./ChatBot";
import "./Dashboard.css";

const deportesPorCategoria = {
  "Deportes de Equipo": [
    { nombre: "Fútbol", descripcion: "Trabajo en equipo y resistencia.", imagen: "https://img.icons8.com/emoji/96/soccer-ball-emoji.png" },
    { nombre: "Básquetbol", descripcion: "Juego rápido y dinámico.", imagen: "https://img.icons8.com/color/96/basketball.png" },
    { nombre: "Voleibol", descripcion: "Coordinación y saltos explosivos.", imagen: "https://img.icons8.com/color/96/volleyball.png" },
    { nombre: "Rugby", descripcion: "Contacto, táctica y fuerza.", imagen: "https://img.icons8.com/color/96/american-football.png" },
    { nombre: "Béisbol", descripcion: "Precisión y trabajo en equipo.", imagen: "https://img.icons8.com/color/96/baseball.png" },

    // 🔄 Actualizado
    { nombre: "Hockey", descripcion: "Velocidad y estrategia sobre el campo.", imagen: "https://img.icons8.com/color/96/ice-hockey.png" },
  ],

  "Deportes Individuales": [
    { nombre: "Tenis", descripcion: "Precisión, reflejos y estrategia.", imagen: "https://img.icons8.com/color/96/tennis.png" },
    { nombre: "Golf", descripcion: "Precisión y concentración.", imagen: "https://img.icons8.com/color/96/golf.png" },
    { nombre: "Boxeo", descripcion: "Velocidad, resistencia y técnica de combate.", imagen: "https://img.icons8.com/color/96/boxing.png" },

    // 🔄 Actualizado
    { nombre: "Artes Marciales", descripcion: "Disciplina, fuerza y control.", imagen: "https://img.icons8.com/color/96/taekwondo.png" },

    { nombre: "Atletismo", descripcion: "Velocidad, salto y lanzamientos variados.", imagen: "https://img.icons8.com/color/96/running.png" },
    { nombre: "Gimnasia", descripcion: "Flexibilidad, fuerza y control corporal.", imagen: "https://img.icons8.com/color/96/gymnastics.png" },
  ],

  "Acuáticos": [
    { nombre: "Natación", descripcion: "Fuerza y técnica en el agua.", imagen: "https://img.icons8.com/color/96/swimming.png" },
    { nombre: "Surf", descripcion: "Equilibrio y dominio de las olas.", imagen: "https://img.icons8.com/color/96/surfing.png" },
    { nombre: "Remo", descripcion: "Sincronía, potencia y resistencia.", imagen: "https://img.icons8.com/color/96/rowing.png" },
  ],

  "Fuerza y Fitness": [
    { nombre: "Crossfit", descripcion: "Entrenamiento funcional de alta intensidad.", imagen: "https://img.icons8.com/color/96/dumbbell.png" },
    { nombre: "Levantamiento de Pesas", descripcion: "Fuerza y técnica.", imagen: "https://img.icons8.com/color/96/weightlifting.png" },
    { nombre: "Yoga", descripcion: "Equilibrio, flexibilidad y bienestar mental.", imagen: "https://img.icons8.com/color/96/yoga.png" },
    { nombre: "Pilates", descripcion: "Control corporal y fortaleza del core.", imagen: "https://img.icons8.com/color/96/pilates.png" },
  ],

  "Aventura y Outdoor": [
    { nombre: "Ciclismo", descripcion: "Resistencia y velocidad.", imagen: "https://img.icons8.com/color/96/cycling-road.png" },

    // 🔄 Actualizado
    { nombre: "Escalada", descripcion: "Fuerza, técnica y resolución de problemas.", imagen: "https://img.icons8.com/color/96/climbing-wall.png" },

    // 🔄 Actualizado
    { nombre: "Senderismo", descripcion: "Explora la naturaleza y mantente activo.", imagen: "https://img.icons8.com/color/96/trekking.png" },

    { nombre: "Skateboard", descripcion: "Equilibrio y creatividad.", imagen: "https://img.icons8.com/color/96/skateboard.png" },
  ],
};

function DeporteCard({ deporte, onClick }) {
  return (
    <div className="deporte-card" onClick={onClick} tabIndex={0}>
      <img src={deporte.imagen} alt={deporte.nombre} className="deporte-img" />
      <h3>{deporte.nombre}</h3>
      <p>{deporte.descripcion}</p>
    </div>
  );
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [busqueda, setBusqueda] = useState("");

  const irAPerfilUsuario = (deporte) => {
    navigate("/perfil-usuario", { state: { deporte } });
  };

  // Filtro por búsqueda
  const filtrarDeportes = (categoria) =>
    categoria.filter((d) =>
      d.nombre.toLowerCase().includes(busqueda.toLowerCase())
    );

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">🏋️‍♂️ Explora tu Deporte</h1>
      <p className="dashboard-subtitle">
        Selecciona un deporte y registra tu perfil.
      </p>

      <input
        type="text"
        className="busqueda-input"
        placeholder="Buscar deporte..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {/* Mostrar cada categoría */}
      {Object.entries(deportesPorCategoria).map(([categoria, deportes]) => {
        const deportesFiltrados = filtrarDeportes(deportes);
        if (deportesFiltrados.length === 0) return null;
        return (
          <div key={categoria} className="categoria-seccion">
            <h2 className="categoria-titulo">{categoria}</h2>
            <div className="deportes-grid">
              {deportesFiltrados.map((deporte, index) => (
                <DeporteCard
                  key={index}
                  deporte={deporte}
                  onClick={() => irAPerfilUsuario(deporte)}
                />
              ))}
            </div>
          </div>
        );
      })}

      <ChatBot />
    </div>
  );
};

export default Dashboard;
