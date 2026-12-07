import { useState } from "react";
import { useNavigate } from "react-router-dom";
//api query
import { useEditPlantMutation, useAddPlantMutation } from "../redux/api";
//styles
import "./styles/plantForm.css";

function EditPlant({ plant, token, setOnEdit }) {
  const initialForm = {
    species: plant?.species || "",
    name: plant?.name || "",
    water_frequency: plant?.water_frequency || "",
    img_url: plant?.img_url || "",
  };

  const navigate = useNavigate();
  const [editPlant] = useEditPlantMutation();
  const [addPlant] = useAddPlantMutation();
  const [form, updateForm] = useState(initialForm);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    if (!plant) {
      const { data, error } = await addPlant({
        token,
        body: form,
      });

      if (data?.plant) {
        navigate("/");
        return;
      }

      if (error || data.message) {
        setError(true);
      }
    }

    const { data, error } = await editPlant({
      id: plant.plant_id,
      token,
      body: form,
    });

    if (data?.plant) {
      setOnEdit(false);
    }

    if (error || data.message) {
      setError(true);
    }
  };

  const handleChange = ({ target }) => {
    if (error) {
      setError(null);
    }

    updateForm({ ...form, [target.name]: target.value });
  };

  return (
    <section className="padding">
      <h2>{plant ? `Update ${plant?.name || plant?.species}` : "Add Plant"}</h2>
      {error && <p>Something went wrong! Please try again</p>}
      <div className="form_container">
        <form className="edit_form">
          <label>
            Name
            <input name="name" value={form.name} onChange={handleChange} />
          </label>
          <label>
            Species
            <input
              name="species"
              value={form.species}
              onChange={handleChange}
            />
          </label>
          <label>
            Water Frequency
            <input
              name="water_frequency"
              value={form.water_frequency}
              onChange={handleChange}
            />
          </label>
          <label>
            Image Url
            <input
              name="img_url"
              value={form.img_url}
              onChange={handleChange}
            />
          </label>
        </form>
        <button onClick={handleSubmit}>{plant ? "Update" : "Submit"}</button>
      </div>
    </section>
  );
}

export default EditPlant;
