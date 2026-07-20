const DaysSinceWatered = ({ days }) => {
  return (
    <div className="days">
      <span>📅</span>

      <span>Days since watered:</span>

      <span>{days}</span>
    </div>
  );
};

export default DaysSinceWatered;