from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import pickle
import numpy as np
import csv
import os

app = FastAPI(title="SmartAid Real CSV Database API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# File CSV sebagai database utama di lokal laptop
CSV_FILE_PATH = "database_warga.csv"

# Membuat database tiruan awal jika file belum ada
if not os.path.exists(CSV_FILE_PATH):
    with open(CSV_FILE_PATH, mode='w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(["nik", "nama", "pendapatan", "desil", "komponen", "status"])
        writer.writerow(["3321011234560001", "Slamet Rahardjo", "600000", "2", "Anak Sekolah|Lansia", "LAYAK"])
        writer.writerow(["3321011234560002", "Karsiman", "450000", "1", "Ibu Hamil", "LAYAK"])
        writer.writerow(["3321011234560003", "Siti Aminah", "850000", "3", "", "DIPERTIMBANGKAN"])

# Load model AI murni yang baru saja dilatih ulang
with open('model_pkh_masif.pkl', 'rb') as f:
    ml_model = pickle.load(f)

class DataWargaMasif(BaseModel):
    nama: str
    nik: str
    pekerjaan: str
    pendapatan: float
    tanggungan: int
    kepemilikan_rumah: str
    dinding: str
    lantai: str
    air_minum: str
    penerangan: str
    luas_sawah: float
    properti_lain: str
    lahan_lain: str
    ternak_besar: int
    ternak_kecil: int
    gas_5kg: int
    kulkas: int
    ac: int
    tv_datar: int
    emas: float
    komputer: int
    smartphone: int
    motor: int
    sepeda: int
    mobil: int
    perahu: int
    komponen_pkh: List[str]

# ENDPOINT 1: Mengambil semua data untuk tabel di Frontend
@app.get("/api/warga")
def ambil_semua_warga():
    daftar_warga = []
    if os.path.exists(CSV_FILE_PATH):
        with open(CSV_FILE_PATH, mode='r', encoding='utf-8') as f:
            reader = csv.DictReader(f)
            for row in reader:
                daftar_warga.append({
                    "nik": row["nik"],
                    "nama": row["nama"],
                    "pendapatan": float(row["pendapatan"]),
                    "desil": int(row["desil"]),
                    "komponen": row["komponen"].split("|") if row["komponen"] else [],
                    "status": row["status"]
                })
    return daftar_warga

# ENDPOINT 2: Menerima form, PREDIKSI MURNI AI, lalu simpan ke CSV
@app.post("/api/predict_v2")
async def analisis_dan_simpan(warga: DataWargaMasif):
    # 1. Mapping kategori teks menjadi angka agar dipahami AI
    pekerjaan_num = 2 if warga.pekerjaan == "PNS_TNI_Polri" else (1 if warga.pekerjaan == "Karyawan_Swasta" else 0)
    rumah_num = 1 if warga.kepemilikan_rumah == "Milik_Sendiri" else 0
    dinding_num = 2 if warga.dinding == "Tembok_Plester" else (1 if warga.dinding == "Tembok_Tanpa_Plester" else 0)
    lantai_num = 2 if warga.lantai == "Keramik" else (1 if warga.lantai == "Semen" else 0)
    air_num = 1 if warga.air_minum == "Leding_Kemasan" else 0
    penerangan_num = 1 if warga.penerangan == "Meteran_Sendiri" else 0
    prop_num = 1 if warga.properti_lain == "Ya" else 0
    lahan_num = 1 if warga.lahan_lain == "Ya" else 0
    ada_komponen = 1 if len(warga.komponen_pkh) > 0 else 0

    # 2. Menyusun fitur menjadi format NumPy Array untuk input model
    fitur_input = np.array([[
        pekerjaan_num, warga.pendapatan, warga.tanggungan, rumah_num,
        dinding_num, lantai_num, air_num, penerangan_num,
        warga.luas_sawah, prop_num, lahan_num,
        warga.ternak_besar, warga.ternak_kecil, warga.gas_5kg,
        warga.kulkas, warga.ac, warga.tv_datar, warga.emas,
        warga.komputer, warga.smartphone, warga.motor, warga.sepeda,
        warga.mobil, warga.perahu, ada_komponen
    ]])

    # 3. KEPUTUSAN OUTPUT 100% MURNI BERSUMBER DARI AI
    prediksi = ml_model.predict(fitur_input)
    status_akhir = str(prediksi[0]) 

    # 4. Hitung desil matematika biasa (hanya sebagai kolom informasi pelengkap di CSV)
    desil_calc = min(max(int(warga.pendapatan / 600000), 1), 10)

    # 5. Tulis data bersih ke baris paling bawah file CSV (Ditambah lineterminator)
    str_komponen = "|".join(warga.komponen_pkh)
    with open(CSV_FILE_PATH, mode='a', newline='', encoding='utf-8') as f:
        writer = csv.writer(f, lineterminator='\n') # <--- TAMBAHKAN lineterminator='\n' DISINI
        writer.writerow([warga.nik, warga.nama, warga.pendapatan, desil_calc, str_komponen, status_akhir])

    # 6. Mengirimkan respon balik ke Frontend
    return {
        "nama": warga.nama,
        "nik": warga.nik,
        "desil": desil_calc,
        "komponen": warga.komponen_pkh,
        "status": status_akhir, 
        "skor_kemiskinan": int(warga.pendapatan)
    }