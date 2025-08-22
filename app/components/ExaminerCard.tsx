import { Link } from "react-router";

interface ExaminerCardProps {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  status?: "active" | "inactive" | "pending";
}

export default function ExaminerCard({
  id,
  name,
  email,
  avatar,
  status = "active",
}: ExaminerCardProps) {
  const initials = name
    ? name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "?";

  const statusColor =
    status === "active"
      ? "bg-green-500"
      : status === "inactive"
        ? "bg-gray-400"
        : "bg-yellow-400";

  return (
    <div className="bg-gradient-to-br from-green-100 via-gray-50 to-green-50 shadow-md rounded-xl p-4 w-full mx-auto mb-4 transform hover:scale-[1.02] transition-transform duration-300 hover:shadow-xl flex flex-col sm:flex-row items-center gap-4">
      {/* Avatar */}
      <Link
        to={`/examiners/${id}`}
        className="flex-shrink-0 w-24 h-24 sm:w-20 sm:h-20 rounded-full overflow-hidden flex items-center justify-center bg-blue-500 transition-transform duration-300 hover:scale-110"
      >
        {avatar ? (
          <img
            src={avatar}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                "/avatars/default.jpg";
            }}
          />
        ) : (
          <span className="text-white font-bold text-lg">{initials}</span>
        )}
      </Link>

      {/* User info */}
      <div className="flex-1 min-w-0 w-full text-center sm:text-left">
        <div className="flex items-center justify-center sm:justify-between gap-2">
          <h2 className="text-base sm:text-lg font-semibold text-gray-800 truncate">
            {name}
          </h2>
          <span
            className={`hidden sm:inline-block w-3 h-3 rounded-full ${statusColor}`}
          ></span>
        </div>
        <p className="text-gray-600 text-sm sm:text-base truncate">{email}</p>
      </div>
    </div>
  );
}
