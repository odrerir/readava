import { useEffect, useMemo, useState } from "react";
import { Analytics } from "@vercel/analytics/react";

import {
  BookOpen,
  Gauge,
  Timer,
  TrendingUp,
  Play,
  Pause,
  RotateCcw,
  Square,
} from "lucide-react";

export default function App() {
  const [pages, setPages] = useState("");

  // MANUAL TIME
  const [hours, setHours] = useState("");
  const [minutes, setMinutes] = useState("");

  // TIMER
  const [seconds, setSeconds] = useState(0);

  const [isRunning, setIsRunning] = useState(false);

  const [isFinished, setIsFinished] = useState(false);

  // armazena o tempo final quando o usuário aperta "Parar"
  const [finalSeconds, setFinalSeconds] = useState(null);

  // TIMER EFFECT
  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  // FORMAT STOPWATCH
  function formatStopwatchTime(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600);

    const minutes = Math.floor((totalSeconds % 3600) / 60);

    const seconds = totalSeconds % 60;

    return `${String(hours).padStart(2, "0")}:${String(
      minutes
    ).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  // FORMAT HUMAN TIME
  function formatTime(decimalHours) {
    if (!decimalHours || decimalHours <= 0) {
      return "0min";
    }

    const hours = Math.floor(decimalHours);

    const minutes = Math.round((decimalHours - hours) * 60);

    if (hours === 0) {
      return `${minutes}min`;
    }

    if (minutes === 0) {
      return `${hours}h`;
    }

    return `${hours}h ${minutes}min`;
  }

  // TOTAL HOURS
  const totalHours = useMemo(() => {
    // Use finalSeconds (tempo final) quando o usuário apertou "Parar"
    if (finalSeconds != null && finalSeconds > 0) {
      return finalSeconds / 3600;
    }

    // Caso contrário, use o tempo manual informado
    const h = Number(hours) || 0;

    const m = Number(minutes) || 0;

    return h + m / 60;
  }, [hours, minutes, finalSeconds]);

  // PAGES PER HOUR
  const pagesPerHour = useMemo(() => {
    if (!totalHours || !pages) return 0;

    return Number(pages) / totalHours;
  }, [pages, totalHours]);

  // MINUTES PER PAGE
  const minutesPerPage = useMemo(() => {
    const totalMinutes = totalHours * 60;

    if (!pages || !totalMinutes) return 0;

    return totalMinutes / Number(pages);
  }, [pages, totalHours]);

  // ESTIMATE
  const estimated100Pages = useMemo(() => {
    if (!pagesPerHour || pagesPerHour <= 0) return 0;

    return 100 / pagesPerHour;
  }, [pagesPerHour]);

  // BUTTONS
  function handleStart() {
    setIsRunning(true);

    setIsFinished(false);
    setFinalSeconds(null);
  }

  function handlePause() {
    setIsRunning(false);
  }

  function handleReset() {
    setSeconds(0);

    setIsRunning(false);

    setIsFinished(false);
    setFinalSeconds(null);
  }

  function handleStop() {
    setIsRunning(false);

    setIsFinished(true);
    setFinalSeconds(seconds);
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-5xl grid lg:grid-cols-2 gap-6">

        {/* LEFT */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

          {/* HEADER */}
          <div className="flex items-center gap-3 mb-8">
            <BookOpen className="w-8 h-8 text-orange-400" />

            <div>
              <h1 className="text-3xl font-bold">
                Readava
              </h1>

              <p className="text-zinc-400">
                Seu ritmo de leitura ⏱️

              </p>
            </div>
          </div>

          {/* PAGES */}
          <div className="mb-8">
            <label className="block mb-2 text-zinc-300">
              Quantas páginas você leu?
            </label>

            <input
              type="number"
              value={pages}
              onChange={(e) => setPages(e.target.value)}
              placeholder="Ex: 120"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-4 outline-none focus:border-orange-400"
            />
          </div>

          {/* MANUAL TIME */}
          <div className="mb-8">
            <label className="block mb-2 text-zinc-300">
              Tempo manual
            </label>

            <div className="grid grid-cols-2 gap-4">
              <input
                type="number"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                placeholder="Horas"
                className="bg-zinc-800 border border-zinc-700 rounded-xl p-4 outline-none focus:border-orange-400"
              />

              <input
                type="number"
                value={minutes}
                onChange={(e) => setMinutes(e.target.value)}
                placeholder="Minutos"
                className="bg-zinc-800 border border-zinc-700 rounded-xl p-4 outline-none focus:border-orange-400"
              />
            </div>
          </div>

          {/* TIMER */}
          <div className="bg-zinc-800 border border-zinc-700 rounded-2xl p-5">

            <div className="flex items-center justify-between mb-4">

              <div>
                <p className="text-zinc-400 text-sm">
                  Cronômetro
                </p>

                <h2 className="text-4xl font-bold tracking-wider">
                  {formatStopwatchTime(seconds)}
                </h2>
              </div>

              {/* BUTTONS: posicionados à direita do cronômetro */}
              <div className="flex items-center gap-3 ml-4">

                {/* START / CONTINUE */}
                {!isRunning && !isFinished && (
                  <button
                    onClick={handleStart}
                    title="Iniciar"
                    className="w-11 h-11 flex items-center justify-center rounded-full bg-green-500 hover:bg-green-600 transition"
                  >
                    <Play size={18} />
                  </button>
                )}

                {/* PAUSE */}
                {isRunning && (
                  <button
                    onClick={handlePause}
                    title="Pausar"
                    className="w-11 h-11 flex items-center justify-center rounded-full bg-yellow-500 hover:bg-yellow-600 transition"
                  >
                    <Pause size={18} />
                  </button>
                )}

                {/* RESET */}
                {seconds > 0 && (
                  <button
                    onClick={handleReset}
                    title="Resetar"
                    className="w-11 h-11 flex items-center justify-center rounded-full bg-zinc-700 hover:bg-zinc-600 transition"
                  >
                    <RotateCcw size={18} />
                  </button>
                )}

                {/* STOP */}
                {seconds > 0 && !isFinished && (
                  <button
                    onClick={handleStop}
                    title="Parar"
                    className="w-11 h-11 flex items-center justify-center rounded-full bg-red-500 hover:bg-red-600 transition"
                  >
                    <Square size={16} />
                  </button>
                )}
              </div>
            </div>

            {/* FINISHED */}
            {isFinished && (
              <p className="text-green-400 text-sm mt-2">
                Sessão encerrada ✔
              </p>
            )}
          </div>
        </div>

        {/* RIGHT */}
        <div className="grid gap-5">

          {/* SPEED */}
          <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-3xl p-6 shadow-xl">
            <div className="flex items-center justify-between">

              <div>
                <p className="opacity-80">
                  Velocidade média de leitura
                </p>

                <h2 className="text-4xl font-bold mt-2">
                  {pagesPerHour && pagesPerHour > 0
                    ? `${Math.round(pagesPerHour)} pág/h`
                    : "0 pág/h"}
                </h2>

                <p className="mt-2 opacity-90">
                  {minutesPerPage
                    ? `≈ ${minutesPerPage.toFixed(1)} min/pág`
                    : ""}
                </p>
              </div>

              <Gauge className="w-14 h-14 opacity-80" />
            </div>
          </div>

          {/* TOTAL TIME */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-zinc-400">
                  Tempo total
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  {formatTime(totalHours)}
                </h2>
              </div>

              <Timer className="w-12 h-12 text-blue-400" />
            </div>
          </div>

          {/* ESTIMATE */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-zinc-400">
                  Projeção para 100 páginas
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  {formatTime(estimated100Pages)}
                </h2>
              </div>

              <TrendingUp className="w-12 h-12 text-green-400" />
            </div>
          </div>

        </div>
      </div>
      <Analytics />
    </div>
  );
}