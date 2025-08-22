import { useLoaderData } from "react-router";
import { connectToDatabase } from "~/utils/db.server";
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  avatar: String, // its in other collection
});

export function meta({ data }: { data: any }) {
  if (!data) {
    return [
      { title: "User Not Found" },
      { name: "description", content: "The requested user could not be found" },
    ];
  }

  return [
    { title: `${data.name} - User Details` },
    { name: "description", content: `View details for user ${data.name}` },
  ];
}

export async function loader({ params }: { params: { id: string } }) {
  const conn = await connectToDatabase();
  const User = conn.model("User", UserSchema, "users");

  // Fetch user by id
  const users = await User.aggregate([
    {
      $match: { _id: new mongoose.Types.ObjectId(params.id) },
    },
    {
      $lookup: {
        from: "UserProfiles",
        localField: "_id",
        foreignField: "userId",
        as: "profile",
      },
    },
    {
      $addFields: {
        avatar: { $arrayElemAt: ["$profile.avatar", 0] },
      },
    },
    { $project: { _id: 1, name: 1, email: 1, avatar: 1 } },
  ]);

  const user = users[0];

  if (!user) {
    throw new Response("User not found", { status: 404 });
  }

  return {
    ...user,
    _id: user._id.toString(),
  };
}

export default function UserDetailPage() {
  const user = useLoaderData() as {
    _id: string;
    name: string;
    email: string;
    avatar?: string;
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen flex flex-col items-center gap-3">
      <h1 className="text-3xl font-bold mb-4">{user.name}</h1>
      {user.avatar ? (
        <img
          src={user.avatar}
          alt={user.name}
          className="w-48 h-48 rounded-full object-cover p-2 bg-gradient-to-b from-green-500 to-green-300"
        />
      ) : (
        <div className="w-48 h-48 rounded-full bg-blue-500 flex items-center justify-center text-white text-4xl font-bold">
          {user.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()}
        </div>
      )}
      <div className="bg-white shadow-md rounded-xl p-6 w-full max-w-md">
        <p>
          <span className="font-semibold">ID:</span> {user._id}
        </p>
        <p>
          <span className="font-semibold">Name:</span> {user.name}
        </p>
        <p>
          <span className="font-semibold">Email:</span> {user.email}
        </p>
      </div>
    </div>
  );
}
