import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { getMovieDetails } from "../slice/homeSlice";
import RouteConstants from "../../../routes/RouteConstants";
import SeatBookModal from "./SeatBookModal";

const MovieDetail = () => {
  const [isOpen, setIsOpen] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { id } = useParams();
  const { movieDetail } = useSelector((state) => state.home);
  const { isAuth } = useSelector((state) => state.auth);

  console.log("movieDetail", movieDetail);

  useEffect(() => {
    dispatch(getMovieDetails(id));
  }, [id, dispatch]);

  const handleBooking = () => {
    if (isAuth) {
      setIsOpen(true);
    } else {
      navigate(RouteConstants.LOGIN);
    }
  };
  return (
    <div className="p-3 md:p-4 lg:p-8 flex gap-2 md:gap-4 lg:gap-6">
      <div className="basis-[30%]">
        <img
          src={movieDetail?.image?.original}
          className="h-4/5 w-full object-cover cursor-pointer"
        />
      </div>
      <div className="basis-[70%]">
        <h1 className="text-5xl font-serif font-bold">{movieDetail?.name}</h1>
        <div
          dangerouslySetInnerHTML={{ __html: movieDetail?.summary }}
          className="text-gray-500 mt-3"
        ></div>
        <div className="mt-3">
          <h3 className="text-3xl font-light mb-3 font-sans text-gray-500">
            Show Info
          </h3>
          <div>
            <span className="font-bold">Genres: </span>
            <span className="font-normal text-gray-500">
              {movieDetail?.genres?.join(", ") || "No genre"}
            </span>
          </div>
          <div>
            <span className="font-bold">Language: </span>
            <span className="font-normal text-gray-500">
              {movieDetail?.language || "-"}
            </span>
          </div>
          <div>
            <span className="font-bold">Rating: </span>
            <span className="font-normal text-gray-500">
              {movieDetail?.rating?.average + "/10" || "-"}
            </span>
          </div>
          <div>
            <span className="font-bold">Runtime: </span>
            <span className="font-normal text-gray-500">
              {movieDetail?.runtime / 60 +
                " " +
                (movieDetail?.runtime / 60 === 1 ? "hour" : "hours") || "-"}
            </span>
          </div>
        </div>
        <div className="mt-3">
          <button
            onClick={handleBooking}
            className="bg-red-600 text-black px-4 py-2 rounded cursor-pointer hover:bg-red-400 hover:scale-105"
          >
            Book Tickets
          </button>
        </div>
      </div>
      <SeatBookModal
        isOpen={isOpen}
        toggle={() => setIsOpen(false)}
        movieDetail={movieDetail}
      />
    </div>
  );
};

export default MovieDetail;
