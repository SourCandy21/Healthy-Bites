import { useEffect, useState, useRef } from "react";
import "./Home.css";

interface HomeProps {
  onNavigate?: (page: string) => void;
}

interface Message {
  user: boolean;
  text: string;
}

interface Benefit {
  title: string;
  desc: string;
  details: string;
}

const HomeEnhanced = ({ onNavigate }: HomeProps) => {
  // ================= STATES =================
  const [messages, setMessages] = useState<Message[]>([
    { user: false, text: "Olá! Eu sou seu nutricionista virtual. Como posso te ajudar hoje?" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [activeBenefit, setActiveBenefit] = useState<Benefit | null>(null);

  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLDivElement | null>(null);

  // ================= EFFECTS =================
  // Scroll automático das mensagens do chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  // Scroll inicial para o hero
  useEffect(() => {
    heroRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  // Animação de elementos ao scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("animate-in");
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".animate-on-scroll").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // ================= FUNÇÕES =================
  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage: Message = { user: true, text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const lower = userMessage.text.toLowerCase();
      let reply = "Perfeito! Me conte mais sobre suas preferências.";

      if (lower.includes("sem lactose")) reply = "Ótimo! Você prefere smoothies ou saladas?";
      if (lower.includes("receita")) reply = "Claro! Prefere algo rápido ou elaborado?";
      if (lower.includes("salada")) reply = "Eu recomendo uma salada colorida com quinoa e vegetais frescos.";
      if (lower.includes("smoothie")) reply = "Que tal um smoothie de banana com leite de amêndoas e chia?";

      setMessages((prev) => [...prev, { user: false, text: reply }]);
      setTyping(false);
    }, 1200);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") sendMessage();
  };

  const featuredRecipes = [
    {
      title: "Salada Colorida",
      desc: "Salada fresca e nutritiva para seu dia.",
      img: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Smoothie Energético",
      desc: "Frutas e superalimentos combinados.",
      img: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Wrap Integral",
      desc: "Receita rápida e saudável para o almoço.",
      img: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  const benefits: Benefit[] = [
    {
      title: "Energia e disposição",
      desc: "Receitas balanceadas que aumentam sua vitalidade diária.",
      details:
        "Ao consumir alimentos ricos em vitaminas e minerais, seu corpo tem mais energia para atividades físicas e cognitivas.",
    },
    {
      title: "Fortalece o corpo",
      desc: "Alimentos ricos em nutrientes que fortalecem o sistema imunológico.",
      details:
        "Vitaminas, minerais e antioxidantes presentes em frutas, verduras e legumes ajudam a manter o corpo resistente a doenças.",
    },
    {
      title: "Sabor incrível",
      desc: "Comidas saudáveis podem ser deliciosas e criativas.",
      details:
        "Inovar nas receitas com temperos naturais, ervas e combinações de cores torna a alimentação saudável prazerosa e atrativa.",
    },
  ];

  // ================= RENDER =================
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section ref={heroRef} className="hero-organic animate-on-scroll">
        <div className="hero-organic-content">
          <h1>Healthy Bites</h1>
          <p>
            Inspire-se com receitas nutritivas, saborosas e livres de glúten e lactose. Alimentação saudável
            nunca foi tão deliciosa!
          </p>
          <button className="hero-organic-btn pulse-btn" onClick={() => onNavigate?.("receitas")}>
            Ver Receitas
          </button>
        </div>
        <div className="hero-organic-image">
          <div className="blob"></div>
          <img
            className="hero-main-img"
            src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80"
            alt="Comidas naturais"
          />
        </div>
      </section>

      {/* ================= RECEITAS EM DESTAQUE ================= */}
      <section className="featured-recipes animate-on-scroll">
        <h2 className="section-title">Receitas em Destaque</h2>
        <div className="cards-grid">
          {featuredRecipes.map((recipe, idx) => (
            <div
              key={idx}
              className="card-home animate-on-scroll clickable-card"
              onClick={() => onNavigate?.("receitas")}
            >
              <img src={recipe.img} alt={recipe.title} />
              <h3>{recipe.title}</h3>
              <p>{recipe.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CHAT NUTRICIONISTA ================= */}
      <section className="chat-nutri animate-on-scroll">
        <h2 className="section-title">Converse com um Nutricionista</h2>
        <div className="chat-container pulse-chat">
          <div className="chat-box">
            {messages.map((msg, idx) => (
              <div key={idx} className={`message ${msg.user ? "user" : "nutri"}`}>
                {msg.text}
              </div>
            ))}
            {typing && <div className="message nutri typing">Digitando...</div>}
            <div ref={chatEndRef}></div>
          </div>
          <input
            type="text"
            className="chat-input"
            placeholder="Digite sua mensagem..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <button onClick={sendMessage} className="hero-organic-btn" style={{ marginTop: "10px" }}>
            Enviar
          </button>
        </div>
      </section>

      {/* ================= BENEFÍCIOS ================= */}
      <section className="home-benefits animate-on-scroll">
        <h2 className="section-title">Por que comer saudável?</h2>
        <div className="benefits-grid">
          {benefits.map((benefit, idx) => (
            <div
              key={idx}
              className="benefit-card animate-on-scroll clickable-card"
              onClick={() => setActiveBenefit(benefit)}
            >
              <h3>{benefit.title}</h3>
              <p>{benefit.desc}</p>
            </div>
          ))}
        </div>

        {/* Modal */}
        {activeBenefit && (
          <div className="modal-overlay" onClick={() => setActiveBenefit(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h3>{activeBenefit.title}</h3>
              <p>{activeBenefit.details}</p>
              <button className="close-modal" onClick={() => setActiveBenefit(null)}>
                Fechar
              </button>
            </div>
          </div>
        )}
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer animate-on-scroll">
        <div className="footer-content">
          <div className="footer-logo">
            <h3>Healthyn Bites</h3>
          </div>
          <div className="footer-links">
            <a onClick={() => onNavigate?.("home")}>Home</a>
            <a onClick={() => onNavigate?.("receitas")}>Receitas</a>
            <a onClick={() => onNavigate?.("sobre")}>Sobre Nós</a>
            <a onClick={() => onNavigate?.("nutri")}>Nutricionistas</a>
          </div>
          <div className="footer-social">
            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
            <a href="#">Twitter</a>
          </div>
        </div>
        <p className="footer-copy">© 2025 Healthyn Bites. Todos os direitos reservados.</p>
      </footer>
    </>
  );
};

export default HomeEnhanced;
