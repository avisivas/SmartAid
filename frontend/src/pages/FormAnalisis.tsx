import { useState, type FormEvent } from 'react';
import { ClipboardCheck } from 'lucide-react';

interface FormAnalisisProps {
  onSaveSuccess: () => void;
}

interface HasilAnalisis {
  nama: string;
  nik: string;
  desil: number;
  komponen: string[];
  status: 'LAYAK' | 'DIPERTIMBANGKAN' | 'TIDAK LAYAK';
  skor_kemiskinan: number;
}

export default function FormAnalisis({ onSaveSuccess }: FormAnalisisProps) {
  // --- STATE BAGIAN A: EKONOMI ---
  const [nama, setNama] = useState('');
  const [nik, setNik] = useState('');
  const [pekerjaan, setPekerjaan] = useState('Buruh_Harian_Tani');
  const [pekerjaanLainnya, setPekerjaanLainnya] = useState('');
  const [pendapatan, setPendapatan] = useState(800000);
  const [tanggungan, setTanggungan] = useState(3);

  // --- STATE BAGIAN B: KARAKTERISTIK RUMAH ---
  const [kepemilikanRumah, setKepemilikanRumah] = useState('Milik_Sendiri');
  const [dinding, setDinding] = useState('Kayu_Bambu');
  const [lantai, setLantai] = useState('Tanah');
  const [airMinum, setAirMinum] = useState('Sumur');
  const [penerangan, setPenerangan] = useState('Meteran_Sendiri');

  // --- STATE BAGIAN C: DATASET MASIF ASET ---
  const [luasSawah, setLuasSawah] = useState(0);
  const [propertiLain, setPropertiLain] = useState('Tidak');
  const [lahanLain, setLahanLain] = useState('Tidak');
  const [ternakBesar, setTernakBesar] = useState(0);
  const [ternakKecil, setTernakKecil] = useState(0);
  const [gas5kg, setGas5kg] = useState(0);
  const [kulkas, setKulkas] = useState(0);
  const [ac, setAc] = useState(0);
  const [tvDatar, setTvDatar] = useState(0);
  const [emas, setEmas] = useState(0);
  const [komputer, setKomputer] = useState(0);
  const [smartphone, setSmartphone] = useState(0);
  const [motor, setMotor] = useState(0);
  const [sepeda, setSepeda] = useState(0);
  const [mobil, setMobil] = useState(0);
  const [perahu, setPerahu] = useState(0);

  // --- STATE BAGIAN D: CHECKBOX KOMPONEN PKH ---
  const [komponen, setKomponen] = useState({
    ibuHamil: false, balita: false, anakSekolah: false, lansia: false, disabilitas: false,
  });

  const [hasil, setHasil] = useState<HasilAnalisis | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const pekerjaanFinal = pekerjaan === 'Lainnya' ? pekerjaanLainnya : pekerjaan;
    const komponenDipilih: string[] = [];
    if (komponen.ibuHamil) komponenDipilih.push("Ibu Hamil/Menyusui");
    if (komponen.balita) komponenDipilih.push("Anak Usia Dini (Balita)");
    if (komponen.anakSekolah) komponenDipilih.push("Anak Sekolah (SD/SMP/SMA)");
    if (komponen.lansia) komponenDipilih.push("Lanjut Usia (Lansia)");
    if (komponen.disabilitas) komponenDipilih.push("Penyandang Disabilitas Berat");

    const payload = {
      nama, nik, pekerjaan: pekerjaanFinal, pendapatan, tanggungan,
      kepemilikan_rumah: kepemilikanRumah, dinding, lantai, air_minum: airMinum, penerangan,
      luas_sawah: luasSawah, properti_lain: propertiLain, lahan_lain: lahanLain,
      ternak_besar: ternakBesar, ternak_kecil: ternakKecil,
      gas_5kg: gas5kg, kulkas, ac, tv_datar: tvDatar, emas, komputer, smartphone,
      motor, sepeda, mobil, perahu, komponen_pkh: komponenDipilih
    };

    try {
      const response = await fetch('http://127.0.0.1:8000/api/predict_v2', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      setHasil(data);
      onSaveSuccess();
    } catch (error) {
      console.error(error);
      alert("Gagal terhubung ke backend Python! Pastikan server FastAPI versi baru sudah menyala.");
    } finally {
      setLoading(false);
    }
  };

  // Judul section diubah jadi huruf biasa (bukan kapital semua), font semibold halus, dan tanpa emotikon
  const sectionTitleStyle = "text-sm font-semibold text-slate-800 mb-3 border-b border-slate-100 pb-2 mt-4 block";
  const labelStyle = "text-xs font-medium text-slate-600 mb-1 block";
  const inputStyle = "w-full p-2 text-sm text-slate-800 bg-white border border-slate-200 rounded-xl outline-none focus:border-teal-500 transition";

  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto">
      <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-2xl shadow-md border border-slate-100 space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="w-12 h-12 bg-teal-50 text-[#00a896] rounded-xl flex items-center justify-center border border-teal-100">
            <ClipboardCheck size={20} />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-800">Form Analisis Survei Lapangan</h2>
            <p className="text-xs text-slate-400 mt-0.5">Isi seluruh indikator variabel aset hasil survei lapangan untuk menentukan status kelayakan bantuan.</p>
          </div>
        </div>

        {/* SECTION A */}
        <div>
          <span className={sectionTitleStyle}>Bagian A: Informasi Individu & Ekonomi</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div><label className={labelStyle}>Nama Kepala Keluarga</label><input type="text" required value={nama} onChange={(e) => setNama(e.target.value)} className={inputStyle}/></div>
            <div><label className={labelStyle}>NIK Kepala Keluarga</label><input type="text" required maxLength={16} value={nik} onChange={(e) => setNik(e.target.value)} className={inputStyle}/></div>
            <div><label className={labelStyle}>Pendapatan Bulan Terakhir</label><input type="number" required value={pendapatan} onChange={(e) => setPendapatan(Number(e.target.value))} className={inputStyle}/></div>
            <div><label className={labelStyle}>Jumlah Tanggungan/Anggota KK</label><input type="number" required value={tanggungan} onChange={(e) => setTanggungan(Number(e.target.value))} className={inputStyle}/></div>
            <div>
              <label className={labelStyle}>Pekerjaan Utama</label>
              <select value={pekerjaan} onChange={(e) => setPekerjaan(e.target.value)} className={inputStyle}>
                <option value="Tidak_Bekerja">Tidak Bekerja / Serabutan</option>
                <option value="Buruh_Harian_Tani">Buruh Harian / Buruh Tani</option>
                <option value="Karyawan_Swasta">Karyawan Swasta</option>
                <option value="PNS_TNI_Polri">PNS / TNI / Polri</option>
                <option value="Lainnya">Lainnya (Ketik manual)</option>
              </select>
            </div>
            {pekerjaan === 'Lainnya' && (
              <div className="animate-fadeIn">
                <label className={labelStyle}>Sebutkan Pekerjaan</label>
                <input type="text" required value={pekerjaanLainnya} onChange={(e) => setPekerjaanLainnya(e.target.value)} className={inputStyle} placeholder="Ketik jenis pekerjaan"/>
              </div>
            )}
          </div>
        </div>

        {/* SECTION B */}
        <div>
          <span className={sectionTitleStyle}>Bagian B: Karakteristik Tempat Tinggal</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div><label className={labelStyle}>Kepemilikan Bangunan</label><select value={kepemilikanRumah} onChange={(e) => setKepemilikanRumah(e.target.value)} className={inputStyle}><option value="Milik_Sendiri">Milik Sendiri</option><option value="Kontrak_Sewa">Kontrak / Sewa</option><option value="Menumpang">Menumpang Gratis</option></select></div>
            <div><label className={labelStyle}>Bahan Dinding Terluas</label><select value={dinding} onChange={(e) => setDinding(e.target.value)} className={inputStyle}><option value="Tembok_Plester">Tembok (Plester Semen)</option><option value="Tembok_TanPop_Plester">Tembok Tanpa Plester</option><option value="Kayu_Bambu">Kayu / Bambu</option></select></div>
            <div><label className={labelStyle}>Bahan Lantai Terluas</label><select value={lantai} onChange={(e) => setLantai(e.target.value)} className={inputStyle}><option value="Keramik">Keramik / Ubin</option><option value="Semen">Semen / Plester</option><option value="Tanah">Tanah / Papan Murah</option></select></div>
            <div><label className={labelStyle}>Sumber Air Minum Utama</label><select value={airMinum} onChange={(e) => setAirMinum(e.target.value)} className={inputStyle}><option value="Leding_Kemasan">Air Leding / Kemasan</option><option value="Sumur">Sumur Gali / Bor</option></select></div>
            <div><label className={labelStyle}>Sumber Penerangan Utama</label><select value={penerangan} onChange={(e) => setPenerangan(e.target.value)} className={inputStyle}><option value="Meteran_Sendiri">PLN (Meteran Sendiri)</option><option value="Meteran_Subsidi">PLN Subsidi 450W</option></select></div>
          </div>
        </div>

        {/* SECTION C */}
        <div>
          <span className={sectionTitleStyle}>Bagian C: Inventaris Kepemilikan Aset (Kuantitas Unit)</span>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            <div><label className={labelStyle}>Luas Sawah (m²)</label><input type="number" value={luasSawah} onChange={(e) => setLuasSawah(Number(e.target.value))} className={inputStyle}/></div>
            <div><label className={labelStyle}>Rumah Lain?</label><select value={propertiLain} onChange={(e) => setPropertiLain(e.target.value)} className={inputStyle}><option value="Tidak">Tidak</option><option value="Ya">Ya</option></select></div>
            <div><label className={labelStyle}>Lahan Lain?</label><select value={lahanLain} onChange={(e) => setLahanLain(e.target.value)} className={inputStyle}><option value="Tidak">Tidak</option><option value="Ya">Ya</option></select></div>
            <div><label className={labelStyle}>Sapi/Kerbau</label><input type="number" value={ternakBesar} onChange={(e) => setTernakBesar(Number(e.target.value))} className={inputStyle}/></div>
            <div><label className={labelStyle}>Kambing/Domba</label><input type="number" value={ternakKecil} onChange={(e) => setTernakKecil(Number(e.target.value))} className={inputStyle}/></div>
            <div><label className={labelStyle}>Tabung Gas &gt;5Kg</label><input type="number" value={gas5kg} onChange={(e) => setGas5kg(Number(e.target.value))} className={inputStyle}/></div>
            <div><label className={labelStyle}>Lemari Es / Kulkas</label><input type="number" value={kulkas} onChange={(e) => setKulkas(Number(e.target.value))} className={inputStyle}/></div>
            <div><label className={labelStyle}>AC</label><input type="number" value={ac} onChange={(e) => setAc(Number(e.target.value))} className={inputStyle}/></div>
            <div><label className={labelStyle}>TV Layar Datar</label><input type="number" value={tvDatar} onChange={(e) => setTvDatar(Number(e.target.value))} className={inputStyle}/></div>
            <div><label className={labelStyle}>Emas (&gt;10 gram)</label><input type="number" value={emas} onChange={(e) => setEmas(Number(e.target.value))} className={inputStyle}/></div>
            <div><label className={labelStyle}>Komputer/Laptop</label><input type="number" value={komputer} onChange={(e) => setKomputer(Number(e.target.value))} className={inputStyle}/></div>
            <div><label className={labelStyle}>Smartphone / HP</label><input type="number" value={smartphone} onChange={(e) => setSmartphone(Number(e.target.value))} className={inputStyle}/></div>
            <div><label className={labelStyle}>Sepeda Motor</label><input type="number" value={motor} onChange={(e) => setMotor(Number(e.target.value))} className={inputStyle}/></div>
            <div><label className={labelStyle}>Sepeda Biasa</label><input type="number" value={sepeda} onChange={(e) => setSepeda(Number(e.target.value))} className={inputStyle}/></div>
            <div><label className={labelStyle}>Mobil Pribadi</label><input type="number" value={mobil} onChange={(e) => setMobil(Number(e.target.value))} className={inputStyle}/></div>
            <div><label className={labelStyle}>Perahu Motor</label><input type="number" value={perahu} onChange={(e) => setPerahu(Number(e.target.value))} className={inputStyle}/></div>
          </div>
        </div>

        {/* SECTION D */}
        <div>
          <span className={sectionTitleStyle}>Bagian D: Syarat Mutlak Komponen Penerima PKH</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl bg-slate-50/50 cursor-pointer hover:bg-slate-100/80 text-xs font-semibold transition"><input type="checkbox" checked={komponen.ibuHamil} onChange={() => setKomponen(p=>({...p, ibuHamil:!p.ibuHamil}))} className="w-4 h-4 accent-[#008080]"/> Ibu Hamil / Menyusui</label>
            <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl bg-slate-50/50 cursor-pointer hover:bg-slate-100/80 text-xs font-semibold transition"><input type="checkbox" checked={komponen.balita} onChange={() => setKomponen(p=>({...p, balita:!p.balita}))} className="w-4 h-4 accent-[#008080]"/> Anak Usia Dini (Balita)</label>
            <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl bg-slate-50/50 cursor-pointer hover:bg-slate-100/80 text-xs font-semibold transition"><input type="checkbox" checked={komponen.anakSekolah} onChange={() => setKomponen(p=>({...p, anakSekolah:!p.anakSekolah}))} className="w-4 h-4 accent-[#008080]"/> Anak Sekolah (SD/SMP/SMA)</label>
            <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl bg-slate-50/50 cursor-pointer hover:bg-slate-100/80 text-xs font-semibold transition"><input type="checkbox" checked={komponen.lansia} onChange={() => setKomponen(p=>({...p, lansia:!p.lansia}))} className="w-4 h-4 accent-[#008080]"/> Lanjut Usia (Lansia)</label>
            <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl bg-slate-50/50 cursor-pointer hover:bg-slate-100/80 text-xs font-semibold transition"><input type="checkbox" checked={komponen.disabilitas} onChange={() => setKomponen(p=>({...p, disabilitas:!p.disabilitas}))} className="w-4 h-4 accent-[#008080]"/> Penyandang Disabilitas Berat</label>
          </div>
        </div>

        {/* Tombol diganti casing tulisannya jadi normal, ketebalan medium biasa */}
        <button type="submit" disabled={loading} className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-medium text-sm rounded-xl transition shadow-sm disabled:opacity-50 cursor-pointer">
          {loading ? 'Memproses data ke server...' : 'Jalankan Analisis Kelayakan'}
        </button>
      </form>

      {/* BOX CARD HASIL ANALISIS */}
      <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-100 pb-2 mb-4">Hasil Analisis</h3>
        {hasil ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center animate-fadeIn text-sm">
            <div>
              <p className="text-xs text-slate-400">Target Evaluasi Lapangan:</p>
              <p className="font-semibold text-slate-800 text-md mt-0.5">{hasil.nama}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">{hasil.nik}</p>
            </div>
            {/* Box status diganti casing tulisannya agar manis */}
            <div className={`py-2.5 px-4 rounded-xl text-center font-semibold text-xs text-white shadow-sm ${
              hasil.status === 'LAYAK' ? 'bg-emerald-600' : (hasil.status === 'DIPERTIMBANGKAN' ? 'bg-amber-500' : 'bg-rose-600')
            }`}>
              Warga dinyatakan {hasil.status.toLowerCase()} menerima bantuan
            </div>
            <div className="md:text-right">
              <p className="text-xs text-slate-400">Hasil Klaster Kesejahteraan</p>
              <p className="text-lg font-semibold text-teal-700 mt-0.5">Desil {hasil.desil}</p>
            </div>
          </div>
        ) : (
          <p className="text-xs text-slate-400 text-center py-4">Belum ada data dianalisis. Silakan isi form di atas.</p>
        )}
      </div>
    </div>
  );
}