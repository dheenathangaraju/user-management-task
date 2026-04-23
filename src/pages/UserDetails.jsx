import { useParams, useNavigate } from "react-router-dom";
import Dialog from '@mui/material/Dialog';
import MapView from "./MapView";
import { useState, useEffect } from "react";
import { getUserById } from "../services/api";
import Navbar from "../components/Navbar";

export default function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    getUserById(id).then(res => setUser(res));
  }, [id]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading user...
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen">


      <Navbar />


      <div className="pt-24 px-6 max-w-5xl mx-auto">

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">
            User Details
          </h1>

          <button
            onClick={() => navigate("/users")}
            className="bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
          >
            ← Back
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">

          <div className="flex flex-col md:flex-row gap-6">

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">

              <p><span className="font-medium">Name:</span> {user.name}</p>
              <p><span className="font-medium">Email:</span> {user.email}</p>
              <p><span className="font-medium">Phone:</span> {user.phone}</p>
              <p><span className="font-medium">Company:</span> {user.company}</p>
              <p><span className="font-medium">Age:</span> {user.age}</p>
              <p><span className="font-medium">Address:</span> {user.address}</p>

              <div className="col-span-1 sm:col-span-2">
                <span className="font-medium">Status:</span>{" "}
                <span className={`ml-2 px-3 py-1 text-xs rounded-full
                  ${user.isActive
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-600"}`}>
                  {user.isActive ? "Active" : "Inactive"}
                </span>
              </div>

            </div>
          </div>

          <div className="mt-6">
            <h2 className="font-semibold text-gray-800 mb-2">About</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              {user.about}
            </p>
          </div>

          <div className="mt-6">
            <h2 className="font-semibold text-gray-800 mb-2">Tags</h2>
            <div className="flex flex-wrap gap-2">
              {user.tags?.map((tag, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-700 px-3 py-1 text-xs rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h2 className="font-semibold text-gray-800 mb-2">Friends</h2>
            <ul className="list-disc list-inside text-gray-600 text-sm">
              {user.friends?.map((friend) => (
                <li key={friend.id}>{friend.name}</li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex gap-4">
            <button
              onClick={() => setOpen(true)}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            >
              View Location
            </button>

            <button
              onClick={() => navigate("/users")}
              className="bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
            >
              Back
            </button>
          </div>
        </div>


        <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md" fullWidth>
          <div className="p-4">
            <MapView latitude={user.latitude} longitude={user.longitude} />
          </div>
        </Dialog>

      </div>
    </div>
  );
}