import React from "react";

const Profile = () => {
  return (
    <div className="p-6">
      <div className=" bg-white rounded-xl mx-auto shadow-lg">
        <div className="h-48 bg-gradient-to-r from-indigo-200 to-pink-200 relative">
          <div className="absolute -bottom-36 flex left-6">
            <img
              src="https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?_gl=1*jt948o*_ga*MTEyODg0NDgzNC4xNzU1MjYzMzA2*_ga_8JE65Q40S6*czE3NTUyNjMzMDUkbzEkZzEkdDE3NTUyNjMzMDkkajU2JGwwJGgw"
              alt="profile"
              className="w-48 h-48 object-cover border-8 rounded-4xl border-white"
            />
            <div className="mt-16 ml-5">
              <h2 className="text-3xl font-bold">Janki Parmar</h2>
              <h5 className="text-gray-400 mt-2">jankiparmar411@yopmail.com</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
