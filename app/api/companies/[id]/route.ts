import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { authenticate } from "@/lib/auth";

// ==========================
// GET COMPANY BY ID
// ==========================

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    authenticate(request);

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
        message: "Authentication required.",
      },
      {
        status: 401,
      }
    );
  }
}

// ==========================
// UPDATE COMPANY
// ==========================

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    authenticate(request);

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
        message: "Authentication required.",
      },
      {
        status: 401,
      }
    );
  }
}

// ==========================
// DELETE COMPANY
// ==========================

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    authenticate(request);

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
        message: "Authentication required.",
      },
      {
        status: 401,
      }
    );
  }
}