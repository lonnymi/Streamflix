import Chambre from "./Chambre";
import Cuisine from "./Cuisine";
import Salon from "./Salon";

const Maison = () => {
  return (
    <div className="maison">
        <h1>Ma maison</h1>
        <ul>
            <li><Chambre /></li>
            <li><Cuisine /></li>
            <li><Salon /></li>
        </ul>
    </div>
    );
};

export default Maison;