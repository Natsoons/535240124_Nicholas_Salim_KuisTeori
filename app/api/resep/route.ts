// app/api/resep/route.ts
import { NextResponse } from 'next/server';
import prisma from '@/app/lib/prisma'; // Impor prisma client kita

// Tipe data untuk resep
interface ResepData {
  nama: string;
  bahan: string;
  langkah: string;
}

// --- FUNGSI GET (READ) ---
// Mengambil semua resep dari database
export async function GET() {
  try {
    const resepList = await prisma.resep.findMany({
      orderBy: {
        createdAt: 'desc', // Tampilkan yang terbaru di atas
      },
    });
    return NextResponse.json(resepList);
  } catch (error) {
    return NextResponse.json(
      { message: 'Gagal mengambil data resep' },
      { status: 500 }
    );
  }
}

// --- FUNGSI POST (CREATE) ---
// Menyimpan resep baru ke database
export async function POST(request: Request) {
  try {
    const data: ResepData = await request.json();
    const { nama, bahan, langkah } = data;

    // Validasi sederhana
    if (!nama || !bahan || !langkah) {
      return NextResponse.json(
        { message: 'Data tidak lengkap' },
        { status: 400 }
      );
    }

    const resepBaru = await prisma.resep.create({
      data: {
        nama,
        bahan,
        langkah,
      },
    });

    return NextResponse.json(resepBaru, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: 'Gagal menyimpan resep baru' },
      { status: 500 }
    );
  }
}