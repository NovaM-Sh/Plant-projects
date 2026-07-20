const WaterStatus = ({ daysSinceWatered }) => {

  const status =
    daysSinceWatered > 7 ? "Needs Water" : "Hydrated";

  return (
    <div className="info-box water">

      <div className="icon">💧</div>

      <div>
        <div className="label">Water Status:</div>
        <div className="value">{status}</div>
      </div>

    </div>
  );
};

export default WaterStatus;