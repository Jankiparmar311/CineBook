import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllMovies } from "../slice/homeSlice";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [page, setPage] = useState(1);
  const sizePerPage = 20;

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { movies, loading } = useSelector((state) => state.home);

  useEffect(() => {
    dispatch(getAllMovies());
  }, [dispatch]);

  loading ? <h3>Loading...</h3> : null;

  return (
    <>
      <div className="p-3 md:p-4 lg:p-8 grid grid-cols-2 lg:grid-cols-6 md:grid-cols-4 gap-2 md:gap-4 lg:gap-6">
        {movies
          ?.slice(
            (page - 1) * sizePerPage,
            (page - 1) * sizePerPage + sizePerPage
          )
          ?.map((i, x) => (
            <div
              key={x}
              className="shadow h-min"
              onClick={() => navigate(`/movie/${i?.id}`)}
            >
              <img
                src={i?.image?.original}
                className="h-72 w-full object-cover cursor-pointer"
              />
              <div className="bg-cyan-500 p-2">
                <h2 className="text-white ">{i?.name}</h2>
                <p className="md:text-sm text-[10px]  text-gray-800">
                  {i?.genres?.join(", ") || "No genre"}
                </p>
              </div>
            </div>
          ))}
      </div>
      <div className="flex justify-end gap-2 p-6">
        <button
          type="button"
          onClick={() => {
            if (page > 1) {
              setPage(page - 1);
            }
          }}
          disabled={page === 1}
          className="px-4 py-2 rounded bg-indigo-500 text-white disabled:bg-indigo-300 hover:bg-indigo-800 hover:cursor-pointer"
        >
          Prev
        </button>
        <button
          type="button"
          onClick={() => {
            setPage(page + 1);
          }}
          disabled={page === movies?.length / sizePerPage}
          className="px-4 py-2 rounded bg-indigo-500 text-white disabled:bg-indigo-300 hover:bg-indigo-800 hover:cursor-pointer"
        >
          Next
        </button>
      </div>
    </>
  );
};

export default Home;
