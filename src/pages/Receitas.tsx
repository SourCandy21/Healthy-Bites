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
    img: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?auto=format&fit=crop&w=800&q=80",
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
    img: "https://tocomendo.com.br/wp-content/uploads/2018/02/bolo-de-banana-caramelada-to-comendo-isabela-mascarenhas5.png",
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
      "Despeje em uma forma untada e asse por 35–40 minutos.",
      "Deixe esfriar antes de servir.",
    ],
    categoria: "Sobremesa",
  },
  {
    id: 3,
    titulo: "Salada Colorida",
    img: "https://guiadacozinha.com.br/wp-content/uploads/2019/10/salada-colorida-crocante-44486.jpg",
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
    img: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "1 banana",
      "1/2 xícara de morangos",
      "1 colher de sopa de chia",
      "200ml de leite de amêndoas",
    ],
    passos: [
      "Coloque todos os ingredientes no liquidificador.",
      "Bata até obter consistência cremosa.",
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
    titulo: "Quiche Vegana de Espinafre",
    img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "1 base de massa vegana",
      "1 xícara de espinafre cozido",
      "1/2 xícara de tofu amassado",
      "Sal, pimenta e noz-moscada",
    ],
    passos: [
      "Pré-aqueça o forno a 180°C.",
      "Misture o espinafre com o tofu e temperos.",
      "Coloque sobre a massa e asse por 25–30 minutos.",
      "Sirva morno ou frio.",
    ],
    categoria: "Sobremesa",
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
            <img src={receita.img} alt={receita.titulo} loading="lazy" />
            <h3>{receita.titulo}</h3>
            <span className="tag">{receita.categoria}</span>
          </div>
        ))}
      </div>

      {modalAberto && (
        <div className="modal" onClick={() => setModalAberto(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="fechar" onClick={() => setModalAberto(null)}>
              &times;
            </span>

            <img src={modalAberto.img} alt={modalAberto.titulo} />

            <h2>{modalAberto.titulo}</h2>

            <h3>Ingredientes</h3>
            <ul>
              {modalAberto.ingredientes.map((i, k) => (
                <li key={k}>{i}</li>
              ))}
            </ul>

            <h3>Modo de Preparo</h3>
            <ol>
              {modalAberto.passos.map((p, k) => (
                <li key={k}>{p}</li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </section>
  );
}
