import { Await, useLoaderData, useNavigation } from "react-router";
import { connectToDatabase } from "~/utils/db.server";
import mongoose from "mongoose";
import UserCard from "~/components/UserCard";
import { Suspense } from "react";

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
});

const UserProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  avatar: String,
});

export async function loader() {
  const conn = await connectToDatabase();

  const User = conn.model("User", UserSchema, "users");

  // Aggregate users with avatar from UserProfiles
  const users = await User.aggregate([
    {
      $lookup: {
        from: "UserProfiles", // collection name
        localField: "_id",
        foreignField: "userId",
        as: "profile",
      },
    },
    {
      $addFields: {
        avatar: { $arrayElemAt: ["$profile.avatar", 0] }, // take first profile
      },
    },
    { $project: { id: "$_id", name: 1, email: 1, avatar: 1 } },
    { $sort: { id: -1 } },
    { $limit: 10 },
  ]);

  return new Response(JSON.stringify(users), {
    headers: { "Content-Type": "application/json" },
  });
}

export default function UsersPage() {
  const usersPromise = useLoaderData() as {
    id: string;
    name: string;
    email: string;
    avatar?: string;
  }[];

  return (
    <div className="p-6">
      <Suspense
        fallback={Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="h-24 bg-gray-200 animate-pulse rounded-xl"
          ></div>
        ))}
      >
        <Await resolve={usersPromise}>
          {(users) => (
            <>
              <h1 className="text-2xl font-bold">Users</h1>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {users.map((u, idx) => (
                  <UserCard
                    key={u.id}
                    {...u}
                    status={
                      idx % 3 === 0
                        ? "active"
                        : idx % 3 === 1
                          ? "inactive"
                          : "pending"
                    }
                  />
                ))}
              </div>
            </>
          )}
        </Await>
      </Suspense>
    </div>
  );
}
