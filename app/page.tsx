"use client";

import React, { useState, useMemo } from "react";

interface Movie {
  id: number;
  title: string;
  genre: string;
  language: string;
  rating: string;
  votes: string;
  duration: string;
  certificate: string;
  format: string[];
  poster: string;
  tagline: string;
}

interface Theater {
  id: string;
  name: string;
  amenities: string[];
  timings: string[];
}

interface SeatRow {
  row: string;
  tier: "Platinum" | "Gold" | "Silver";
  price: number;
  seats: number;
}

interface SelectedSeat {
  id: string;
  price: number;
  tier: SeatRow["tier"];
}

const CITIES: string[] = ["Colombo", "Kandy", "Galle", "Negombo"];

const MOVIES: Movie[] = [
  {
    id: 1,
    title: "Dune: Messiah",
    genre: "Sci-Fi / Adventure",
    language: "English",
    rating: "9.2",
    votes: "142K",
    duration: "2h 48m",
    certificate: "PG-13",
    format: ["IMAX 3D", "4DX", "2D"],
    poster: "from-amber-700 via-orange-900 to-stone-950",
    tagline: "Power demands a sacrifice.",
  },
  {
    id: 2,
    title: "Spider-Man: Beyond",
    genre: "Action / Animation",
    language: "English",
    rating: "9.5",
    votes: "210K",
    duration: "2h 20m",
    certificate: "PG",
    format: ["IMAX 3D", "2D"],
    poster: "from-rose-600 via-purple-900 to-slate-950",
    tagline: "Every dimension needs a hero.",
  },
  {
    id: 3,
    title: "Shadow Protocol",
    genre: "Thriller / Action",
    language: "English",
    rating: "8.4",
    votes: "68K",
    duration: "2h 05m",
    certificate: "R",
    format: ["2D", "Dolby Atmos"],
    poster: "from-cyan-700 via-slate-800 to-zinc-950",
    tagline: "Trust no signal.",
  },
  {
    id: 4,
    title: "Monsoon Echoes",
    genre: "Drama / Romance",
    language: "Sinhala / English",
    rating: "8.9",
    votes: "34K",
    duration: "1h 56m",
    certificate: "U",
    format: ["2D"],
    poster: "from-emerald-700 via-teal-900 to-neutral-950",
    tagline: "Some memories return with the rain.",
  },
];

const THEATERS: Theater[] = [
  {
    id: "t1",
    name: "Scope Cinemas - Colombo City Centre",
    amenities: ["M-Ticket", "Dolby Atmos", "Food & Bev"],
    timings: ["10:30 AM", "01:45 PM", "05:15 PM", "08:45 PM"],
  },
  {
    id: "t2",
    name: "PVR Cinemas - One Galle Face",
    amenities: ["M-Ticket", "IMAX", "Recliner"],
    timings: ["11:00 AM", "02:30 PM", "06:00 PM", "09:30 PM"],
  },
  {
    id: "t3",
    name: "Savoy Premier - Wellawatte",
    amenities: ["M-Ticket", "3D", "Parking"],
    timings: ["12:15 PM", "03:45 PM", "07:15 PM"],
  },
];

const SEAT_ROWS: SeatRow[] = [
  { row: "A", tier: "Platinum", price: 2800, seats: 10 },
  { row: "B", tier: "Platinum", price: 2800, seats: 10 },
  { row: "C", tier: "Gold", price: 1800, seats: 10 },
  { row: "D", tier: "Gold", price: 1800, seats: 10 },
  { row: "E", tier: "Gold", price: 1800, seats: 10 },
  { row: "F", tier: "Silver", price: 1200, seats: 10 },
  { row: "G", tier: "Silver", price: 1200, seats: 10 },
];

// Simulated already-booked seats
const BOOKED_SEATS = new Set<string>([
  "A3",
  "A4",
  "B6",
  "C5",
  "C6",
  "D2",
  "D8",
  "F4",
  "F5",
]);

export default function Home() {
  const [selectedCity, setSelectedCity] = useState<string>("Colombo");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedMovie, setSelectedMovie] = useState<Movie>(MOVIES[0]);
  const [selectedFormat, setSelectedFormat] = useState<string>(
    MOVIES[0].format[0]
  );
  const [selectedTheater, setSelectedTheater] = useState<Theater>(THEATERS[0]);
  const [selectedTime, setSelectedTime] = useState<string>(
    THEATERS[0].timings[1]
  );
  const [selectedSeats, setSelectedSeats] = useState<SelectedSeat[]>([]);
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);

  const filteredMovies = useMemo<Movie[]>(() => {
    const query = searchQuery.toLowerCase();
    return MOVIES.filter(
      (m) =>
        m.title.toLowerCase().includes(query) ||
        m.genre.toLowerCase().includes(query) ||
        m.language.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleSelectMovie = (movie: Movie): void => {
    setSelectedMovie(movie);
    setSelectedFormat(movie.format[0]);
    setSelectedSeats([]);
    setIsConfirmed(false);
  };

  const toggleSeat = (
    seatId: string,
    price: number,
    tier: SeatRow["tier"]
  ): void => {
    if (BOOKED_SEATS.has(seatId)) return;
    setIsConfirmed(false);
    setSelectedSeats((prev) => {
      const exists = prev.find((s) => s.id === seatId);
      if (exists) return prev.filter((s) => s.id !== seatId);
      if (prev.length >= 8) return prev; // Max 8 seats per booking
      return [...prev, { id: seatId, price, tier }];
    });
  };

  const subtotal: number = selectedSeats.reduce((sum, s) => sum + s.price, 0);
  const convenienceFee: number =
    selectedSeats.length > 0 ? selectedSeats.length * 150 : 0;
  const grandTotal: number = subtotal + convenienceFee;

  const handleBookNow = (): void => {
    if (selectedSeats.length === 0) return;
    setIsConfirmed(true);
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900">
      {/* Top Navbar (BookMyShow Style) */}
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5">
              <span className="text-2xl font-extrabold tracking-tight text-zinc-900">
                book
                <span className="rounded bg-rose-600 px-1.5 py-0.5 text-white">
                  my
                </span>
                show
              </span>
            </div>

            <div className="hidden md:block">
              <input
                type="text"
                value={searchQuery}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setSearchQuery(e.target.value)
                }
                placeholder="Search for Movies, Genres, Languages..."
                className="w-80 rounded-lg border border-zinc-300 bg-zinc-50 px-3.5 py-2 text-sm outline-none transition focus:border-rose-500 focus:bg-white focus:ring-2 focus:ring-rose-100"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={selectedCity}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                setSelectedCity(e.target.value)
              }
              className="cursor-pointer rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 outline-none hover:border-zinc-300"
            >
              {CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="rounded-md bg-rose-600 px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-rose-700"
            >
              Sign In
            </button>
          </div>
        </div>

        {/* Sub-nav */}
        <div className="border-t border-zinc-100 bg-zinc-900 text-zinc-300">
          <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-4 py-2 text-xs font-medium sm:px-6 sm:text-sm">
            <span className="cursor-pointer text-white">Movies</span>
            <span className="cursor-pointer hover:text-white">Stream</span>
            <span className="cursor-pointer hover:text-white">Events</span>
            <span className="cursor-pointer hover:text-white">Plays</span>
            <span className="cursor-pointer hover:text-white">Sports</span>
            <span className="ml-auto hidden text-zinc-400 sm:inline">
              Showing in <strong className="text-white">{selectedCity}</strong>
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6">
        {/* Section 1: Now Showing Movies */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
              Recommended Movies
            </h2>
            <span className="text-xs font-medium text-zinc-500">
              Click a movie to book tickets
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredMovies.map((movie) => {
              const isSelected = selectedMovie.id === movie.id;
              return (
                <button
                  type="button"
                  key={movie.id}
                  onClick={() => handleSelectMovie(movie)}
                  className={`group flex flex-col overflow-hidden rounded-xl border text-left transition ${isSelected
                      ? "border-rose-500 shadow-lg ring-2 ring-rose-500/30"
                      : "border-zinc-200 bg-white hover:shadow-md"
                    }`}
                >
                  {/* Stylized Poster Card */}
                  <div
                    className={`relative flex h-64 w-full flex-col justify-end bg-gradient-to-br ${movie.poster} p-4 text-white`}
                  >
                    <span className="absolute right-3 top-3 rounded bg-black/50 px-2 py-0.5 text-[11px] font-semibold backdrop-blur-sm">
                      {movie.certificate}
                    </span>
                    {isSelected && (
                      <span className="absolute left-3 top-3 rounded bg-rose-600 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide">
                        Selected
                      </span>
                    )}
                    <p className="text-xs italic text-white/75">
                      {movie.tagline}
                    </p>
                    <h3 className="mt-1 text-xl font-extrabold leading-tight">
                      {movie.title}
                    </h3>
                    <div className="mt-3 flex items-center justify-between rounded-lg bg-black/60 px-2.5 py-1.5 text-xs backdrop-blur-sm">
                      <span className="font-semibold text-amber-400">
                        ★ {movie.rating}/10
                      </span>
                      <span className="text-zinc-300">{movie.votes} Votes</span>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="flex flex-1 flex-col justify-between bg-white p-3.5">
                    <div>
                      <p className="text-sm font-semibold text-zinc-900">
                        {movie.genre}
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-500">
                        {movie.language} • {movie.duration}
                      </p>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {movie.format.map((fmt) => (
                        <span
                          key={fmt}
                          className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-600"
                        >
                          {fmt}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Section 2: Showtimes + Seat Selection + Booking Summary */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left 2 Columns: Theater/Time & Seat Map */}
          <div className="space-y-6 lg:col-span-2">
            {/* Selected Movie Banner */}
            <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-zinc-900">
                    {selectedMovie.title}
                  </h2>
                  <p className="mt-1 text-sm text-zinc-500">
                    {selectedMovie.genre} • {selectedMovie.duration} •{" "}
                    {selectedMovie.language}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {selectedMovie.format.map((fmt) => (
                    <button
                      type="button"
                      key={fmt}
                      onClick={() => setSelectedFormat(fmt)}
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${selectedFormat === fmt
                          ? "bg-rose-600 text-white"
                          : "border border-zinc-300 bg-white text-zinc-700 hover:border-rose-400"
                        }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Theater & Showtime Picker */}
              <div className="mt-5 space-y-3 border-t border-zinc-100 pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Select Theater & Showtime ({selectedCity})
                </p>
                {THEATERS.map((theater) => (
                  <div
                    key={theater.id}
                    className="flex flex-col justify-between gap-3 rounded-lg border border-zinc-100 bg-zinc-50/70 p-3.5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-sm font-semibold text-zinc-900">
                        {theater.name}
                      </p>
                      <p className="mt-0.5 text-xs text-emerald-600">
                        {theater.amenities.join(" • ")}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {theater.timings.map((time) => {
                        const active =
                          selectedTheater.id === theater.id &&
                          selectedTime === time;
                        return (
                          <button
                            type="button"
                            key={time}
                            onClick={() => {
                              setSelectedTheater(theater);
                              setSelectedTime(time);
                              setSelectedSeats([]);
                              setIsConfirmed(false);
                            }}
                            className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition ${active
                                ? "border-emerald-600 bg-emerald-600 text-white"
                                : "border-emerald-500/60 bg-white text-emerald-700 hover:bg-emerald-50"
                              }`}
                          >
                            {time}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Seat Map */}
            <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-bold">Select Your Seats</h3>
                <div className="flex items-center gap-4 text-xs text-zinc-600">
                  <span className="flex items-center gap-1.5">
                    <span className="h-3.5 w-3.5 rounded-sm border border-emerald-500 bg-white" />
                    Available
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-3.5 w-3.5 rounded-sm bg-emerald-600" />
                    Selected
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-3.5 w-3.5 rounded-sm bg-zinc-300" />
                    Sold
                  </span>
                </div>
              </div>

              {/* Screen Curve */}
              <div className="mx-auto mb-8 max-w-md text-center">
                <div className="h-2 w-full rounded-t-full bg-gradient-to-b from-sky-300 to-sky-100 shadow-inner" />
                <p className="mt-1.5 text-[11px] font-medium uppercase tracking-widest text-zinc-400">
                  All eyes this way please (Screen)
                </p>
              </div>

              {/* Seat Rows */}
              <div className="overflow-x-auto pb-2">
                <div className="mx-auto flex min-w-[440px] max-w-lg flex-col gap-2.5">
                  {SEAT_ROWS.map((rowObj, idx) => {
                    const showTierHeader =
                      idx === 0 || SEAT_ROWS[idx - 1].tier !== rowObj.tier;
                    return (
                      <React.Fragment key={rowObj.row}>
                        {showTierHeader && (
                          <div className="mt-2 border-b border-zinc-100 pb-1 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
                            {rowObj.tier} — LKR {rowObj.price.toLocaleString()}
                          </div>
                        )}
                        <div className="flex items-center justify-center gap-2">
                          <span className="w-5 text-xs font-bold text-zinc-400">
                            {rowObj.row}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {Array.from({ length: rowObj.seats }, (_, i) => {
                              const seatNum = i + 1;
                              const seatId = `${rowObj.row}${seatNum}`;
                              const isBooked = BOOKED_SEATS.has(seatId);
                              const isSelected = selectedSeats.some(
                                (s) => s.id === seatId
                              );
                              return (
                                <button
                                  type="button"
                                  key={seatId}
                                  disabled={isBooked}
                                  onClick={() =>
                                    toggleSeat(
                                      seatId,
                                      rowObj.price,
                                      rowObj.tier
                                    )
                                  }
                                  title={`${seatId} (${rowObj.tier}) - LKR ${rowObj.price}`}
                                  className={`flex h-7 w-7 items-center justify-center rounded-sm border text-[11px] font-semibold transition ${isBooked
                                      ? "cursor-not-allowed border-zinc-300 bg-zinc-200 text-zinc-400"
                                      : isSelected
                                        ? "border-emerald-700 bg-emerald-600 text-white shadow-sm"
                                        : "border-emerald-500 bg-white text-emerald-700 hover:bg-emerald-50"
                                    } ${i === 4 ? "mr-4" : ""}`}
                                >
                                  {seatNum}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
              <p className="mt-4 text-center text-xs text-zinc-400">
                Maximum 8 seats per booking.
              </p>
            </div>
          </div>

          {/* Right Column: Booking Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
              <h3 className="border-b border-dashed border-zinc-200 pb-3 text-base font-bold uppercase tracking-wider text-rose-600">
                Booking Summary
              </h3>

              <div className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between gap-2">
                  <span className="text-zinc-500">Movie</span>
                  <span className="text-right font-semibold text-zinc-900">
                    {selectedMovie.title} ({selectedFormat})
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-zinc-500">Cinema</span>
                  <span className="text-right font-medium text-zinc-800">
                    {selectedTheater.name}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-zinc-500">Showtime</span>
                  <span className="font-medium text-zinc-800">
                    Today, {selectedTime}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-zinc-500">Seats</span>
                  <span className="text-right font-semibold text-zinc-900">
                    {selectedSeats.length > 0
                      ? selectedSeats.map((s) => s.id).join(", ")
                      : "None selected"}
                  </span>
                </div>
              </div>

              <div className="my-4 space-y-2 border-y border-dashed border-zinc-200 py-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-500">
                    Tickets ({selectedSeats.length})
                  </span>
                  <span className="font-medium">
                    LKR {subtotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Convenience Fee</span>
                  <span className="font-medium">
                    LKR {convenienceFee.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-base font-bold">
                <span>Amount Payable</span>
                <span className="text-lg text-zinc-900">
                  LKR {grandTotal.toLocaleString()}
                </span>
              </div>

              <button
                type="button"
                onClick={handleBookNow}
                disabled={selectedSeats.length === 0}
                className="mt-5 w-full rounded-lg bg-rose-600 py-3 text-sm font-bold text-white shadow transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:bg-zinc-300"
              >
                {selectedSeats.length === 0
                  ? "Select Seats to Proceed"
                  : `Proceed to Pay • LKR ${grandTotal.toLocaleString()}`}
              </button>

              {isConfirmed && (
                <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-900">
                  <p className="font-bold">🎟 Booking Confirmed!</p>
                  <p className="mt-1 text-xs text-emerald-800">
                    Your {selectedSeats.length} ticket(s) for{" "}
                    <strong>{selectedMovie.title}</strong> (
                    {selectedSeats.map((s) => s.id).join(", ")}) at{" "}
                    {selectedTime} have been reserved.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}