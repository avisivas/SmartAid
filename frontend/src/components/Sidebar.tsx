import {
  LayoutDashboard,
  Users,
  HeartHandshake,
  MapPin,
  Search,
} from "lucide-react";

// 1. Memperbarui tipe state menu menjadi 3 pilihan sesuai konsep baru
interface SidebarProps {
  activeMenu: "cek_cepat" | "analisis" | "database";
  setActiveMenu: (menu: "cek_cepat" | "analisis" | "database") => void;
}

export default function Sidebar({
  activeMenu,
  setActiveMenu,
}: SidebarProps) {
  return (
    <aside className="w-72 bg-[#032B36] text-white flex flex-col justify-between shadow-xl h-screen shrink-0">

      <div className="p-6">
        {/* LOGO SMARTAID */}
        <div className="flex items-center gap-4 mb-10">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-600 flex items-center justify-center">
            <HeartHandshake />
          </div>

          <div>
            <h2 className="font-black text-2xl">SmartAid</h2>
            <p className="text-xs text-slate-300">PKH Balapulang</p>
          </div>
        </div>

        {/* DAFTAR MENU NAVIGASI */}
        <div className="space-y-3">
          
          {/* MENU 1: CEK CEPAT WARGA */}
          <button
            onClick={() => setActiveMenu("cek_cepat")}
            className={`w-full flex items-center gap-3 p-4 rounded-2xl transition font-semibold text-sm ${
              activeMenu === "cek_cepat"
                ? "bg-gradient-to-r from-teal-500 to-cyan-600 shadow-md shadow-teal-500/10"
                : "hover:bg-slate-700/40 text-slate-300 hover:text-white"
            }`}
          >
            <Search size={20} />
            Cek Cepat Warga
          </button>

          {/* MENU 2: ANALISIS KELAYAKAN */}
          <button
            onClick={() => setActiveMenu("analisis")}
            className={`w-full flex items-center gap-3 p-4 rounded-2xl transition font-semibold text-sm ${
              activeMenu === "analisis"
                ? "bg-gradient-to-r from-teal-500 to-cyan-600 shadow-md shadow-teal-500/10"
                : "hover:bg-slate-700/40 text-slate-300 hover:text-white"
            }`}
          >
            <LayoutDashboard size={20} />
            Analisis Kelayakan
          </button>

          {/* MENU 3: DATABASE KECAMATAN */}
          <button
            onClick={() => setActiveMenu("database")}
            className={`w-full flex items-center gap-3 p-4 rounded-2xl transition font-semibold text-sm ${
              activeMenu === "database"
                ? "bg-gradient-to-r from-teal-500 to-cyan-600 shadow-md shadow-teal-500/10"
                : "hover:bg-slate-700/40 text-slate-300 hover:text-white"
            }`}
          >
            <Users size={20} />
            Database Balapulang
          </button>

        </div>
      </div>

      {/* FOOTER WIDGET INFO WILAYAH */}
      <div className="p-6">
        <div className="bg-slate-800/40 rounded-2xl p-4 flex gap-3 items-center border border-slate-700/20">
          <MapPin className="text-teal-400" />
          <div>
            <p className="font-semibold text-sm">Kec. Balapulang</p>
            <p className="text-xs text-slate-400">Sistem Analisis PKH</p>
          </div>
        </div>
      </div>

    </aside>
  );
}