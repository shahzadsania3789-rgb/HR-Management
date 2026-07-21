import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// =======================
// REMOVE EMPLOYEE FROM PROJECT
// =======================

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const body = await request.json();

    const projectId = Number(id);
    const employeeId = Number(body.employeeId);

    const assignment =
      await prisma.projectEmployee.findUnique({
        where: {
          projectId_employeeId: {
            projectId,
            employeeId,
          },
        },
      });

    if (!assignment) {
      return NextResponse.json(
        {
          message:
            "Assignment not found.",
        },
        {
          status: 404,
        }
      );
    }

    await prisma.projectEmployee.delete({
      where: {
        id: assignment.id,
      },
    });

    return NextResponse.json({
      message:
        "Employee removed from project successfully.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message:
          "Failed to remove employee from project.",
      },
      {
        status: 500,
      }
    );
  }
}