import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// ==========================
// GET COMPANY BY ID
// ==========================

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const company = await prisma.company.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!company) {
      return NextResponse.json(
        { message: "Company not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(company);
  } catch (error) {
    console.error("GET Error:", error);

    return NextResponse.json(
      {
        message: "Failed to fetch company.",
        error: String(error),
      },
      { status: 500 }
    );
  }
}

// ==========================
// UPDATE COMPANY
// ==========================

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const company = await prisma.company.update({
      where: {
        id: Number(id),
      },
      data: {
        name: body.name,
        email: body.email,
        phone: body.phone,
        address: body.address,
        website: body.website,
        status: body.status,
      },
    });

    return NextResponse.json(company);
  } catch (error) {
    console.error("PUT Error:", error);

    return NextResponse.json(
      {
        message: "Failed to update company.",
        error: String(error),
      },
      { status: 500 }
    );
  }
}

// ==========================
// DELETE COMPANY
// ==========================

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.company.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      message: "Company deleted successfully.",
    });
  } catch (error) {
    console.error("DELETE Error:", error);

    return NextResponse.json(
      {
        message: "Cannot delete company because related records exist.",
        error: String(error),
      },
      { status: 400 }
    );
  }
}