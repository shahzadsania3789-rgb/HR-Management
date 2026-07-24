import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { authenticate } from "@/lib/auth";

// GET ALL COMPANIES (Public)
export async function GET() {
  try {
    const companies = await prisma.company.findMany({
      orderBy: {
        id: "asc",
      },
    });

    return NextResponse.json(companies);
  } catch (error) {
    console.error("Error fetching companies:", error);

    return NextResponse.json(
      {
        message: "Failed to fetch companies.",
      },
      {
        status: 500,
      }
    );
  }
}

// CREATE COMPANY (Protected)
export async function POST(request: NextRequest) {
  try {
    authenticate(request);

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

    return NextResponse.json(company, {
      status: 201,
    });
  } catch (error) {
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