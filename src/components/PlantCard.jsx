import { NavLink } from "react-router-dom";
//import plants image saved in repository to use if plant doesn't have an image url
import plants from "../photos/plants.jpg";
//styles
import "./styles/plantList.css";

function PlantCard({ plant }) {
  const { plant_id, img_url, name, species, water_frequency } = plant;

  return (
    <NavLink to={`/plants/${plant_id}`}>
      <section className="plantCard">
        <img src={img_url || plants} />
        <h3>
          {name ? "Name:" : "Species"} {name || species}
        </h3>
        <h4>Water Frequency: {water_frequency}</h4>
      </section>
    </NavLink>
  );
}

export default PlantCard;
