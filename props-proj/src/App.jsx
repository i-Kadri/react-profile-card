import "./App.css";
import { ProfileCard } from "./ProfileCard";
import "./ProfileCard.css";

function App() {
  return (
    <div className="App-border">
      <ProfileCard
        name="Clinton Chukwu"
        role="Software Engineer"
        location="Lagos, Nigeria"
        avatar="../src/assets/avatar.png"
      />
      <ProfileCard
        name="Aliya Olamide"
        role="Cloud Engineer"
        location="Abuja, Nigeria"
        avatar="../src/assets/pngtree-avatar.png "
      />
      <ProfileCard
        name="Abdulaziz Mukhtar"
        role="UI/UX Designer"
        location="Ibadan, Nigeria"
        avatar="../src/assets/pngtree-smiling-female.png"
      />
    </div>
  );
}

export default App;
