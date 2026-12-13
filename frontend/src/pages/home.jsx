
import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/header.jsx";
import Footer from "../components/footer.jsx";

import {
  CalendarDays,
  Clock,
  Users,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Menu,
  X,
} from "lucide-react";

export default function Home() {

  // ========================================
  // STATE MANAGEMENT
  // ========================================

  const [mobileMenu, setMobileMenu] = useState(false);

  // ========================================
  // NAVIGATION FUNCTIONS
  // ========================================

  const toggleMobileMenu = () => {
    setMobileMenu((previous) => !previous);
  };

  const closeMobileMenu = () => {
    setMobileMenu(false);
  };

  // ========================================
  // FEATURE DATA
  // ========================================

  const features = [
    {
      id: 1,
      icon: <CalendarDays size={26} />,
      title: "Easy Booking",
      description:
        "Create and manage interview and meeting bookings with a simple and user-friendly interface.",
    },
    {
      id: 2,
      icon: <Clock size={26} />,
      title: "Time Management",
      description:
        "Select dates and time slots easily while keeping your schedule organized.",
    },
    {
      id: 3,
      icon: <ShieldCheck size={26} />,
      title: "Conflict Prevention",
      description:
        "Prevent overlapping appointments and maintain a reliable shared schedule.",
    },
  ];

  // ========================================
  // ABOUT INFORMATION
  // ========================================

  const aboutItems = [
    {
      id: 1,
      icon: <CalendarDays size={30} />,
      title: "Scheduling",
      description: "Organized appointments",
      color: "text-indigo-600",
    },
    {
      id: 2,
      icon: <Clock size={30} />,
      title: "Time Slots",
      description: "Better time management",
      color: "text-teal-600",
    },
    {
      id: 3,
      icon: <Users size={30} />,
      title: "Shared System",
      description: "One shared schedule",
      color: "text-purple-600",
    },
    {
      id: 4,
      icon: <ShieldCheck size={30} />,
      title: "Reliable",
      description: "Fewer booking conflicts",
      color: "text-green-600",
    },
  ];

  // ========================================
  // REUSABLE FEATURE CARD
  // ========================================

  const FeatureCard = ({ icon, title, description }) => (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
        {icon}
      </div>

      <h3 className="text-xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-slate-500">
        {description}
      </p>

    </div>
  );

  // ========================================
  // MAIN UI
  // ========================================

  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* HEADER */}
      <Header/>
      

      <main>

        {/* HERO SECTION */}
        <section id="home" className="scroll-mt-20 relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900">

          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="absolute -bottom-40 left-10 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-2 md:py-32">

            <div>

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-2 text-sm text-indigo-200">
                <span className="h-2 w-2 rounded-full bg-green-400" />
                Simple. Smart. Organized.
              </div>

              <h2 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
                Smart Scheduling System
                <span className="block text-indigo-300">
                  Simplify your schedule.
                </span>
              </h2>

              <p className="mt-7 max-w-xl text-lg leading-8 text-indigo-100/80">
                A smarter way to organize interviews and meetings.
                Book available time slots, avoid scheduling conflicts,
                and manage your appointments in one convenient place.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">

                <Link
                  to="/signup"
                  onClick={closeMobileMenu}
                  className="flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-semibold text-indigo-900 shadow-xl transition hover:bg-indigo-50"
                >
                  Get Started
                  <ArrowRight size={19} />
                </Link>

                <a
                  href="#features"
                  className="rounded-xl border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  Explore Features
                </a>

              </div>

              <div className="mt-10 flex flex-wrap gap-6 text-sm text-indigo-100/80">

                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-green-400" />
                  Easy to use
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-green-400" />
                  Shared scheduling
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-green-400" />
                  Organized bookings
                </span>

              </div>
            </div>

            {/* HERO ILLUSTRATION */}
            <div className="relative">

              <div className="rounded-3xl border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-xl md:p-8">

                <div className="rounded-2xl bg-white p-6 shadow-xl">

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-500">
                        Welcome to
                      </p>
                      <h3 className="mt-1 text-2xl font-bold text-slate-900">
                        Smart Scheduling System
                      </h3>
                    </div>

                    <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
                      <CalendarDays size={27} />
                    </div>
                  </div>

                  <div className="mt-8 space-y-4">

                    <div className="flex items-center gap-4 rounded-xl bg-indigo-50 p-4">
                      <div className="rounded-lg bg-indigo-600 p-3 text-white">
                        <CalendarDays size={22} />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">
                          Easy Booking
                        </p>
                        <p className="text-sm text-slate-500">
                          Find and reserve available slots
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-xl bg-teal-50 p-4">
                      <div className="rounded-lg bg-teal-600 p-3 text-white">
                        <Clock size={22} />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">
                          Save Time
                        </p>
                        <p className="text-sm text-slate-500">
                          Keep your schedule organized
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-xl bg-purple-50 p-4">
                      <div className="rounded-lg bg-purple-600 p-3 text-white">
                        <ShieldCheck size={22} />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">
                          Conflict Prevention
                        </p>
                        <p className="text-sm text-slate-500">
                          Avoid overlapping bookings
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-5 rounded-2xl bg-white px-5 py-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-green-100 p-2 text-green-600">
                    <CheckCircle2 size={22} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      Stay Organized
                    </p>
                    <p className="text-xs text-slate-500">
                      Everything in one place
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section id="features" className="bg-slate-50 px-6 py-24">

          <div className="mx-auto max-w-7xl">

            <div className="mx-auto mb-14 max-w-2xl text-center">
              <p className="font-semibold uppercase tracking-widest text-indigo-600">
                Our Features
              </p>

              <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
                Everything you need for better scheduling
              </h2>

              <p className="mt-4 leading-7 text-slate-500">
                Manage your appointments with simple tools designed
                to make scheduling easier and more efficient.
              </p>
            </div>

            <div className="grid gap-7 md:grid-cols-3">
              {features.map((feature) => (
                <FeatureCard
                  key={feature.id}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>

          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="px-6 py-24">

          <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

            <div>
              <p className="font-semibold uppercase tracking-widest text-indigo-600">
                About Smart Scheduling System
              </p>

              <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
                Make scheduling simple and stress-free.
              </h2>

              <p className="mt-6 leading-8 text-slate-500">
                Smart Scheduling System helps users organize interviews
                and meetings through
                one shared schedule. It makes booking easier and helps
                prevent time conflicts.
              </p>

              <Link
                to="/signup"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-indigo-600 hover:text-indigo-800"
              >
                Join us today
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="rounded-3xl bg-indigo-50 p-10">
              <div className="grid grid-cols-2 gap-5">

                {aboutItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-white p-6 shadow-sm"
                  >
                    <div className={item.color}>
                      {item.icon}
                    </div>

                    <h3 className="mt-4 font-bold">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                      {item.description}
                    </p>
                  </div>
                ))}

              </div>
            </div>

          </div>
        </section>

       

      </main>

      {/* FOOTER */}
     <Footer/>

    </div>
  );
}
