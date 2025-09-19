import { Jumbotron } from "@/components/ui/Custom/Jumbotron"
import { HeroStats } from "../components/HeroStats"
import { SearchControls } from "./ui/SearchControls"


export const SearchPage = () => {
  return (
    <>
      <Jumbotron 
          title="Pagiande de Busqueda" 
          description="Descubre tu heroe favorito"/>

      {/* Stats Dashboard */}
      <HeroStats/>

      {/*Busqueda */}
      <SearchControls/>
    </>
  )
}
export default SearchPage