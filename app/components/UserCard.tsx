import { Link } from "react-router";

interface UserCardProps {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  status?: "active" | "inactive" | "pending";
}

export default function UserCard({
  id,
  name,
  email,
  avatar,
  status = "active",
}: UserCardProps) {
  // Generate initials from name
  const initials = name
    ? name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "?";

  // Badge color based on status
  const statusColor =
    status === "active"
      ? "bg-green-500"
      : status === "inactive"
        ? "bg-gray-400"
        : "bg-yellow-400";

  return (
    <div className="bg-gradient-to-br from-yellow-100 via-gray-50 to-yellow-50 shadow-md rounded-xl p-4 max-w-sm w-full mx-auto mb-4 transform hover:scale-105 transition-transform duration-300 hover:shadow-xl flex items-center gap-4">
      {/* Avatar */}
      <Link
        to={`/users/${id}`}
        className="flex-shrink-0 w-20 h-20 rounded-full overflow-hidden flex items-center justify-center bg-blue-500 transition-transform duration-300 hover:scale-110"
      >
        {avatar ? (
          <img
            src={avatar}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover"
            onError={(e) => {
              // fallback to default image if avatar fails
              (e.currentTarget as HTMLImageElement).src =
                "/avatars/default.jpg";
            }}
          />
        ) : (
          <span className="text-white font-bold text-lg">{initials}</span>
        )}
      </Link>

      {/* User info */}
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">{name}</h2>
          <span
            className={`inline-block w-3 h-3 rounded-full ${statusColor}`}
          ></span>
        </div>
        <p className="text-gray-600">{email}</p>
      </div>
    </div>
  );
}
