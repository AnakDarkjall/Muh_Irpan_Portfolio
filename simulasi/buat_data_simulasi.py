# Membuat data FIKTIF untuk "Personal Project / Simulasi" (pembersihan data & rekapitulasi).
# Seluruh nama/nomor adalah rekaan; tidak merujuk pada orang atau perusahaan nyata.
import csv, random, re
from collections import OrderedDict

random.seed(7)
nama = ["Andi Pratama","Siti Rahma","Budi Santoso","Dewi Lestari","Rizky Ramadhan","Nur Aini","Fajar Nugroho",
        "Maya Putri","Agus Setiawan","Lina Marlina","Hendra Wijaya","Yuni Astuti","Joko Susilo","Rina Wulandari",
        "Dimas Saputra","Tari Anggraini","Eko Prasetyo","Putri Amelia","Bayu Kurniawan","Citra Dewi",
        "Rudi Hartono","Sari Indah","Wahyu Hidayat","Mega Sari","Irfan Maulana","Nia Kurnia","Doni Firmansyah",
        "Ayu Lestari","Yoga Pradana","Reni Oktaviani","Tono Wibowo","Lia Permata","Gilang Ramadan","Wati Susanti",
        "Anton Saputra","Ika Fitriani"]
kota = ["Samarinda","Balikpapan","Tenggarong","Bontang"]
produk = [("Buku Tulis",5000),("Pulpen",3000),("Map Plastik",4000),("Kertas A4 (rim)",52000),("Stapler",18000),("Spidol",7000)]

raw, clean_src = [], []
for i, n in enumerate(nama, 1):
    telp = "08" + "".join(random.choice("0123456789") for _ in range(10))
    kt = random.choice(kota)
    p, h = random.choice(produk)
    q = random.randint(1, 10)
    tgl = f"{random.randint(1,28):02d}/{random.randint(1,3):02d}/2025"
    clean_src.append([f"C{i:03d}", n, telp, kt, p, q, h, tgl])

# Buat versi MENTAH: spasi berlebih, huruf tidak seragam, dan 6 baris duplikat
def kotor(r):
    r = r[:]
    mode = random.randint(0, 2)
    if mode == 0: r[1] = "  " + r[1].upper() + " "
    if mode == 1: r[1] = r[1].lower()
    r[3] = random.choice([r[3], r[3].upper(), " " + r[3]])
    return r
raw = [kotor(r) for r in clean_src]
dups = random.sample(range(len(raw)), 6)
for d in dups:
    raw.append(raw[d][:])
random.shuffle(raw)

hdr = ["ID","Nama","Telepon","Kota","Produk","Jumlah","Harga_Satuan","Tanggal"]
with open("data_pelanggan_mentah.csv", "w", newline="", encoding="utf-8-sig") as f:
    w = csv.writer(f); w.writerow(hdr); w.writerows(raw)

# Pembersihan: trim, Title Case, hapus duplikat
seen, cleaned = OrderedDict(), []
for r in raw:
    r = [str(c).strip() for c in r]
    r[1] = " ".join(x.capitalize() for x in r[1].split())
    r[3] = r[3].title()
    key = (r[0],)
    if key not in seen:
        seen[key] = 1; cleaned.append(r)
cleaned.sort(key=lambda r: r[0])
with open("data_pelanggan_bersih.csv", "w", newline="", encoding="utf-8-sig") as f:
    w = csv.writer(f); w.writerow(hdr + ["Total"]); 
    for r in cleaned: w.writerow(r + [int(r[5]) * int(r[6])])

# Rekap per kota
rek = {}
for r in cleaned:
    d = rek.setdefault(r[3], [0, 0]); d[0] += 1; d[1] += int(r[5]) * int(r[6])
with open("rekap_per_kota.csv", "w", newline="", encoding="utf-8-sig") as f:
    w = csv.writer(f); w.writerow(["Kota","Jumlah_Transaksi","Total_Nilai"])
    for k in sorted(rek): w.writerow([k, *rek[k]])
print("mentah:", len(raw), "bersih:", len(cleaned), "duplikat dihapus:", len(raw) - len(cleaned))
