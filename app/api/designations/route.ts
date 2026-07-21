import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// =======================
// GET ALL DESIGNATIONS
// =======================

export async function GET() {
  try {
    const designations = await prisma.designation.findMany({
      include: {
        company: true,
      },
      orderBy: {
        id: "asc",
      },
    });

    return NextResponse.json(designations);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to fetch designations." },
      { status: 500 }
    );
  }
}

// =======================
// CREATE DESIGNATION
// =======================

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const company = await prisma.company.findUnique({
      where: {
        id: body.companyId,
      },
    });

    if (!company) {
      return NextResponse.json(
        { message: "Company not found." },
        { status: 404 }
      );
    }

    const designation = await prisma.designation.create({
      data: {
        title: body.title,
        description: body.description,
        companyId: body.companyId,
      },
    });

    return NextResponse.json(designation, { status: 201 });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to create designation." },
      { status: 500 }
    );
  }
}