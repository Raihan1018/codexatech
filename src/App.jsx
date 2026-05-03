import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { FiCode, FiChevronRight } from "react-icons/fi";
import logo from "./assets/logo.jpeg";

const App = () => {
  const [email, setEmail] = useState("");

  // Get or set target date (10 days persistent)
  const getTargetDate = () => {
    const savedDate = localStorage.getItem("launchDate");

    if (savedDate) {
      return parseInt(savedDate);
    } else {
      const newDate = new Date().getTime() + 10 * 24 * 60 * 60 * 1000; // 10 days
      localStorage.setItem("launchDate", newDate);
      return newDate;
    }
  };

  const [targetDate] = useState(getTargetDate);

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    min: 0,
    sec: 0,
  });

  const format = (num) => String(num).padStart(2, "0");

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance <= 0) {
        return { days: 0, hours: 0, min: 0, sec: 0 };
      }

      return {
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        ),
        min: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        sec: Math.floor((distance % (1000 * 60)) / 1000),
      };
    };

    setTimeLeft(calculateTime());

    const timer = setInterval(() => {
      setTimeLeft(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    Swal.fire({
      title: "Systems Integrated!",
      text: `Access credentials sent to ${email} upon launch.`,
      icon: "success",
      background: "#111827",
      color: "#F3F4F6",
      confirmButtonColor: "#3B82F6",
      customClass: {
        popup: "border border-blue-500/20 shadow-2xl rounded-2xl",
      },
    });
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-[#030712] text-white flex flex-col items-center justify-center relative overflow-hidden font-sans">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full animate-pulse delay-700" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      <div className="z-10 w-full max-w-5xl px-6 py-12 flex flex-col items-center">
        {/* Branding Badge with Logo */}

        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter bg-gradient-to-r from-white via-blue-100 to-blue-400 bg-clip-text text-transparent text-center">
          CODEXATECH
        </h1>

        <p className="max-w-xl text-center text-slate-400 text-lg md:text-xl mb-12 leading-relaxed">
          We are harvesting the future of digital architecture. Our full-stack
          ecosystem is currently under deployment.
        </p>

        {/* ✅ COUNTDOWN */}
        <div className="grid grid-flow-col gap-3 md:gap-5 text-center auto-cols-max mb-16">
          <div className="flex flex-col p-4 bg-white/5 border border-white/10 backdrop-blur-lg rounded-2xl min-w-[80px] md:min-w-[110px]">
            <span className="font-mono text-4xl md:text-6xl text-blue-400">
              {format(timeLeft.days)}
            </span>
            <span className="text-[10px] uppercase mt-2 text-slate-500 font-bold">
              days
            </span>
          </div>

          <div className="flex flex-col p-4 bg-white/5 border border-white/10 backdrop-blur-lg rounded-2xl min-w-[80px] md:min-w-[110px]">
            <span className="font-mono text-4xl md:text-6xl text-blue-400">
              {format(timeLeft.hours)}
            </span>
            <span className="text-[10px] uppercase mt-2 text-slate-500 font-bold">
              hours
            </span>
          </div>

          <div className="flex flex-col p-4 bg-white/5 border border-white/10 backdrop-blur-lg rounded-2xl min-w-[80px] md:min-w-[110px]">
            <span className="font-mono text-4xl md:text-6xl text-blue-400">
              {format(timeLeft.min)}
            </span>
            <span className="text-[10px] uppercase mt-2 text-slate-500 font-bold">
              min
            </span>
          </div>

          <div className="flex flex-col p-4 bg-white/5 border border-white/10 backdrop-blur-lg rounded-2xl min-w-[80px] md:min-w-[110px]">
            <span className="font-mono text-4xl md:text-6xl text-blue-400">
              {format(timeLeft.sec)}
            </span>
            <span className="text-[10px] uppercase mt-2 text-slate-500 font-bold">
              sec
            </span>
          </div>
        </div>

        {/* Form */}
        <div className="w-full max-w-md relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>

          <form
            onSubmit={handleSubscribe}
            className="relative flex flex-col md:flex-row gap-2 bg-slate-900 p-2 rounded-2xl border border-white/10 shadow-2xl"
          >
            <input
              type="email"
              required
              placeholder="developer@codexatech.com"
              className="bg-transparent flex-1 px-4 py-3 text-white focus:outline-none placeholder:text-slate-600"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button className="bg-blue-600 hover:bg-blue-500 rounded-xl px-6 py-3 flex items-center gap-2 transition-colors">
              Get Early Access
              <FiChevronRight />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default App;
