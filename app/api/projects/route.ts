import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { authenticate } from "@/lib/auth";

// =======================
// GET ALL PROJECTS
// =======================

export async function GET(request: NextRequest) {
  try {
    authenticate(request);

    const projects = await prisma.project.findMany({
      include: {
        company: true,
        employees: {
          include: {
            employee: true,
          },
        },
      },
      orderBy: {
        id: "asc",
      },
    });

    return NextResponse.json(projects);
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
// CREATE PROJECT
// =======================

export async function POST(request: NextRequest) {
  try {
    authenticate(request);

    const body = await request.json();

    const companyId = Number(body.companyId);

    // Check company
    const company = await prisma.company.findUnique({
      where: {
        id: companyId,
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

    const project = await prisma.project.create({
      data: {
        name: body.name,
        description: body.description,
        startDate: new Date(body.startDate),
        endDate: body.endDate
          ? new Date(body.endDate)
          : null,
        status: body.status || "PLANNED",
        companyId,
      },
    });

    return NextResponse.json(project, {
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