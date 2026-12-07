import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
//api query
import { useGetPlantByIdQuery, useDeletePlantMutation } from "../redux/api";
//import plants image saved in repository to use if plant doesn't have an image url
import plants from "../photos/plants.jpg";
//styles
import "./styles/plantDetail.css";
//components
import EditPlant from "./PlantForm";

function PlantDetail({ token }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [onEdit, setOnEdit] = useState(false);

  const { data = {}, error, isLoading } = useGetPlantByIdQuery({ id, token });
  const [deletePlant] = useDeletePlantMutation();

  const handleDelete = () => {
    deletePlant({ id, token });
    navigate("/");
  };

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <h3>{error.data.message}</h3>;
  }

  if (onEdit) {
    return (
      <EditPlant plant={data?.plant} token={token} setOnEdit={setOnEdit} />
    );
  }

  if (data?.plant) {
    const { img_url, name, species, water_frequency } = data?.plant;
    return (
      <section className="padding">
        <h2>Water Frequency: {water_frequency}</h2>
        <img src={img_url || plants} />
        <h3>
          {name ? "Name:" : "Species"} {name || species}
        </h3>
        <div className="btn_container">
          <button className="edit" onClick={() => setOnEdit(true)}>
            Edit Plant
          </button>
          <button className="delete" onClick={handleDelete}>
            Delete Plant
          </button>
        </div>
      </section>
    );
  }

  return (
    <section>
      <h3>Not found!</h3>
    </section>
  );
}

export default PlantDetail;
