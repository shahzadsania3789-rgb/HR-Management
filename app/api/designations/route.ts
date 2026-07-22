import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { authenticate } from "@/lib/auth";

// =======================
// GET ALL DESIGNATIONS
// =======================

export async function GET(request: NextRequest) {
  try {
    authenticate(request);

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
      {
        message: "Authentication required.",
      },
      {
        status: 401,
      }
    );
  }
}

// =======================
// CREATE DESIGNATION
// =======================

export async function POST(request: NextRequest) {
  try {
    authenticate(request);

    const body = await request.json();

    const company = await prisma.company.findUnique({
      where: {
        id: Number(body.companyId),
      },
    });

    if (!company) {
      return NextResponse.json(
        {
          message: "Company not found.",
        },
        {
          status: 404,
        }
      );
    }

    const designation = await prisma.designation.create({
      data: {
        title: body.title,
        description: body.description,
        companyId: Number(body.companyId),
      },
    });

    return NextResponse.json(designation, {
      status: 201,
    });
  } catch (error) {
    console.error(error);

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