import React, { useContext, useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext.jsx";
import { assets } from "../assets/assets.js";

const Doctors = () => {
  const { speciality } = useParams();
  const [fillerDoc, setFilterDoc] = useState([]);
  const [showFilter, setShowFilter] = useState(false);
  const { doctors } = useContext(AppContext);
  const navigate = useNavigate();

  const specialitiesList = [
    "General physician",
    "Gynecologist",
    "Dermatologist",
    "Pediatricians",
    "Neurologist",
    "Gastroenterologist",
  ];

  const isSelectedSpeciality = (itemSpec) => {
    if (!speciality) return false;
    return itemSpec.toLowerCase().trim() === speciality.toLowerCase().trim();
  };

  const applyFilter = () => {
    if (speciality) {
      const target = speciality.toLowerCase().trim();
      setFilterDoc(
        doctors.filter(
          (doc) =>
            doc.speciality && doc.speciality.toLowerCase().trim() === target
        )
      );
    } else {
      setFilterDoc(doctors);
    }
  };

  useEffect(() => {
    applyFilter();
  }, [speciality, doctors]);

  return (
    <div>
      <p className="text-gray-600">Browse through the doctors specialist.</p>
      <div className="flex flex-col sm:flex-row items-start gap-5 mt-5">
        <button
          className={`py-1 p-3 border rounded text-md transition-all sm:hidden ${
            showFilter ? "bg-primary text-white" : ""
          }`}
          onClick={() => setShowFilter((prev) => !prev)}
        >
          Filters
        </button>
        <div
          className={`flex-col gap-4 text-sm text-gray-600 ${
            showFilter ? "flex" : "hidden sm:flex"
          }`}
        >
          {specialitiesList.map((item, index) => {
            const active = isSelectedSpeciality(item);
            return (
              <p
                key={index}
                onClick={() =>
                  active ? navigate("/doctors") : navigate(`/doctors/${item}`)
                }
                className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
                  active ? "bg-indigo-100 text-black font-medium" : ""
                }`}
              >
                {item}
              </p>
            );
          })}
        </div>

        <div className="w-full flex-1">
          {fillerDoc.length > 0 ? (
            <div className="w-full grid grid-cols-auto gap-4 gap-y-6">
              {fillerDoc.map((item, index) => (
                <div
                  key={index}
                  className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500 bg-white"
                  onClick={() => navigate(`/appointment/${item._id}`)}
                >
                  <img
                    className="bg-blue-50 object-cover w-full h-48"
                    src={item.image}
                    alt={item.name}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = assets.profile_pic;
                    }}
                  />
                  <div className="p-4">
                    <div
                      className={`flex items-center gap-2 text-sm text-center ${
                        item.available ? "text-green-500" : "text-gray-500"
                      }`}
                    >
                      <p
                        className={`w-2 h-2 ${
                          item.available ? "bg-green-500" : "bg-gray-500"
                        } rounded-full`}
                      ></p>
                      <p>{item.available ? "Available" : "Not Available"}</p>
                    </div>
                    <p className="text-gray-900 text-lg font-medium">
                      {item.name}
                    </p>
                    <p className="text-gray-600 text-sm">{item.speciality}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="w-full py-16 flex flex-col items-center justify-center border border-dashed border-gray-300 rounded-xl bg-gray-50 text-center px-4">
              <p className="text-xl font-medium text-gray-700">
                No doctors found {speciality ? `for "${speciality}"` : ""}
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Make sure your backend server is running and doctors are added in this category.
              </p>
              <button
                onClick={() => navigate("/doctors")}
                className="mt-5 px-6 py-2.5 bg-primary text-white text-sm rounded-full hover:opacity-90 transition-all shadow-sm"
              >
                View All Doctors
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
