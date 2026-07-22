import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { authenticate } from "@/lib/auth";

// GET ALL COMPANIES
export async function GET(request: NextRequest) {
  try {
    authenticate(request);

    const companies = await prisma.company.findMany({
      orderBy: {
        id: "asc",
      },
    });

    return NextResponse.json(companies);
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

// CREATE COMPANY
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