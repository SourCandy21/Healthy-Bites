import { useState, useRef, useEffect } from "react";
import "./NutriPage.css";

interface Message {
  user: boolean;
  text: string;
}

interface TopicHistory {
  name: string;
  priority: number;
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

  const [topicHistory, setTopicHistory] = useState<TopicHistory[]>([]);

  const quickQuestions = [
    "O que posso comer se tenho intolerância à lactose?",
    "Qual a diferença entre alergia e intolerância?",
    "Sugestões de café da manhã saudável",
    "Lista de alimentos sem glúten",
    "Qual lanche saudável posso levar para escola?",
    "Como reduzir o açúcar na alimentação?",
    "Alimentos ricos em proteínas vegetais",
    "Dicas para manter a hidratação",
    "Como incluir mais fibras na dieta?",
    "Quais alimentos ajudam na digestão?",
  ];

  const responses: { keywords: string[]; answers: string[] }[] = [
    {
      keywords: ["lactose", "leite", "iogurte", "queijo"],
      answers: [
        "Você pode optar por leites vegetais, iogurtes sem lactose e queijos veganos.",
        "Evite produtos lácteos tradicionais se tiver intolerância à lactose.",
      ],
    },
    {
      keywords: ["alergia", "intolerância", "imunológico"],
      answers: [
        "Alergia é uma reação do sistema imunológico a certos alimentos, já a intolerância é dificuldade de digerir.",
        "Cada caso deve ser avaliado para evitar complicações.",
      ],
    },
    {
      keywords: ["café da manhã", "desjejum"],
      answers: [
        "Sugestões saudáveis: aveia com frutas, iogurte sem lactose com granola ou pão integral com ovo e vegetais.",
        "Uma boa opção também é smoothie de frutas com proteína vegetal.",
      ],
    },
    {
      keywords: ["glúten", "sem glúten"],
      answers: [
        "Alimentos sem glúten incluem arroz, milho, quinoa, legumes e frutas.",
        "Procure produtos rotulados como 'sem glúten' para evitar contaminação.",
      ],
    },
    {
      keywords: ["lanche", "escola", "snack"],
      answers: [
        "Para lanche escolar saudável: frutas, barrinhas de cereal ou sanduíches integrais.",
        "Oleaginosas e pastas de grão-de-bico também são ótimas opções.",
      ],
    },
    {
      keywords: ["açúcar", "reduzir açúcar", "doce"],
      answers: [
        "Reduza o consumo de refrigerantes, doces industrializados e sucos artificiais.",
        "Prefira frutas e alimentos naturalmente doces para satisfazer o paladar.",
      ],
    },
    {
      keywords: ["proteína vegetal", "proteínas", "veganas"],
      answers: [
        "Boas fontes incluem feijão, lentilha, grão-de-bico, tofu e quinoa.",
        "Combinar diferentes fontes vegetais garante aminoácidos essenciais.",
      ],
    },
    {
      keywords: ["hidratação", "água", "beber"],
      answers: [
        "Beba pelo menos 2 litros de água por dia, ajustando conforme a atividade física.",
        "Chás sem açúcar e água de coco também ajudam na hidratação.",
      ],
    },
    {
      keywords: ["fibra", "fibras", "intestino", "digestão"],
      answers: [
        "Inclua aveia, frutas, legumes, verduras e sementes na sua alimentação.",
        "As fibras ajudam na saciedade e na regulação do intestino.",
      ],
    },
    {
      keywords: ["digestão", "intestino", "alimentos digestivos"],
      answers: [
        "Iogurte com probióticos, mamão, abacaxi e gengibre auxiliam na digestão.",
        "Evite refeições muito pesadas ou gordurosas para facilitar o processo digestivo.",
      ],
    },
  ];

  function sendMessage() {
    if (!input.trim()) return;

    const newMessage: Message = { user: true, text: input };
    setMessages((prev) => [...prev, newMessage]);

    setTimeout(() => {
      const lowerInput = input.toLowerCase();

      // Detecta tópicos relevantes
      let matchedTopics: string[] = [];
      for (const r of responses) {
        if (r.keywords.some((kw) => lowerInput.includes(kw))) {
          matchedTopics.push(r.keywords[0]);
        }
      }

      // Atualiza histórico com prioridade
      if (matchedTopics.length > 0) {
        setTopicHistory((prev) => {
          const updated = [...prev];
          matchedTopics.forEach((topic) => {
            const index = updated.findIndex((t) => t.name === topic);
            if (index >= 0) {
              updated[index].priority += 1;
            } else {
              updated.push({ name: topic, priority: 1 });
            }
          });
          return updated.slice(-10);
        });
      }

      // Seleciona respostas relevantes
      let matchedResponses: string[] = [];
      for (const r of responses) {
        if (r.keywords.some((kw) => lowerInput.includes(kw))) {
          matchedResponses.push(...r.answers);
        }
      }

      let botResponse =
        matchedResponses.length > 0
          ? matchedResponses[Math.floor(Math.random() * matchedResponses.length)]
          : "Desculpe, ainda estou aprendendo sobre isso. Mas posso te orientar sobre alimentação saudável!";

      // Respostas compostas priorizando tópicos
      if (topicHistory.length > 0) {
        const sortedTopics = [...topicHistory]
          .sort((a, b) => b.priority - a.priority)
          .map((t) => t.name);

        botResponse +=
          " 😉 Considerando suas perguntas recentes, aqui estão orientações sobre: " +
          sortedTopics
            .map((t) => t.charAt(0).toUpperCase() + t.slice(1))
            .join(", ") +
          ".";
      }

      setMessages((prev) => [...prev, { user: false, text: botResponse }]);
    }, 700);

    setInput("");
  }

  function sendQuickMessage(text: string) {
    setInput(text);
    sendMessage();
  }

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTo({ top: chatRef.current.scrollHeight, behavior: "smooth" });
    }
  }, [messages]);

  const benefits = [
    { title: "Orientação rápida", desc: "Respostas instantâneas sobre intolerâncias, substituições e alimentação saudável.", icon: "⚡" },
    { title: "Informação segura", desc: "Conteúdos validados por fontes confiáveis da área da saúde.", icon: "🔒" },
    { title: "Substituições inteligentes", desc: "Sugestões reais de alimentos para quem possui alergias e intolerâncias.", icon: "🔄" },
    { title: "Dicas práticas", desc: "Recomendações simples e eficazes para o seu dia a dia.", icon: "🌿" },
  ];

  return (
    <div className="nutri-container">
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

      <section className="nutri-benefits">
        <h2>Benefícios para você</h2>
        <div className="benefits-grid">
          {benefits.map((b, i) => (
            <div
              key={i}
              className={`benefit-card ${expandedBenefit === i ? "expanded" : ""}`}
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
