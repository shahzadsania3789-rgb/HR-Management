import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET ALL COMPANIES
export async function GET() {
  try {
    const companies = await prisma.company.findMany({
      orderBy: {
        id: "asc",
      },
    });

    return NextResponse.json(companies);
  } catch {
    return NextResponse.json(
      { message: "Failed to fetch companies." },
      { status: 500 }
    );
  }
}

// CREATE COMPANY
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const company = await prisma.company.create({
      data: {
        name: body.name,
        email: body.email,
        phone: body.phone,
        address: body.address,
        website: body.website,
        status: body.status,
      },
    });

    return NextResponse.json(company, { status: 201 });
  } catch {
    return NextResponse.json(
      { message: "Failed to create company." },
      { status: 500 }
    );
  }
}