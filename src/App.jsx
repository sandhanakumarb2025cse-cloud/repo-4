import "./App.css";

function PlaceCard(props) {
  return (
    <div className="card">
      <h2>{props.place}</h2>
      <p>{props.description}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>Travel Blog</h1>

      <div className="container">
        <PlaceCard
          place="Ooty"
          description="Beautiful Hill Station"
        />

        <PlaceCard
          place="Kodaikanal"
          description="Princess of Hills"
        />

        <PlaceCard
          place="Goa"
          description="Famous Beach Destination"
        />
      </div>
    </div>
  );
}

export default App;