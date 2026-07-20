const WaterStatus = ({ daysSinceWatered }) => {
  
  const status = daysSinceWatered > 7 ? "Needs Watering" : "Hydrated" ;
  
  return (
     <div className="plant-status-wrapper">
     <p className="icon">
      <svg 
  width="24" 
  height="24" 
  viewBox="0 0 24 24" 
  fill="none" 
  stroke="#2196F3" 
  strokeWidth="2"
  strokeLinecap="round"
  strokeLinejoin="round"
>
  <path d="M12 2C12 2 6 8 6 14C6 17.3 8.7 20 12 20C15.3 20 18 17.3 18 14C18 8 12 2 12 2Z" />
  <path d="M12 16C11 16 10 15 10 14" />
</svg>
      <strong>Water Status:</strong> {status}
     </p>
     </div>
   
  );
};

export default WaterStatus;