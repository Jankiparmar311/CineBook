import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { doc, onSnapshot, setDoc, updateDoc } from "firebase/firestore";
import React, { Fragment, useEffect, useState } from "react";
import { db } from "../../../firebase";
import { useSelector } from "react-redux";

const SeatBookModal = ({ isOpen, toggle, movieDetail }) => {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState({});

  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (movieDetail?.id) {
      const seatDocRef = doc(db, "bookedSeats", String(movieDetail?.id));
      const unsubscribe = onSnapshot(seatDocRef, (snapshot) => {
        if (snapshot.exists()) {
          setBookedSeats(snapshot.data());
        } else {
          setBookedSeats({});
        }
      });
      return () => unsubscribe();
    }
  }, [movieDetail?.id]);

  const toggleSeat = (seatId) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  console.log("bookedSeats", bookedSeats);
  const generateSeatLayout = (rows, seats) => {
    const seatLayout = [];
    for (let i = 0; i < rows.length; i++) {
      const row = [];
      for (let j = 1; j <= seats; j++) {
        row.push(`${rows[i]}${j}`);
      }
      seatLayout.push(row);
    }
    return seatLayout;
  };

  const seatLayout = generateSeatLayout(
    ["A", "B", "C", "D", "E", "F", "G", "H"],
    10
  );

  const handleBookSeat = async () => {
    try {
      const seatDocRef = doc(db, "bookedSeats", String(movieDetail.id));
      const updates = {};
      selectedSeats.forEach((seat) => {
        updates[seat] = user?.uid || true; // store user
      });

      await updateDoc(seatDocRef, updates).catch(async () => {
        // If document didn't exist
        await setDoc(seatDocRef, updates);
      });

      alert("Booking successful!");
      setSelectedSeats([]);
      toggle(); // close modal
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={toggle}>
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/25" />
        </TransitionChild>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <TransitionChild
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <DialogPanel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <DialogTitle
                  as="h3"
                  className="text-lg font-medium leading-6 text-gray-900"
                >
                  <span className="text-cyan-600">{movieDetail?.name}</span> -
                  Book Ticket
                </DialogTitle>
                <div className="mt-2 ">
                  {seatLayout?.map((i, x) => {
                    return (
                      <div key={x} className="flex justify-center gap-2">
                        {i?.map((y, z) => {
                          const isBooked = bookedSeats[y]; // true if booked

                          const isSelected = selectedSeats.includes(y);
                          return (
                            <button
                              disabled={isBooked}
                              onClick={() => toggleSeat(y)}
                              className={`w-12 h-10 mb-2 rounded font-sm 
                            ${
                              isBooked
                                ? "bg-red-400 cursor-not-allowed"
                                : isSelected
                                ? "bg-green-600 text-white"
                                : "bg-gray-300 hover:bg-green-600 hover:text-white"
                            }
                          `}
                              key={z}
                            >
                              {y}
                            </button>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 gap-2 flex">
                  <button
                    type="button"
                    className="inline-flex cursor-pointer justify-center rounded-md border border-transparent bg-gray-100 px-4 py-2 text-sm font-medium hover:scale-105 text-blue-900 hover:bg-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                    onClick={toggle}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="inline-flex justify-center cursor-pointer rounded-md border border-transparent bg-cyan-400 hover:scale-105 px-4 py-2 text-sm font-medium text-blue-900 hover:bg-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                    onClick={handleBookSeat}
                  >
                    Book Now
                  </button>
                </div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default SeatBookModal;
