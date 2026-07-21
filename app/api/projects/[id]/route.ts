import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// =======================
// GET PROJECT BY ID
// =======================

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const project = await prisma.project.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        company: true,
        employees: {
          include: {
            employee: true,
          },
        },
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

    return NextResponse.json(project);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to fetch project.",
      },
      {
        status: 500,
      }
    );
  }
}

// =======================
// UPDATE PROJECT
// =======================

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const body = await request.json();

    // Check company if provided

    if (body.companyId) {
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
    }

    const project = await prisma.project.update({
      where: {
        id: Number(id),
      },
      data: {
        name: body.name || undefined,

        description: body.description,

        startDate: body.startDate
          ? new Date(body.startDate)
          : undefined,

        endDate: body.endDate
          ? new Date(body.endDate)
          : null,

        status: body.status || undefined,

        companyId: body.companyId
          ? Number(body.companyId)
          : undefined,
      },
    });

    return NextResponse.json(project);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to update project.",
      },
      {
        status: 500,
      }
    );
  }
}

// =======================
// DELETE PROJECT
// =======================

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const projectId = Number(id);

    // Check employee assignments

    const assignment = await prisma.projectEmployee.findFirst({
      where: {
        projectId,
      },
    });

    if (assignment) {
      return NextResponse.json(
        {
          message:
            "Cannot delete project because employees are assigned.",
        },
        {
          status: 409,
        }
      );
    }

    await prisma.project.delete({
      where: {
        id: projectId,
      },
    });

    return NextResponse.json({
      message: "Project deleted successfully.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to delete project.",
      },
      {
        status: 500,
      }
    );
  }
}