import { useState } from "react";
import "./Receitas.css";

interface Receita {
  id: number;
  titulo: string;
  img: string;
  ingredientes: string[];
  passos: string[];
  categoria: string;
}

const receitasData: Receita[] = [
  {
    id: 1,
    titulo: "Panqueca Sem Glúten",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "1 xícara de farinha de arroz",
      "1 ovo",
      "1/2 xícara de leite vegetal",
      "1 colher de chá de fermento",
      "Frutas frescas para servir",
    ],
    passos: [
      "Misture todos os ingredientes até formar uma massa homogênea.",
      "Aqueça uma frigideira antiaderente e cozinhe pequenas porções até dourar.",
      "Sirva com frutas frescas e mel ou xarope de bordo.",
    ],
    categoria: "Café da manhã",
  },
  {
    id: 2,
    titulo: "Bolo Vegano de Banana",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "3 bananas maduras amassadas",
      "1 xícara de farinha integral",
      "1/4 xícara de óleo de coco",
      "1/4 xícara de açúcar de coco",
      "1 colher de chá de fermento",
    ],
    passos: [
      "Pré-aqueça o forno a 180°C.",
      "Misture todos os ingredientes até obter uma massa homogênea.",
      "Despeje em uma forma untada e asse por 35-40 minutos.",
      "Deixe esfriar antes de servir.",
    ],
    categoria: "Sobremesa",
  },
  {
    id: 3,
    titulo: "Salada Colorida",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "Alface e rúcula",
      "Tomate, cenoura e beterraba",
      "Grão-de-bico cozido",
      "Azeite, limão e ervas",
    ],
    passos: [
      "Lave bem todas as verduras e legumes.",
      "Corte os vegetais em tiras ou cubos pequenos.",
      "Misture tudo em uma tigela grande e tempere a gosto.",
      "Sirva gelada.",
    ],
    categoria: "Almoço",
  },
  {
    id: 4,
    titulo: "Smoothie Energético",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "1 banana",
      "1/2 xícara de morangos",
      "1 colher de sopa de chia",
      "200ml de leite de amêndoas",
    ],
    passos: [
      "Coloque todos os ingredientes no liquidificador.",
      "Bata até obter uma consistência cremosa.",
      "Sirva gelado.",
    ],
    categoria: "Café da manhã",
  },
  {
    id: 5,
    titulo: "Wrap Integral com Frango",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "1 pão integral tipo wrap",
      "Peito de frango grelhado",
      "Folhas verdes",
      "Tomate e cenoura ralada",
      "Molho de iogurte",
    ],
    passos: [
      "Grelhe o frango e corte em tiras.",
      "Monte o wrap com folhas, vegetais e frango.",
      "Adicione molho a gosto e enrole.",
      "Sirva imediatamente.",
    ],
    categoria: "Almoço",
  },
  {
    id: 6,
    titulo: "Quiche de Espinafre Vegana",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "1 base de massa vegana",
      "1 xícara de espinafre cozido",
      "1/2 xícara de tofu amassado",
      "Sal, pimenta e noz-moscada a gosto",
    ],
    passos: [
      "Pré-aqueça o forno a 180°C.",
      "Misture o espinafre com o tofu e temperos.",
      "Coloque sobre a massa e asse por 25-30 minutos.",
      "Sirva morno ou frio.",
    ],
    categoria: "Sobremesa",
  },
  {
    id: 7,
    titulo: "Overnight Oats",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "1/2 xícara de aveia",
      "1/2 xícara de leite vegetal",
      "1 colher de chá de sementes de chia",
      "Frutas frescas para cobertura",
    ],
    passos: [
      "Misture a aveia, leite e chia em um pote.",
      "Deixe na geladeira durante a noite.",
      "No dia seguinte, adicione frutas frescas e sirva.",
    ],
    categoria: "Café da manhã",
  },
  {
    id: 8,
    titulo: "Sopa Detox de Legumes",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "1 cenoura",
      "1 abobrinha",
      "1 batata doce",
      "Caldo de legumes caseiro",
      "Sal e ervas a gosto",
    ],
    passos: [
      "Corte os legumes em cubos.",
      "Cozinhe no caldo até ficarem macios.",
      "Bata no liquidificador até obter consistência cremosa.",
      "Tempere a gosto e sirva quente.",
    ],
    categoria: "Almoço",
  },
];

export default function Receitas() {
  const [filtro, setFiltro] = useState("");
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todas");
  const [modalAberto, setModalAberto] = useState<Receita | null>(null);

  const categorias = ["Todas", "Café da manhã", "Almoço", "Sobremesa"];

  const receitasFiltradas = receitasData.filter(
    (r) =>
      (categoriaSelecionada === "Todas" || r.categoria === categoriaSelecionada) &&
      r.titulo.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <section className="receitas-container">
      <h1 className="titulo-receitas">Receitas Saudáveis</h1>

      <div className="filtros">
        {categorias.map((cat) => (
          <button
            key={cat}
            className={`btn-categoria ${categoriaSelecionada === cat ? "ativo" : ""}`}
            onClick={() => setCategoriaSelecionada(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <input
        type="text"
        placeholder="Buscar receita..."
        className="input-busca"
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
      />

      <div className="lista-receitas">
        {receitasFiltradas.map((receita) => (
          <div
            key={receita.id}
            className="card-receita"
            onClick={() => setModalAberto(receita)}
          >
            <img src={receita.img} alt={receita.titulo} />
            <h3>{receita.titulo}</h3>
            <span className="tag">{receita.categoria}</span>
          </div>
        ))}
      </div>

      {modalAberto && (
        <div className="modal">
          <div className="modal-content">
            <span className="fechar" onClick={() => setModalAberto(null)}>
              &times;
            </span>
            <h2>{modalAberto.titulo}</h2>
            <img src={modalAberto.img} alt={modalAberto.titulo} />
            <h3>Ingredientes</h3>
            <ul>
              {modalAberto.ingredientes.map((ing, idx) => (
                <li key={idx}>{ing}</li>
              ))}
            </ul>
            <h3>Passo a Passo</h3>
            <ol>
              {modalAberto.passos.map((passo, idx) => (
                <li key={idx}>{passo}</li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </section>
  );
}
