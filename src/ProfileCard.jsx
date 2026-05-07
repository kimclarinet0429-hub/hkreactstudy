import React, { Children } from "react";

const ProfileCard = ({ name, imagePath, Children }) => {
  return (
    <>
      <img src={imagePath} alt={name} />
      <p>{name}</p>
      <h3>{Children}</h3>
    </>
  );
};

export default ProfileCard;

// props.name 이방식이 번거로울때 이렇게 해도됨.
