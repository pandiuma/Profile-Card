import "./ProfileCard.css";

function ProfileCard({ name, age, location }) {
  const inlineStyle = {
    backgroundColor: "#e8f4ff",
    padding: "15px",
    borderRadius: "10px",
  };

  return (
    <div className="profile-card" style={inlineStyle}>
      <h2 className="profile-name">{name}</h2>
      <p className="profile-age">Age: {age}</p>
      <p className="profile-location">Location: {location}</p>
    </div>
  );
  }

export default ProfileCard;