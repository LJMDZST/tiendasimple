
import mockCatalogo from './mock/mockCatalogo.json';

const useLocalStorage = () => {
    
    const getCatalogo = () => {
   
        if(localStorage.getItem('catalogo') === null) {
            localStorage.setItem('catalogo',JSON.stringify(mockCatalogo.mockCatalogo));    
        }

        return JSON.parse(localStorage.getItem('catalogo'));
    }

    const findProd = ( idProd = "")=> {

        const catalogo = getCatalogo();
        
        return catalogo.find( p => p.id === Number(idProd));
    } 
    

    return {getCatalogo,findProd};
}
 
export default useLocalStorage;