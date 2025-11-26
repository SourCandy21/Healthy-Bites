import { useState, useRef, useEffect } from "react";
import "./NutriPage.css";

interface Message {
  user: boolean;
  text: string;
}

export default function NutriPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      user: false,
      text: "Olá! Sou sua assistente nutricional. Como posso te ajudar hoje?",
    },
  ]);

  const [input, setInput] = useState("");
  const [expandedBenefit, setExpandedBenefit] = useState<number | null>(null);
  const chatRef = useRef<HTMLDivElement | null>(null);

  const quickQuestions = [
    "O que posso comer se tenho intolerância à lactose?",
    "Qual a diferença entre alergia e intolerância?",
    "Sugestões de café da manhã saudável",
    "Lista de alimentos sem glúten",
    "Qual lanche saudável posso levar para escola?",
  ];

  function sendMessage() {
    if (!input.trim()) return;

    const newMessage: Message = { user: true, text: input };
    setMessages((prev) => [...prev, newMessage]);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          user: false,
          text:
            "Obrigado pela pergunta! Já estou analisando sua dúvida para trazer uma orientação saudável e confiável.",
        },
      ]);
    }, 700);

    setInput("");
  }

  function sendQuickMessage(text: string) {
    const newMessage: Message = { user: true, text };
    setMessages((prev) => [...prev, newMessage]);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          user: false,
          text:
            "Ótima pergunta! Aqui vai uma explicação detalhada com base em informações seguras da área da saúde.",
        },
      ]);
    }, 700);
  }

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [messages]);

  const benefits = [
    {
      title: "Orientação rápida",
      desc: "Respostas instantâneas sobre intolerâncias, substituições e alimentação saudável.",
      icon: "⚡",
    },
    {
      title: "Informação segura",
      desc: "Conteúdos validados por fontes confiáveis da área da saúde.",
      icon: "🔒",
    },
    {
      title: "Substituições inteligentes",
      desc: "Sugestões reais de alimentos para quem possui alergias e intolerâncias.",
      icon: "🔄",
    },
    {
      title: "Dicas práticas",
      desc: "Recomendações simples e eficazes para o seu dia a dia.",
      icon: "🌿",
    },
  ];

  return (
    <div className="nutri-container">
      {/* Banner */}
      <div className="nutri-banner">
        <img
          src="https://images.unsplash.com/photo-1524594081293-190a2fe0baae?auto=format&fit=crop&w=1400&q=60"
          alt="Nutrição saudável"
        />
        <div className="banner-text">
          <h1>Assistente Nutricional</h1>
          <p>Orientações rápidas, seguras e personalizadas.</p>
        </div>
      </div>

      {/* Como funciona */}
      <section className="nutri-info">
        <h2>Como funciona?</h2>
        <p>
          Nossa assistente usa informações nutricionais confiáveis para te ajudar
          a entender intolerâncias, alergias, substituições e escolhas mais equilibradas.
        </p>

        <ul>
          <li>Entenda intolerâncias e alergias</li>
          <li>Receba substituições seguras</li>
          <li>Monte refeições equilibradas</li>
          <li>Aprenda hábitos práticos para o dia a dia</li>
        </ul>
      </section>

      {/* Benefícios */}
      <section className="nutri-benefits">
        <h2>Benefícios para você</h2>

        <div className="benefits-grid">
          {benefits.map((b, i) => (
            <div
              key={i}
              className={`benefit-card ${
                expandedBenefit === i ? "expanded" : ""
              }`}
              onClick={() =>
                setExpandedBenefit(expandedBenefit === i ? null : i)
              }
            >
              <div className="benefit-icon">{b.icon}</div>
              <h3>{b.title}</h3>
              <p>{b.desc}</p>

              {expandedBenefit === i && (
                <div className="expand-info">
                  <p>
                    Aqui você encontra exemplos práticos, orientações extras e
                    formas simples de aplicar esse benefício no seu dia a dia.
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Perguntas rápidas */}
      <section className="nutri-quick-questions">
        <h2>Perguntas rápidas</h2>

        <div className="questions-list">
          {quickQuestions.map((q, i) => (
            <button key={i} onClick={() => sendQuickMessage(q)}>
              {q}
            </button>
          ))}
        </div>
      </section>

      {/* Chat */}
      <section className="nutri-chat">
        <h2>Chat Nutricional</h2>

        <div className="chat-box" ref={chatRef}>
          {messages.map((msg, i) => (
            <div key={i} className={msg.user ? "msg user-msg" : "msg bot-msg"}>
              {msg.text}
            </div>
          ))}
        </div>

        <div className="chat-input">
          <input
            type="text"
            placeholder="Digite sua pergunta..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={sendMessage}>Enviar</button>
        </div>
      </section>
    </div>
  );
}
