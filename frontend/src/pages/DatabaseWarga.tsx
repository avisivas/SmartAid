interface Warga {
  nik: string;
  nama: string;
  pendapatan: number;
  desil: number;
  komponen: string[];
  status: 'LAYAK' | 'DIPERTIMBANGKAN' | 'TIDAK LAYAK';
}

interface DatabaseWargaProps {
  dataWarga: Warga[];
}

export default function DatabaseWarga({ dataWarga }: DatabaseWargaProps) {
  // Hitung data secara real-time (tambahkan .toUpperCase() agar aman dari perbedaan case)
  const totalLayak = dataWarga.filter(w => w.status.toUpperCase() === 'LAYAK').length;
  const totalPertimbangan = dataWarga.filter(w => w.status.toUpperCase() === 'DIPERTIMBANGKAN').length;
  const totalTidak = dataWarga.filter(w => w.status.toUpperCase() === 'TIDAK LAYAK').length;

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 w-full flex flex-col gap-6">
      
      {/* HEADER */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">Database Utama KPM Kecamatan Balapulang</h2>
          <p className="text-xs text-slate-400 mt-0.5">Arsip riwayat data kependudukan hasil pencatatan permanen sistem.</p>
        </div>
        <div className="text-xs font-medium text-slate-500 bg-slate-50 border border-slate-100 py-1.5 px-3 rounded-xl">
          Total: {dataWarga.length} data terdata
        </div>
      </div>

      {/* RANGKUMAN STATISTIK BOX */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
        <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl">
          <p className="text-xs font-semibold text-emerald-800">Layak menerima</p>
          <p className="text-2xl font-bold text-emerald-700 mt-1">{totalLayak}</p>
        </div>
        <div className="p-4 bg-amber-50/50 border border-amber-100 rounded-2xl">
          <p className="text-xs font-semibold text-amber-800">Dipertimbangkan</p>
          <p className="text-2xl font-bold text-amber-700 mt-1">{totalPertimbangan}</p>
        </div>
        <div className="p-4 bg-rose-50/50 border border-rose-100 rounded-2xl">
          <p className="text-xs font-semibold text-rose-800">Tidak layak</p>
          <p className="text-2xl font-bold text-rose-700 mt-1">{totalTidak}</p>
        </div>
      </div>

      {/* TABEL DATA */}
      <div className="overflow-x-auto rounded-xl border border-slate-100">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50/80 text-slate-600 font-semibold border-b border-slate-100">
              <th className="p-4">Nama Kepala Keluarga</th>
              <th className="p-4">NIK Keluarga</th>
              <th className="p-4">Pendapatan</th>
              <th className="p-4 text-center">Klaster Desil</th>
              <th className="p-4">Komponen Terdeteksi</th>
              <th className="p-4 text-center">Keputusan Akhir</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-600 font-normal">
            {dataWarga.map((w, index) => (
              <tr key={index} className="hover:bg-slate-50/30 transition duration-150">
                <td className="p-4 font-semibold text-slate-800">{w.nama}</td>
                <td className="p-4 text-slate-500 font-medium">{w.nik}</td>
                <td className="p-4 text-slate-700">Rp {w.pendapatan.toLocaleString('id-ID')}</td>
                <td className="p-4 text-center">
                  <span className="bg-blue-50 text-blue-700 font-semibold px-2 py-0.5 rounded-md text-[11px]">
                    Desil {w.desil}
                  </span>
                </td>
                <td className="p-4 text-slate-500 max-w-xs truncate">
                  {w.komponen.length > 0 ? w.komponen.join(', ') : '-'}
                </td>
                <td className="p-4 text-center">
                  <span className={`px-2.5 py-1 rounded-full font-medium text-[11px] ${
                    w.status.toUpperCase() === 'LAYAK' ? 'bg-emerald-100 text-emerald-800' :
                    w.status.toUpperCase() === 'DIPERTIMBANGKAN' ? 'bg-amber-100 text-amber-800' :
                    w.status.toUpperCase() === 'TIDAK LAYAK' ? 'bg-rose-100 text-rose-800' :
                    'bg-slate-100 text-slate-800'
                  }`}>
                    {/* Mengubah uppercase "TIDAK LAYAK" menjadi kapital tiap kata "Tidak Layak" */}
                    {w.status.toLowerCase().replace(/\b\w/g, c => c.toUpperCase())}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}