import avatar from "./assets/avatar.png";

export const ProfileCard = ({ name, role, location, avatar: avatarProp }) => {
  const imgSrc = avatarProp || avatar;

  return (
    <div
      className="profile-card"
      style={{
        border: "3px solid blue",
        margin: "20px",
        padding: "20px",
        width: "300px",
        textAlign: "center",
        borderRadius: "10px",
      }}
    >
      <h2 className="name">Name: {name}</h2>
      <h2 className="role">Role: {role}</h2>
      <h2 className="location">Location: {location}</h2>
      <img
        src={imgSrc}
        style={{ width: "150px", height: "150px", borderRadius: "50%" }}
        alt="Profile-picture"
        className="profile-image"
      />
    </div>
  );
};
