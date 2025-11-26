import { useEffect, useState, useRef } from "react";
import "./Home.css";

// =============== INTERFACES ===============
interface HomeProps {
  onNavigate?: (page: string) => void;
}

interface Message {
  user: boolean;
  text: string;
  time: string;
}

interface Benefit {
  title: string;
  desc: string;
  details: string;
}

// =============== COMPONENTE PRINCIPAL ===============
const HomeEnhanced = ({ onNavigate }: HomeProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      user: false,
      text: "Olá! Sou seu nutricionista virtual. Como posso te ajudar hoje?",
      time: getTime(),
    },
  ]);

  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [activeBenefit, setActiveBenefit] = useState<Benefit | null>(null);

  const heroRef = useRef<HTMLDivElement | null>(null);

  // =============== FUNÇÃO HORÁRIO ===============
  function getTime() {
    return new Date().toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  // =============== SCROLL TOPO AO CARREGAR ===============
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });

    setTimeout(() => {
      heroRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }, []);

  // =============== ANIMAÇÃO DE ENTRADA ===============
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((el) => {
          if (el.isIntersecting) {
            el.target.classList.add("animate-in");
          }
        });
      },
      { threshold: 0.2 }
    );

    document.querySelectorAll(".animate-on-scroll").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // =============== LÓGICA DO CHAT ===============
  const sendMessage = () => {
    if (!input.trim()) return;

    const userText = input;
    setMessages((prev) => [...prev, { user: true, text: userText, time: getTime() }]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const txt = userText.toLowerCase();
      let reply = "Entendi! Pode me contar mais sobre sua alimentação?";

      if (txt.includes("receita")) reply = "Claro! Você prefere uma receita rápida, doce ou salgada?";
      if (txt.includes("sem lactose")) reply = "Tenho várias sugestões sem lactose! Prefere lanche ou refeição?";
      if (txt.includes("glúten")) reply = "Posso recomendar pratos saborosos sem glúten.";
      if (txt.includes("salada")) reply = "Recomendo uma salada com quinoa, tomate e pepino!";
      if (txt.includes("smoothie")) reply = "Que tal um smoothie com banana, aveia e leite vegetal?";
      if (txt.includes("treino")) reply = "Ótimo! Posso sugerir lanches ricos em proteína.";

      setMessages((prev) => [...prev, { user: false, text: reply, time: getTime() }]);
      setTyping(false);
    }, 900);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") sendMessage();
  };

  // =============== RECEITAS EM DESTAQUE ===============
  const featuredRecipes = [
    {
      title: "Salada Colorida",
      desc: "Refrescante e nutritiva.",
      img: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Smoothie Energético",
      desc: "Nutrição rápida.",
      img: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Wrap Integral",
      desc: "Refeição leve.",
      img: "https://wickbold.com.br/wp-content/uploads/2021/02/IMG-7.png",
    },
  ];

  const benefits: Benefit[] = [
    {
      title: "Energia e disposição",
      desc: "Receitas balanceadas para seu dia.",
      details:
        "Uma boa alimentação aumenta a vitalidade e melhora o foco para as atividades diárias.",
    },
    {
      title: "Fortalece o corpo",
      desc: "Nutrientes para a imunidade.",
      details:
        "Vitaminas e minerais essenciais ajudam seu corpo a funcionar perfeitamente.",
    },
    {
      title: "Sabor incrível",
      desc: "Saudável também pode ser delicioso!",
      details:
        "Com criatividade e ingredientes naturais, a comida saudável se torna prazerosa.",
    },
  ];

  // =============== RENDER ===============
  return (
    <>
      {/* HERO */}
      <section ref={heroRef} className="hero-organic animate-on-scroll">
        <div className="hero-organic-content">
          <h1>Healthy Bites</h1>
          <p>Receitas nutritivas, deliciosas e acessíveis para o seu dia a dia.</p>

          <button className="hero-organic-btn" onClick={() => onNavigate?.("receitas")}>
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

      {/* RECEITAS */}
      <section className="featured-recipes animate-on-scroll">
        <h2 className="section-title">Receitas em Destaque</h2>

        <div className="cards-grid">
          {featuredRecipes.map((item, i) => (
            <div
              className="card-home clickable-card"
              key={i}
              onClick={() => onNavigate?.("receitas")}
            >
              <img src={item.img} alt={item.title} />
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CHAT */}
      <section className="chat-nutri animate-on-scroll">
        <h2 className="section-title">Converse com um Nutricionista</h2>

        <div className="chat-container">
          <div className="chat-box" aria-live="polite" role="log">
            {messages.map((msg, i) => (
              <div key={i} className={`message ${msg.user ? "user" : "nutri"}`}>
                <span className="msg-text">{msg.text}</span>
                <span className="msg-time">{msg.time}</span>
              </div>
            ))}

            {typing && (
              <div className="message nutri typing">
                <div className="typing-dots"><span /><span /><span /></div>
              </div>
            )}
          </div>

          <div className="chat-input-area">
            <input
              type="text"
              maxLength={300}
              value={input}
              placeholder="Digite sua mensagem..."
              onKeyDown={handleKeyPress}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Digite sua mensagem no chat"
              className="chat-input"
            />

            <button className="send-btn" onClick={sendMessage}>
              Enviar
            </button>
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section className="home-benefits animate-on-scroll">
        <h2 className="section-title">Por que comer saudável?</h2>

        <div className="benefits-grid">
          {benefits.map((b, i) => (
            <div key={i} className="benefit-card clickable-card" onClick={() => setActiveBenefit(b)}>
              <h3>{b.title}</h3>
              <p>{b.desc}</p>
            </div>
          ))}
        </div>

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

      {/* FOOTER */}
      <footer className="footer animate-on-scroll">
        <div className="footer-content">
          <h2>Healthy Bites</h2>

          <div className="footer-links">
            <a onClick={() => onNavigate?.("home")}>Home</a>
            <a onClick={() => onNavigate?.("receitas")}>Receitas</a>
            <a onClick={() => onNavigate?.("sobre")}>Sobre Nós</a>
            <a onClick={() => onNavigate?.("nutri")}>Nutricionistas</a>
          </div>
        </div>

        <p className="footer-copy">© 2025 Healthy Bites. Todos os direitos reservados.</p>
      </footer>
    </>
  );
};

export default HomeEnhanced;
