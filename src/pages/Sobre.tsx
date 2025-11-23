import "./Sobre.css";

const Sobre = () => {
  return (
    <section className="sobre">
      <div className="sobre-text">
        <h2>Sobre Nós</h2>
        <p>
          Somos apaixonados por promover saúde através da alimentação!  
          O Healthyn Bites surgiu com o propósito de oferecer receitas livres
          de glúten e lactose, trazendo sabor, simplicidade e bem-estar
          para quem possui restrições alimentares.
        </p>

        <ul className="sobre-lista">
          <li>✔ Receitas saudáveis e atuais</li>
          <li>✔ Conteúdo feito com carinho</li>
          <li>✔ Pratos rápidos e acessíveis</li>
          <li>✔ Foco em bem-estar e qualidade de vida</li>
        </ul>
      </div>

      <img
        src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1000&q=80"
        className="sobre-img"
        alt="Alimentação saudável"
      />
    </section>
  );
};

export default Sobre;
