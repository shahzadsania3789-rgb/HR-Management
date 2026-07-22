import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { authenticate } from "@/lib/auth";

// =======================
// GET DESIGNATION BY ID
// =======================

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    authenticate(request);

    const { id } = await params;

    const designation = await prisma.designation.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        company: true,
      },
    });

    if (!designation) {
      return NextResponse.json(
        {
          message: "Designation not found.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json(designation);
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
// UPDATE DESIGNATION
// =======================

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    authenticate(request);

    const { id } = await params;
    const body = await request.json();

    const designation = await prisma.designation.update({
      where: {
        id: Number(id),
      },
      data: {
        title: body.title,
        description: body.description,
      },
    });

    return NextResponse.json(designation);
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
// DELETE DESIGNATION
// =======================

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    authenticate(request);

    const { id } = await params;

    const employee = await prisma.employee.findFirst({
      where: {
        designationId: Number(id),
      },
    });

    if (employee) {
      return NextResponse.json(
        {
          message:
            "Cannot delete designation because employees are assigned.",
        },
        {
          status: 400,
        }
      );
    }

    await prisma.designation.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      message: "Designation deleted successfully.",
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