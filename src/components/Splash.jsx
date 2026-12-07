//import plants image saved in repository
import plants from "../photos/plants.jpg";
//import css
import "./styles/splash.css";

function Splash() {
  return (
    <section>
      <h1>Water My Plants</h1>
      <img src={plants} />
      <p>
        Ensuring that all your plants are consistently watered is actually
        pretty difficult. Water My Plants is an app that helps to solve those
        problems.
      </p>
      <p>
        With an easy to use interface for creating a plant watering schedule
        tailored to each individual plant, Water My Plants will remind users
        when it's time to feed that foliage and quench your plants' thirst.
      </p>
    </section>
  );
}

export default Splash;
