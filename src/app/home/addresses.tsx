"use client";

import { useState } from "react";
import BookingModal from "../booking/bookingScreen";

const locations = [
  {
    id: "nj",
    name: "Bayonne, NJ",
    address: "393 Avenue C, Bayonne, NJ 07002",
    phone: "+1 (201) 479-2100",
    hours: [
      "Monday: 9:00 AM - 6:00 PM",
      "Tuesday: 9:00 AM - 6:00 PM",
      "Wednesday: 9:00 AM - 6:00 PM",
      "Thursday: 9:00 AM - 6:00 PM",
      "Friday: 9:00 AM - 6:00 PM",
      "Saturday: 8:30 AM - 3:30 PM",
      "Sunday: Closed",
    ],
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d756.6489406219875!2d-74.12518583038016!3d40.6608403982126!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2532a5c5f1bc5%3A0xbf25bfd8f33eafc9!2sUrban%20Dental%20and%20Braces!5e0!3m2!1sen!2sin!4v1756219257507!5m2!1sen!2sin",
  },
];

export default function LocationTabs() {
  const [selected, setSelected] = useState(locations[0]);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-12">
      <div className="flex flex-col md:flex-row items-center justify-center gap-4">
        {/* Info Block */}
        <div className="flex-1 text-center relative bg-primary rounded-lg p-8 text-white shadow-lg overflow-hidden space-y-4">
          <h2 className="text-2xl font-bold">{selected.name}</h2>

          <p className="whitespace-pre-line text-white text-xs md:text-base text-center">
            {selected.address}
          </p>

          <h3 className="text-md font-medium mt-4">Hours of Operation:</h3>

          <ul className="text-sm text-gray-700">
            {selected.hours.map((hour, i) => {
              const isToday = new Date().getDay() === (i + 1) % 7;
              return (
                <li
                  key={i}
                  className={`text-white ${
                    isToday
                      ? "bg-white/10 border-2 rounded-md border-white"
                      : ""
                  }`}
                >
                  {hour}
                </li>
              );
            })}
          </ul>

          <div className="mt-6 flex justify-center gap-4 flex-wrap">
            <a
              onClick={() => setIsBookingOpen(true)}
              className="border border-white bg-transparent text-white px-5 py-2 rounded-md text-sm hover:bg-secondary transition cursor-pointer"
            >
              Book Online
            </a>
            <a
              href={`tel:${selected.phone}`}
              className="bg-transparent text-white border border-white px-5 py-2 rounded-md text-sm hover:opacity-50 transition"
            >
              {selected.phone}
            </a>
          </div>
        </div>

        {/* Single Map */}
        <div className="flex-1 w-full h-[400px] rounded-xl overflow-hidden shadow">
          <iframe
            src={selected.mapUrl}
            width="100%"
            height="100%"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="border-0"
          />
        </div>
      </div>
      <BookingModal open={isBookingOpen} setOpen={setIsBookingOpen} />
    </div>
  );
}
