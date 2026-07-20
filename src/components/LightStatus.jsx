const LightStatus = ({ lightType }) => {

  const status =
    lightType === "direct"
      ? "Direct Sunlight"
      : "Indirect Light";

  return (
    <div className="info-box light">

      <div className="icon">☀️</div>

      <div>
        <div className="label">Light Needs:</div>
        <div className="value">{status}</div>
      </div>

    </div>
  );
};

export default LightStatus;