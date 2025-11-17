"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

// Pastikan interface ini ada
interface Resep {
  id: string;
  nama: string;
  bahan: string;
  langkah: string;
}

export default function DetailResepPage() {
  const [resep, setResep] = useState<Resep | null>(null);
  const [loading, setLoading] = useState(true);
  
  const params = useParams(); // Hook untuk mengambil ID dari URL
  const id = params.id as string;

  // Efek ini berjalan saat halaman dimuat untuk mengambil detail resep
  useEffect(() => {
    // Pastikan kita punya ID sebelum fetch
    if (!id) {
      setLoading(false);
      return;
    }

    const fetchDetailResep = async () => {
      try {
        const response = await fetch(`/api/resep/${id}`); // Panggil API GET by ID
        
        if (!response.ok) {
          throw new Error('Resep tidak ditemukan');
        }

        const data: Resep = await response.json();
        setResep(data);

      } catch (error) {
        console.error(error);
        // setResep(null) sudah default, jadi kita hanya stop loading
      } finally {
        setLoading(false);
      }
    };

    fetchDetailResep();
  }, [id]); // Jalankan efek ini setiap kali 'id' dari URL berubah

  // Tampilan loading
  if (loading) {
    return (
      <div className="container mt-5">
        <p>Memuat resep...</p>
      </div>
    );
  }

  // Tampilan jika resep tidak ditemukan
  if (!resep) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">Resep tidak ditemukan.</div>
        <Link href="/" className="btn btn-secondary">
          &laquo; Kembali ke Daftar Resep
        </Link>
      </div>
    );
  }

  // Tampilan detail resep (jika ditemukan)
  return (
    <div className="container mt-5">
      <div className="card">
        <div className="card-header">
          <h1 className="mb-0">{resep.nama}</h1>
        </div>
        <div className="card-body">
          <h3>Bahan-bahan</h3>
          {/* 'whiteSpace: "pre-wrap"' berguna agar format line break (Enter) tetap rapi */}
          <p style={{ whiteSpace: "pre-wrap" }}>{resep.bahan}</p>
          
          <hr />
          
          <h3>Langkah-langkah</h3>
          <p style={{ whiteSpace: "pre-wrap" }}>{resep.langkah}</p>
        </div>
        <div className="card-footer">
          {/* Tombol kembali (Poin 2b dari kuis lama) */}
          <Link href="/" className="btn btn-secondary">
            &laquo; Kembali ke Daftar Resep
          </Link>
        </div>
      </div>
    </div>
  );
}