import { useState } from "react";
import { profile } from "../config";


const ProfilePhoto = ({ className = "" }) => {
  const [failed, setFailed] = useState(false);

  const initials = profile.name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <figure className={`photo ${className}`}>
      {failed ? (
        <div className="photo__fallback" aria-label={`Foto de ${profile.name}`}>
          {initials}
        </div>
      ) : (
        <img
          src={profile.photo}
          alt={`Foto de ${profile.name}`}
          onError={() => setFailed(true)}
        />
      )}
    </figure>
  );
};

export { ProfilePhoto };