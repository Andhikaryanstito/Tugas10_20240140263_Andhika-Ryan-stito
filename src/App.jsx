import { useState } from 'react';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  return (
    <>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }

        @keyframes floatReverse {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(20px) rotate(-5deg); }
        }

        @keyframes slideUp {
          0% { opacity: 0; transform: translateY(50px) scale(0.95); }
          100% { opacity: 1; transform: translateY(0px) scale(1); }
        }

        @keyframes popIn {
          0% { opacity: 0; transform: scale(0.8); }
          100% { opacity: 1; transform: scale(1); }
        }

        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-reverse {
          animation: floatReverse 7s ease-in-out infinite;
        }

        .animate-slide-up {
          animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .animate-pop-in {
          animation: popIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }

        .bg-animated-gradient {
          background-size: 200% 200%;
          animation: gradientMove 5s ease infinite;
        }
      `}</style>

      <div className="min-h-screen relative overflow-hidden bg-[#060213] text-white font-sans selection:bg-fuchsia-500/30">

        {/* Background */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-fuchsia-600/30 blur-[130px] rounded-full animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-500/30 blur-[130px] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-[40%] left-[30%] w-[40%] h-[40%] bg-amber-500/20 blur-[150px] rounded-full animate-float"></div>
        </div>

        <div className="relative z-10 min-h-screen p-4 lg:p-8 flex items-center justify-center">

          {!isLoggedIn ? (

            /* LOGIN */
            <div className="w-full max-w-lg relative animate-slide-up">

              <div className="absolute -top-12 -left-10 w-24 h-24 bg-gradient-to-tr from-fuchsia-500 to-rose-500 rounded-2xl blur-[2px] opacity-80 animate-float shadow-[0_0_30px_rgba(217,70,239,0.5)] flex items-center justify-center rotate-12 z-20">
                <span className="text-4xl">🎓</span>
              </div>

              <div className="absolute -bottom-10 -right-8 w-20 h-20 bg-gradient-to-tr from-cyan-400 to-blue-600 rounded-full blur-[1px] opacity-80 animate-float-reverse shadow-[0_0_30px_rgba(34,211,238,0.5)] z-20"></div>

              <div className="absolute -inset-1 bg-animated-gradient bg-gradient-to-r from-fuchsia-600 via-cyan-500 to-amber-500 rounded-[2.5rem] blur-lg opacity-40"></div>

              <form
                onSubmit={handleLogin}
                className="relative backdrop-blur-3xl bg-[#0b041c]/60 p-10 rounded-[2rem] border border-white/20 shadow-2xl overflow-hidden"
              >

                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>

                <div className="text-center mb-10">
                  <h2 className="text-5xl font-black text-transparent bg-clip-text bg-animated-gradient bg-gradient-to-r from-amber-300 via-rose-400 to-fuchsia-500 pb-2">
                    Informatics UMY
                  </h2>

                  <p className="text-white/60 mt-2 text-xs tracking-[0.3em] uppercase">
                    Academic Information System
                  </p>
                </div>

                <div className="space-y-6">

                  <div className="relative group">
                    <label className="block text-cyan-300/80 text-[10px] font-bold mb-2 uppercase tracking-[0.2em] ml-2">
                      Student Email
                    </label>

                    <input
                      type="email"
                      required
                      placeholder="andhikaryan@umy.ac.id"
                      className="w-full px-6 py-4 bg-white/[0.03] border border-white/10 rounded-2xl text-white placeholder-white/20 focus:outline-none focus:border-cyan-400 focus:bg-cyan-900/20 focus:ring-4 focus:ring-cyan-500/20 transition-all duration-300"
                    />
                  </div>

                  <div className="relative group">
                    <label className="block text-fuchsia-300/80 text-[10px] font-bold mb-2 uppercase tracking-[0.2em] ml-2">
                      Student Password
                    </label>

                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      className="w-full px-6 py-4 bg-white/[0.03] border border-white/10 rounded-2xl text-white placeholder-white/20 focus:outline-none focus:border-fuchsia-400 focus:bg-fuchsia-900/20 focus:ring-4 focus:ring-fuchsia-500/20 transition-all duration-300"
                    />
                  </div>

                </div>

                <button
                  type="submit"
                  className="w-full mt-10 bg-animated-gradient bg-gradient-to-r from-fuchsia-600 via-rose-500 to-amber-500 text-white font-extrabold py-4 rounded-2xl hover:shadow-[0_0_40px_rgba(244,63,94,0.6)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 border border-white/20"
                >
                  Enter Academic Portal →
                </button>

              </form>
            </div>

          ) : (

            /* DASHBOARD */
            <div className="w-full max-w-7xl backdrop-blur-3xl bg-[#0b041c]/50 border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col min-h-[85vh] animate-slide-up">

              {/* HEADER */}
              <header className="px-10 py-6 border-b border-white/10 flex justify-between items-center bg-white/[0.02]">

                <div className="flex items-center gap-5">

                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-fuchsia-500 rounded-full blur animate-pulse"></div>

                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&h=256&q=80"
                      alt="User Avatar"
                      className="relative w-14 h-14 rounded-full border-2 border-white/50 object-cover"
                    />
                  </div>

                  <div>
                    <h1 className="text-3xl font-black bg-clip-text text-transparent bg-animated-gradient bg-gradient-to-r from-cyan-300 via-emerald-300 to-amber-300">
                      Welcome, Andhika Ryan Stito
                    </h1>

                    <p className="text-white/50 text-xs tracking-widest uppercase mt-1">
                      Informatics Student • Class D
                    </p>
                  </div>

                </div>

                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="px-8 py-3 rounded-2xl bg-white/5 border border-white/10 text-sm font-bold hover:bg-rose-500/20 hover:border-rose-500/50 hover:text-rose-300 hover:shadow-[0_0_20px_rgba(244,63,94,0.4)] transition-all duration-300"
                >
                  Sign Out
                </button>

              </header>

              {/* CONTENT */}
              <div className="p-10 flex-1 flex flex-col gap-10">

                {/* STAT */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                  {[
                    {
                      label: 'Current GPA',
                      value: '3.89',
                      icon: '📘',
                      color: 'from-amber-400 to-rose-500',
                      shadow: 'shadow-rose-500/20',
                      delay: '0s'
                    },

                    {
                      label: 'Credits Completed',
                      value: '84 SKS',
                      icon: '🎓',
                      color: 'from-cyan-400 to-blue-600',
                      shadow: 'shadow-blue-500/20',
                      delay: '0.1s'
                    },

                    {
                      label: 'Attendance Rate',
                      value: '96%',
                      icon: '📅',
                      color: 'from-emerald-400 to-cyan-500',
                      shadow: 'shadow-emerald-500/20',
                      delay: '0.2s'
                    }

                  ].map((stat, i) => (

                    <div
                      key={i}
                      className={`animate-pop-in relative p-8 rounded-[2rem] bg-white/[0.03] border border-white/10 group transition-all duration-500 hover:-translate-y-3 hover:bg-white/[0.06] hover:shadow-2xl ${stat.shadow} overflow-hidden`}
                      style={{ animationDelay: stat.delay }}
                    >

                      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} rounded-bl-[100px] opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>

                      <span className="text-4xl mb-4 block drop-shadow-lg">
                        {stat.icon}
                      </span>

                      <p className="text-white/50 text-xs font-bold uppercase tracking-[0.2em] mb-2">
                        {stat.label}
                      </p>

                      <h3 className="text-5xl font-black text-white">
                        {stat.value}
                      </h3>

                    </div>

                  ))}

                </div>

                {/* TABLE */}
                <div
                  className="flex-1 rounded-[2rem] bg-white/[0.02] border border-white/10 p-8 animate-pop-in"
                  style={{ animationDelay: '0.3s' }}
                >

                  <div className="flex justify-between items-center mb-8">
                    <h3 className="text-2xl font-bold text-white">
                      Current Semester Courses
                    </h3>
                  </div>

                  <div className="overflow-x-auto">

                    <table className="w-full text-left">

                      <thead>
                        <tr className="text-white/40 text-xs uppercase tracking-[0.2em] border-b border-white/10">
                          <th className="pb-4 font-bold">Course Name</th>
                          <th className="pb-4 font-bold">Lecturer</th>
                          <th className="pb-4 font-bold">Class Status</th>
                          <th className="pb-4 font-bold text-right">Schedule</th>
                        </tr>
                      </thead>

                      <tbody className="text-sm">

                        {[
                          {
                            name: 'Database Systems',
                            cat: 'Mr. Ahmad Fauzi, M.Cs',
                            status: 'Active',
                            badge: 'bg-emerald-500 text-white shadow-[0_0_10px_rgba(16,185,129,0.5)]',
                            eng: 'Mon • 08:00'
                          },

                          {
                            name: 'Computer Networks',
                            cat: 'Mrs. Dinda Pratiwi, M.Kom',
                            status: 'Ongoing',
                            badge: 'bg-cyan-500 text-white shadow-[0_0_10px_rgba(6,182,212,0.5)]',
                            eng: 'Tue • 13:00'
                          },

                          {
                            name: 'Artificial Intelligence',
                            cat: 'Mr. Rizky Hidayat, M.T',
                            status: 'Upcoming',
                            badge: 'bg-amber-500 text-white shadow-[0_0_10px_rgba(245,158,11,0.5)]',
                            eng: 'Fri • 09:30'
                          }

                        ].map((row, i) => (

                          <tr
                            key={i}
                            className="border-b border-white/[0.03] hover:bg-white/[0.05] transition-colors cursor-pointer group"
                          >

                            <td className="py-6 font-bold text-white/90 group-hover:text-fuchsia-300 transition-colors text-lg">
                              {row.name}
                            </td>

                            <td className="py-6 text-white/50">
                              {row.cat}
                            </td>

                            <td className="py-6">
                              <span className={`px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase ${row.badge}`}>
                                {row.status}
                              </span>
                            </td>

                            <td className="py-6 text-right font-mono font-bold text-cyan-300">
                              {row.eng}
                            </td>

                          </tr>

                        ))}

                      </tbody>

                    </table>

                  </div>

                </div>

              </div>

            </div>

          )}

        </div>
      </div>
    </>
  );
}