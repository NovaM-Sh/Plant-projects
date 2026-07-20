import "../styles/plantCard.css";

import PlantHeader from "./PlantHeader";
import WaterStatus from "./WaterStatus";
import LightStatus from "./LightStatus";
import DaysSinceWatered from "./DaysSinceWatered";

const PlantCard = ({ name, lightType, daysSinceWatered }) => {
  return (
    <div className="plant-card">

      <PlantHeader name={name} />

      <WaterStatus daysSinceWatered={daysSinceWatered} />

      <LightStatus lightType={lightType} />

      <DaysSinceWatered days={daysSinceWatered} />

    </div>
  );
};

export default PlantCard;