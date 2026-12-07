//api
import { useGetUserPlantsQuery } from "../redux/api";
//components
import PlantCard from "./PlantCard";
//styles
import "./styles/plantList.css";

function PlatList({ token }) {
  const { data = {}, error, isLoading } = useGetUserPlantsQuery(token);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <h3>{error.data.message}</h3>;
  }

  return (
    <section className="plantList">
      <h2>My Plants</h2>
      <div className="plantList_div">
        {data &&
          data.plants.map((plant) => (
            <PlantCard key={plant.plant_id} plant={plant} />
          ))}
      </div>
    </section>
  );
}

export default PlatList;
