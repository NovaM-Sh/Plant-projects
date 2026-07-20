import PlantCard from "./components/PlantCard";

function App() {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      backgroundColor: '#f5f5f5'
    }}>
      
      <PlantCard 
        name="Monstera Deliciosa"
        lightType="indirect"
        daysSinceWatered={3}   
      />
    </div>
  );
}

export default App;