import React, { useState, useEffect, useRef } from "react";
import "./ChatBot.css";

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "¡Hola deportista! 🏋️‍♀️ ¿Quieres hablar sobre entrenamiento, nutrición o rendimiento?" }
  ]);
  const [input, setInput] = useState("");
  const [lastTopic, setLastTopic] = useState(null);  // Tema principal actual
  const [subState, setSubState] = useState(null);    // Estado dentro del tema
  const [options, setOptions] = useState([]);        // Botones dinámicos
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const toggleChat = () => setOpen(!open);

  const handleSend = (text) => {
    if (!text.trim()) return;
    const userMessage = { sender: "user", text };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setOptions([]); // Oculta botones después de elegir una opción

    setTimeout(() => {
      const botMessage = { sender: "bot", text: getBotResponse(text) };
      setMessages(prev => [...prev, botMessage]);
    }, 600);
  };

  const showOptions = (arr) => setOptions(arr);

  // 💬 Lógica del chatbot con contexto y flujo lógico
  const getBotResponse = (text) => {
    const lower = text.toLowerCase().trim();

    // ✅ Respuestas tipo "sí"
    if (/(^sí|si$|claro|dale|ok|de una|obvio)/.test(lower)) {
      if (lastTopic === "entrenamiento" && !subState) {
        setSubState("nivel");
        showOptions(["Principiante", "Intermedio", "Avanzado"]);
        return "Perfecto 💪 ¿Cuál es tu nivel?";
      }
      if (lastTopic === "alimentación" && !subState) {
        setSubState("objetivo");
        showOptions(["Subir masa", "Definir", "Mantener"]);
        return "Genial 🥗 ¿Cuál es tu objetivo?";
      }
      if (lastTopic === "rendimiento" && !subState) {
        setSubState("tips");
        showOptions(["Sí, quiero más consejos", "No, gracias"]);
        return "🚀 ¡Excelente! La constancia y el descanso son clave. ¿Quieres más consejos?";
      }
      return "👍 ¡Perfecto! Cuéntame más detalles.";
    }

    // ❌ Respuestas tipo "no"
    if (/(no|nah|nop|ninguno)/.test(lower)) {
      setSubState(null);
      setOptions([]);
      return "Está bien 😊 cuando quieras, puedo ayudarte con entrenamiento, alimentación o rendimiento.";
    }

    // 🏋️ ENTRENAMIENTO
    if (subState === "nivel") {
      if (/(principiante|intermedio|avanzado)/.test(lower)) {
        setSubState("deporte");
        showOptions(["Fútbol", "Gimnasio", "Ciclismo", "Natación"]);
        return `Perfecto 👏 nivel ${lower}. ¿Qué deporte practicas?`;
      }
    }

    if (subState === "deporte") {
      setSubState(null);
      setOptions([]);
      return `Excelente elección ⚡ Una rutina personalizada de ${lower} para tu nivel está en camino. ¡Sigue dando lo mejor de ti! 🏆`;
    }

    // 🍽️ ALIMENTACIÓN
    if (subState === "objetivo") {
      setSubState(null);
      setOptions([]);
      if (/(subir|masa)/.test(lower))
        return "💪 Para subir masa, aumenta calorías con proteínas, avena, banano y batidos con leche o crema de maní.";
      if (/(definir|marcar)/.test(lower))
        return "🔥 Para definir, reduce azúcares y grasas malas, prioriza proteínas y mantén déficit calórico moderado.";
      if (/(mantener|equilibr)/.test(lower))
        return "⚖️ Para mantenerte, equilibra tus comidas y mantén igual tu gasto y consumo calórico.";
    }

    // 🚀 RENDIMIENTO
    if (subState === "tips") {
      setSubState(null);
      setOptions([]);
      if (/sí|quiero|más/.test(lower))
        return "🏃‍♂️ Consejo extra: hidrátate bien, duerme 7-8 horas y entrena con técnica antes que con peso. 💥";
      return "Perfecto 😌 recuerda que descansar también es parte del progreso.";
    }

    // 👋 SALUDOS
    if (/(hola|buenas|hi|hey)/.test(lower)) {
      setLastTopic(null);
      setSubState(null);
      showOptions(["Entrenamiento", "Alimentación", "Rendimiento"]);
      return "¡Hola! 😄 ¿Quieres hablar sobre *entrenamiento*, *alimentación* o *rendimiento*?";
    }

    // 🔹 TEMAS PRINCIPALES
    if (/(entren|rutina|ejercicio|workout|gimnasio)/.test(lower)) {
      setLastTopic("entrenamiento");
      setSubState(null);
      showOptions(["Sí", "No"]);
      return "💪 Las rutinas de AtletaPro se adaptan a tu deporte y nivel. ¿Quieres que te recomiende una?";
    }

    if (/(aliment|comida|nutric|dieta|batido|proteína|creatina)/.test(lower)) {
      setLastTopic("alimentación");
      setSubState(null);
      showOptions(["Sí", "No"]);
      return "🥗 La alimentación es clave para el rendimiento. ¿Quieres una guía según tu objetivo?";
    }

    if (/(rendimiento|motiv|progreso|mejorar|avanzar)/.test(lower)) {
      setLastTopic("rendimiento");
      setSubState(null);
      showOptions(["Sí", "No"]);
      return "🚀 ¡Excelente mentalidad! ¿Quieres algunos consejos para mejorar tu rendimiento?";
    }

    if (/(producto|suplemento|ropa|accesorio|comprar)/.test(lower)) {
      setLastTopic("productos");
      setSubState(null);
      setOptions([]);
      return "🛍️ Tenemos productos deportivos seleccionados. Puedes explorar la sección de *Productos* para más detalles.";
    }

    if (/(contact|ayuda|soporte|hablar|llamar|correo)/.test(lower)) {
      setLastTopic("contacto");
      setSubState(null);
      setOptions([]);
      return "📩 Puedes escribirnos a soporte@atletapro.com o al WhatsApp +57 123 456 789. ¡Estamos para ayudarte!";
    }

    // 🌀 RESPUESTA POR DEFECTO
    showOptions(["Entrenamiento", "Alimentación", "Rendimiento"]);
    return "🤔 No estoy segura de haber entendido. ¿Podrías especificar si hablas de *entrenamiento*, *alimentación* o *rendimiento*?";
  };

  const quickReplies = ["Entrenamiento", "Alimentación", "Rendimiento"];

  return (
    <div className="chatbot-container">
      {!open && (
        <button className="chatbot-toggle" onClick={toggleChat}>
          Chat AtletaPro
        </button>
      )}

      {open && (
        <div className="chatbot-window">
          <div className="chatbot-header" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 12px", borderBottom: "1px solid #eee" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontWeight: "bold", fontSize: "1.2em", cursor: "pointer" }} onClick={toggleChat}>✖</span>
              <span>Asistente ChatletaPro</span>
            </span>
          </div>
          <div className="chatbot-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`message ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-quick-replies">
            {options.length > 0
              ? options.map((opt, idx) => (
                  <button key={idx} onClick={() => handleSend(opt)}>
                    {opt}
                  </button>
                ))
              : quickReplies.map((reply, idx) => (
                  <button key={idx} onClick={() => handleSend(reply)}>
                    {reply}
                  </button>
                ))}
          </div>

          <div className="chatbot-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu mensaje..."
              onKeyDown={(e) => e.key === "Enter" && handleSend(input)}
            />
            <button onClick={() => handleSend(input)}>Enviar</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBot;
