import { NextResponse } from 'next/server';
import prisma from '@/app/lib/prisma';

interface Params {
  params: { id: string };
}

export async function GET(request: Request, { params }: Params) {
  try {
    const { id } = params;
    console.log(`[API /api/resep] Mencari resep dengan ID:`, id);
    const resep = await prisma.resep.findUnique({
      where: { id: id },
    });

    if (!resep) {
    console.warn(`[API /api/resep] Resep TIDAK DITEMUKAN di database.`);
      return NextResponse.json(
        { message: 'Resep tidak ditemukan' },
        { status: 404 }
      );
    }
    console.log(`[API /api/resep] Resep DITEMUKAN:`, resep.nama);
    return NextResponse.json(resep);
  } catch (error) {
    console.error(`[API /api/resep] Terjadi error:`, error);
    return NextResponse.json(
      { message: 'Gagal mengambil data resep' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request, { params }: Params) {
  try {
    const { id } = params;
    const { nama, bahan, langkah } = await request.json();

    if (!nama || !bahan || !langkah) {
      return NextResponse.json(
        { message: 'Data tidak lengkap' },
        { status: 400 }
      );
    }

    const resepDiedit = await prisma.resep.update({
      where: { id: id },
      data: {
        nama,
        bahan,
        langkah,
      },
    });

    return NextResponse.json(resepDiedit);
  } catch (error) {
    if (error instanceof Error && (error as any).code === 'P2025') {
       return NextResponse.json(
        { message: 'Resep tidak ditemukan' },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { message: 'Gagal mengedit resep' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request, { params }: Params) {
  try {
    const { id } = params;

    await prisma.resep.delete({
      where: { id: id },
    });

    return new NextResponse(null, { status: 204 }); 
    
  } catch (error) {
    if (error instanceof Error && (error as any).code === 'P2025') {
       return NextResponse.json(
        { message: 'Resep tidak ditemukan' },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { message: 'Gagal menghapus resep' },
      { status: 500 }
    );
  }
}