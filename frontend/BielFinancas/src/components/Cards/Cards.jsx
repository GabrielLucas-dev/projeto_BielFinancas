import "./Cards.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"


function Cards({ icon, titulo, preco, precoAntigo }) {
  return (
    <div className="container-card">
      <div className="inner-card">
        <div className="icon-div">
            <FontAwesomeIcon icon={icon} />   
        </div>
        <h3>{titulo}</h3>
        <p className="description">Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>
        <div className="price-div">
            <p className="preco-antigo">{precoAntigo}</p>
            <p>{preco}</p>
        </div>
        <button className="button-padrao">Adquira já!</button>
      </div>
    </div>
  );
}

export default Cards;
