import Banner from "../../components/Banner/Banner"
import Header from "../../components/Header/Header"
import Container from "../../components/Container/Container"
import Cards from "../../components/Cards/Cards"
import { faBolt, faBomb, faFire } from "@fortawesome/free-solid-svg-icons";
import ContainerService from "../../components/ContainerService/ContainerService";
import Footer from "../../components/Footer/Footer";

function Home() {

  const divCards ={
    display: "flex",
    justifyContent: "center",
    paddingTop: "1.5rem",
    flexWrap: "wrap",
  }

    return(
        <>
        <Header />
        <Banner image="financas"/>
        <ContainerService/>   {/* componente com dois outros componentes dentro dele, então não esta renderizando apenas o container mas sim o conteudo por completo */}
        <Container>
            <h2>Confira nossos planos!</h2>
            <div style={divCards}>
            <Cards icon={faBomb} titulo={"Plano Iniciante"} precoAntigo={"R$59,90"} preco={"R$49,90"} />
            <Cards icon={faBolt} titulo={"Plano Intermediario"} precoAntigo={"R$65,90"} preco={"R$59,90"}/>
            <Cards icon={faFire} titulo={"Plano Mestre"} precoAntigo={"R$70,90"} preco={"R$64,90"}/>
            </div>
        </Container>
        <Footer />
        </>
    )
}

export default Home