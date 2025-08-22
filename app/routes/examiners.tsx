import { Await, useLoaderData, useNavigation } from "react-router";
import { connectToDatabase } from "~/utils/db.server";
import mongoose from "mongoose";
import ExaminerCard from "~/components/ExaminerCard";
import { Suspense } from "react";

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  isVerified: Boolean,
});

export async function loader() {
  const conn = await connectToDatabase();

  const User = conn.model("User", UserSchema, "users");

  // Aggregate users with avatar from UserProfiles
  const users = await User.aggregate([
    {
      $match: {
        role: { $in: ["examiner", "admin"] },
        isVerified: true,
      },
    },
    {
      $lookup: {
        from: "UserProfiles", // collection name
        localField: "_id",
        foreignField: "userId",
        as: "profile",
      },
    },
    {
      $match: {
        "profile.isProfileFilled": true,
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

export default function ExaminersPage() {
  const usersPromise = useLoaderData() as {
    id: string;
    name: string;
    email: string;
    avatar?: string;
  }[];

  return (
    <div className="p-6 max-w-6xl mx-auto flex flex-col gap-4">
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
              <h1 className="text-2xl font-bold text-center">
                Поліграфологи в Україні
              </h1>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {users.map((u, idx) => (
                  <ExaminerCard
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
