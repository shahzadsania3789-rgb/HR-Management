import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { authenticate } from "@/lib/auth";

// =======================
// GET EMPLOYEE BY ID
// =======================

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    authenticate(request);

    const { id } = await params;
    const employeeId = Number(id);

    const employee = await prisma.employee.findUnique({
      where: {
        id: employeeId,
      },
      include: {
        company: true,
        designation: true,
        manager: true,
        subordinates: true,
        salaries: true,
        projectAssignments: {
          include: {
            project: true,
          },
        },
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

    return NextResponse.json(employee);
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
// UPDATE EMPLOYEE
// =======================

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    authenticate(request);

    const { id } = await params;
    const employeeId = Number(id);

    const body = await request.json();

    const managerId = body.managerId
      ? Number(body.managerId)
      : null;

    // Employee cannot become own manager

    if (managerId === employeeId) {
      return NextResponse.json(
        {
          message: "Employee cannot be their own manager.",
        },
        {
          status: 400,
        }
      );
    }

    const employee = await prisma.employee.update({
      where: {
        id: employeeId,
      },
      data: {
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        phone: body.phone,
        address: body.address,
        joiningDate: body.joiningDate
          ? new Date(body.joiningDate)
          : undefined,
        status: body.status || undefined,
        companyId: body.companyId
          ? Number(body.companyId)
          : undefined,
        designationId: body.designationId
          ? Number(body.designationId)
          : undefined,
        managerId: managerId,
      },
    });

    return NextResponse.json(employee);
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
// DELETE EMPLOYEE
// =======================

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    authenticate(request);

    const { id } = await params;
    const employeeId = Number(id);

    // Check salary records

    const salary = await prisma.salary.findFirst({
      where: {
        employeeId,
      },
    });

    if (salary) {
      return NextResponse.json(
        {
          message:
            "Cannot delete employee because salary records exist.",
        },
        {
          status: 409,
        }
      );
    }

    // Check project assignments

    const assignment =
      await prisma.projectEmployee.findFirst({
        where: {
          employeeId,
        },
      });

    if (assignment) {
      return NextResponse.json(
        {
          message:
            "Cannot delete employee because project assignments exist.",
        },
        {
          status: 409,
        }
      );
    }

    await prisma.employee.delete({
      where: {
        id: employeeId,
      },
    });

    return NextResponse.json({
      message: "Employee deleted successfully.",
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