import './Erro.css'
import {NavErro} from "../components/NavErro"
import astronauta from '../images/astronauta.png';
import { useNavigate } from 'react-router-dom';
export const E404 = () => {
    const navigate = useNavigate();

    const voltarParaHome = () =>{
       navigate('/home');
    };
    return(
        <>
        <NavErro/>
        <div 
                className="erro-container"
                style={{ backgroundImage: `url(${astronauta})` }}
            >
                <h1 className = "Texto-erro">Está fora de alcance, jovem padawan...</h1>
                <h4 className = "Texto-erro">A página que você procura foi para uma galáxia muito, muito distante — ou talvez nunca tenha existido</h4>
                <button type="button" className='botao' onClick={voltarParaHome}>Voltar à Pagina Inicial</button>
            </div>
            
        </>
    )
}