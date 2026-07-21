import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// =======================
// ASSIGN EMPLOYEE TO PROJECT
// =======================

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const body = await request.json();

    const projectId = Number(id);
    const employeeId = Number(body.employeeId);

    // Check project

    const project = await prisma.project.findUnique({
      where: {
        id: projectId,
      },
    });

    if (!project) {
      return NextResponse.json(
        {
          message: "Project not found.",
        },
        {
          status: 404,
        }
      );
    }

    // Check employee

    const employee = await prisma.employee.findUnique({
      where: {
        id: employeeId,
      },
    });

    if (!employee) {
      return NextResponse.json(
        {
          message: "Employee not found.",
        },
        {
          status: 404,
        }
      );
    }

    // Same company check

    if (employee.companyId !== project.companyId) {
      return NextResponse.json(
        {
          message:
            "Employee and Project belong to different companies.",
        },
        {
          status: 400,
        }
      );
    }

    // Duplicate assignment check

    const existingAssignment =
      await prisma.projectEmployee.findUnique({
        where: {
          projectId_employeeId: {
            projectId,
            employeeId,
          },
        },
      });

    if (existingAssignment) {
      return NextResponse.json(
        {
          message:
            "Employee is already assigned to this project.",
        },
        {
          status: 409,
        }
      );
    }

    const assignment =
      await prisma.projectEmployee.create({
        data: {
          projectId,
          employeeId,
          role: body.role,
        },
      });

    return NextResponse.json(assignment, {
      status: 201,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message:
          "Failed to assign employee.",
      },
      {
        status: 500,
      }
    );
  }
}