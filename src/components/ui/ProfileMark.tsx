import { profile } from "../../config/profile";

export function ProfileMark({ className = "" }: { className?: string }) {
  return (
    <img
      className={`profile-mark ${className}`}
      src={profile.photograph ?? "/images/richard-mark.svg"}
      alt={profile.photograph ? profile.name : ""}
      width={96}
      height={96}
      decoding="async"
    />
  );
}
