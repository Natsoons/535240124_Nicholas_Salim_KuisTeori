"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// Interface ini sekarang akan cocok dengan data dari Prisma
interface Resep {
  id: string;
  nama: string;
  bahan: string;
  langkah: string;
  createdAt?: Date; // Opsional, dari database
}

export default function Home() {
  // --- STATE ---
  const [resepList, setResepList] = useState<Resep[]>([]);
  const [nama, setNama] = useState("");
  const [bahan, setBahan] = useState("");
  const [langkah, setLangkah] = useState("");
  const [isLoaded, setIsLoaded] = useState(false); // Tetap dipakai untuk status loading

  // --- FUNGSI BARU: Mengambil data dari API ---
  const fetchResep = async () => {
    try {
      const response = await fetch('/api/resep'); // Panggil API GET
      if (!response.ok) {
        throw new Error('Gagal mengambil data resep');
      }
      const data: Resep[] = await response.json();
      setResepList(data);
    } catch (error) {
      console.error(error);
      alert('Gagal memuat resep dari database.');
    } finally {
      setIsLoaded(true);
    }
  };

  // --- EFEK BARU: Membaca data dari API saat load ---
  useEffect(() => {
    fetchResep(); // Panggil fungsi fetch saat komponen dimuat
  }, []); // [] berarti hanya jalan sekali saat mount

  // --- FUNGSI BARU: handleTambahResep (Poin 4a) ---
  const handleTambahResep = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama || !bahan || !langkah) {
      alert("Semua field wajib diisi!");
      return;
    }

    // Data yang akan dikirim ke API POST
    const dataKirim = { nama, bahan, langkah };

    try {
      const response = await fetch('/api/resep', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataKirim),
      });

      if (!response.ok) {
        throw new Error('Gagal menyimpan resep');
      }

      // Jika berhasil:
      setNama("");
      setBahan("");
      setLangkah("");
      await fetchResep(); // Refresh daftar resep dari database
      
    } catch (error) {
      console.error(error);
      alert('Gagal menyimpan resep baru ke database.');
    }
  };

  // --- FUNGSI BARU: handleHapusResep (Poin 4b) ---
  const handleHapusResep = async (id: string) => {
    // (Konfirmasi sudah dihapus sesuai permintaan Anda)
    try {
      const response = await fetch(`/api/resep/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Gagal menghapus resep');
      }

      // Jika berhasil:
      await fetchResep(); // Refresh daftar resep dari database

    } catch (error) {
      console.error(error);
      alert('Gagal menghapus resep dari database.');
    }
  };

  // --- Tampilan / JSX (Tidak ada perubahan besar di sini) ---
  return (
    <main className="container mt-5">
      <div className="alert alert-light">
        <p><strong>Nama:</strong> Nicholas Salim</p>
        <p><strong>NIM:</strong> 535240124</p>
        <p className="mb-0"><strong>Topik:</strong> Koleksi Resep</p>
      </div>

      <div className="mb-4">
        <Link href="/explore" className="btn btn-outline-info">
          Eksplorasi Resep dari API Eksternal &raquo;
        </Link>
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="card-title">Tambah Resep Baru</h2>
          <form onSubmit={handleTambahResep}>
            {/* ... (Form input Anda tidak berubah) ... */}
            <div className="mb-3">
              <label htmlFor="nama" className="form-label">Nama Resep</label>
              <input
                type="text"
                className="form-control"
                id="nama"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="bahan" className="form-label">Bahan-bahan</label>
              <textarea
                className="form-control"
                id="bahan"
                rows={3}
                value={bahan}
                onChange={(e) => setBahan(e.target.value)}
              ></textarea>
            </div>
            <div className="mb-3">
              <label htmlFor="langkah" className="form-label">Langkah-langkah</label>
              <textarea
                className="form-control"
                id="langkah"
                rows={5}
                value={langkah}
                onChange={(e) => setLangkah(e.target.value)}
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Tambah Resep</button>
          </form>
        </div>
      </div>

      <h2>Daftar Resep</h2>
      <div className="row">
        {!isLoaded ? (
          <p>Memuat resep...</p>
        ) : resepList.length === 0 ? (
          <p>Belum ada resep. Silakan tambahkan!</p>
        ) : (
          resepList.map((resep) => (
            <div className="col-md-4 mb-3" key={resep.id}>
              <div className="card h-100">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{resep.nama}</h5>
                  <div className="mt-auto">
                    <Link href={`/resep/${resep.id}`} className="btn btn-info btn-sm me-2">
                      Lihat Detail
                    </Link>
                    <button
                      onClick={() => handleHapusResep(resep.id)}
                      className="btn btn-danger btn-sm"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  );
}