import { useState } from 'react';
import { Search, User, CreditCard, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';

interface Warga {
  nik: string;
  nama: string;
  pendapatan: number;
  desil: number;
  komponen: string[];
  status: 'LAYAK' | 'DIPERTIMBANGKAN' | 'TIDAK LAYAK';
}

interface CekCepatProps {
  dataWarga: Warga[];
}

export default function CekCepat({ dataWarga }: CekCepatProps) {
  const [nik, setNik] = useState('');
  const [nama, setNama] = useState('');
  const [hasil, setHasil] = useState<Warga | null | 'tidak_ada'>(null);

  const handleCek = (e: React.FormEvent) => {
    e.preventDefault();
    const ketemu = dataWarga.find(w => w.nik === nik);
    if (ketemu) {
      setHasil(ketemu);
    } else {
      setHasil('tidak_ada');
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 animate-fadeIn w-full px-4">
      {/* KARTU UTAMA */}
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-slate-100">
        
        {/* ICON & HEADER */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center mx-auto mb-3">
            <Search size={20} />
          </div>
          <h2 className="text-lg font-semibold text-slate-800">Cek Status Penerimaan Bansos</h2>
          <p className="text-xs text-slate-400 mt-1">
            Masukkan nama dan NIK warga untuk mencari data bantuan.
          </p>
        </div>

        {/* FORM PENCARIAN */}
        <form onSubmit={handleCek} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-600 block mb-1">Nama Lengkap Kepala Keluarga</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <User size={15} />
              </span>
              <input 
                type="text" required placeholder="Masukkan nama sesuai KTP" 
                value={nama} onChange={(e) => setNama(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-teal-500 focus:bg-white transition"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 block mb-1">Nomor Induk Kependudukan (NIK)</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <CreditCard size={15} />
              </span>
              {/* font-mono DI SINI SUDAH DIHAPUS */}
              <input 
                type="text" required maxLength={16} placeholder="Contoh: 332101xxxxxxxxxx" 
                value={nik} onChange={(e) => setNik(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-teal-500 focus:bg-white transition"
              />
            </div>
          </div>

          <button type="submit" className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-medium text-sm rounded-xl transition shadow-sm active:scale-[0.99] cursor-pointer">
            Cek Status Bansos
          </button>
        </form>

        {/* ================= AREA HASIL PENCARIAN ================= */}
        
        {/* JIKA DATA WARGA DITEMUKAN */}
        {hasil && hasil !== 'tidak_ada' && (
          <div className="mt-6 pt-5 border-t border-slate-100 animate-fadeIn space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                Data Ditemukan
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="text-slate-400 block mb-0.5">Nama Lengkap:</span>
                <span className="font-semibold text-slate-800">{hasil.nama}</span>
              </div>
              {/* font-mono DI SINI JUGA SUDAH DIHAPUS BIAR ANGKA NIK-NYA HALUS */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="text-slate-400 block mb-0.5">NIK KTP:</span>
                <span className="font-semibold text-slate-800">{hasil.nik}</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="text-slate-400 block mb-0.5">Status Ekonomi:</span>
                <span className="text-teal-700 font-semibold block mt-0.5">Desil {hasil.desil}</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="text-slate-400 block mb-0.5">Komponen Bansos:</span>
                <span className="font-medium text-slate-800 block mt-0.5 truncate">
                  {hasil.komponen.length > 0 ? hasil.komponen.join(', ') : '-'}
                </span>
              </div>
            </div>

            <div className={`p-3.5 rounded-xl flex items-center gap-3 text-white ${
              hasil.status === 'LAYAK' 
                ? 'bg-emerald-600' 
                : (hasil.status === 'DIPERTIMBANGKAN' ? 'bg-amber-500' : 'bg-rose-600')
            }`}>
              <div className="shrink-0 text-white">
                {hasil.status === 'LAYAK' && <CheckCircle2 size={18} />}
                {hasil.status === 'DIPERTIMBANGKAN' && <AlertTriangle size={18} />}
                {hasil.status === 'TIDAK LAYAK' && <XCircle size={18} />}
              </div>
              <div>
                <p className="text-xs font-medium">Warga ini dinyatakan {hasil.status.toLowerCase()} menerima bantuan</p>
              </div>
            </div>
          </div>
        )}

        {/* JIKA DATA WARGA TIDAK DITEMUKAN */}
        {hasil === 'tidak_ada' && (
          <div className="mt-6 pt-5 border-t border-slate-100 text-center animate-fadeIn space-y-2">
            <div className="w-10 h-10 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto">
              <XCircle size={20} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-rose-900">Data Tidak Ditemukan</h3>
              <p className="text-xs text-rose-700/70 max-w-sm mx-auto mt-0.5">
                Maaf, nama atau NIK tersebut tidak terdaftar di database penerima PKH Kecamatan Balapulang.
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}