import "./Sobre.css";

export default function Sobre() {
  return (
    <section className="sobre">
      <div className="sobre-container">

        {/* TÍTULO */}
        <div className="sobre-header animate-top">
          <h2>Sobre o Healthy Bites</h2>
          <p>Um projeto criado para transformar saúde, tecnologia e alimentação.</p>
        </div>

        {/* CONTEÚDO PRINCIPAL */}
        <div className="sobre-conteudo">

          <div className="sobre-texto animate-left">
            <p>
              O <strong>Healthy Bites</strong> é um projeto desenvolvido como Trabalho de Conclusão
              de Curso (TCC) do curso técnico em <strong>Desenvolvimento de Sistemas</strong>.
              Nosso objetivo é oferecer uma plataforma prática, acessível e moderna dedicada a
              pessoas com intolerância ao glúten, lactose e outras restrições alimentares.
            </p>

            <p>
              Criado pelos alunos:
              <span className="devs">
                Abner Camargo, Fany Ting, Isabele Guth, Julia Aparecida e Fernanda Camargo Leme
              </span>,
              o projeto reúne tecnologia, cuidado e responsabilidade social para construir uma
              experiência digital completa.
            </p>

            <h3>Nossa Missão</h3>

            <div className="beneficios">
              <div className="beneficio-card animate-card">
                <span>🥗</span>
                <p>Promover saúde através da alimentação.</p>
              </div>

              <div className="beneficio-card animate-card">
                <span>⚡</span>
                <p>Oferecer receitas acessíveis e seguras.</p>
              </div>

              <div className="beneficio-card animate-card">
                <span>📱</span>
                <p>Criar uma plataforma moderna e intuitiva.</p>
              </div>

              <div className="beneficio-card animate-card">
                <span>💚</span>
                <p>Ajudar pessoas com intolerâncias no dia a dia.</p>
              </div>
            </div>
          </div>

          {/* IMAGENS */}
          <div className="sobre-imagens animate-right">
            <img
              src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1000&q=80"
              alt="Alimentação saudável"
              className="sobre-img img-principal"
            />

            <img
              src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80"
              alt="Ingredientes naturais"
              className="sobre-img img-secundaria"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
