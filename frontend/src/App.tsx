import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';

import CekCepat from './pages/CekCepat';
import FormAnalisis from './pages/FormAnalisis';
import DatabaseWarga from './pages/DatabaseWarga';

// Kita definisikan tipe data langsung di sini, file mockWarga.ts sudah bisa dihapus!
export interface Warga {
  nik: string;
  nama: string;
  pendapatan: number;
  desil: number;
  komponen: string[];
  status: 'LAYAK' | 'DIPERTIMBANGKAN' | 'TIDAK LAYAK';
}

export default function App() {
  const [activeMenu, setActiveMenu] = useState<'cek_cepat' | 'analisis' | 'database'>('cek_cepat');
  const [dataWarga, setDataWarga] = useState<Warga[]>([]);

  // FUNGSI UTAMA: Mengambil data langsung dari database CSV via Python Backend
  const muatDataDariCsv = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/warga');
      const data = await response.json();
      setDataWarga(data);
    } catch (error) {
      console.error("Gagal memuat data database CSV dari server backend.", error);
    }
  };

  // Otomatis jalan setiap kali aplikasi web di-refresh
  useEffect(() => {
    muatDataDariCsv();
  }, []);

  return (
    <div className="flex h-screen w-screen bg-[#f4f6f9] text-slate-800 font-sans overflow-hidden">
      
      {/* Menu Navigasi */}
      <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />

      {/* Area Konten */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <main className="flex-1 p-6 md:p-8 overflow-y-auto flex flex-col gap-6">          
          {activeMenu === 'cek_cepat' && (
            <CekCepat dataWarga={dataWarga} />
          )}

          {activeMenu === 'analisis' && (
            <FormAnalisis onSaveSuccess={() => {
              // Jika form sukses dianalisis & masuk CSV, panggil fungsi ini 
              // untuk memperbarui tampilan layar secara realtime
              muatDataDariCsv(); 
            }} />
          )}

          {activeMenu === 'database' && (
            <DatabaseWarga dataWarga={dataWarga} />
          )}
        </main>
      </div>
    </div>
  );
}