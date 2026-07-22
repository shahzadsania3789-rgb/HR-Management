import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { authenticate } from "@/lib/auth";

// =======================
// GET SALARY BY ID
// =======================

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    authenticate(request);

    const { id } = await params;

    const salary = await prisma.salary.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        employee: true,
        company: true,
      },
    });

    if (!salary) {
      return NextResponse.json(
        {
          message: "Salary not found.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json(salary);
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
// UPDATE SALARY
// =======================

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    authenticate(request);

    const { id } = await params;
    const body = await request.json();

    const basicSalary = Number(body.basicSalary);
    const allowances = Number(body.allowances || 0);
    const bonus = Number(body.bonus || 0);
    const deductions = Number(body.deductions || 0);

    const netSalary =
      basicSalary +
      allowances +
      bonus -
      deductions;

    const salary = await prisma.salary.update({
      where: {
        id: Number(id),
      },
      data: {
        month: body.month
          ? Number(body.month)
          : undefined,

        year: body.year
          ? Number(body.year)
          : undefined,

        basicSalary: body.basicSalary
          ? basicSalary
          : undefined,

        allowances,

        bonus,

        deductions,

        netSalary,

        paymentStatus:
          body.paymentStatus || undefined,

        paidAt: body.paidAt
          ? new Date(body.paidAt)
          : undefined,
      },
    });

    return NextResponse.json(salary);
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
// DELETE SALARY
// =======================

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    authenticate(request);

    const { id } = await params;

    await prisma.salary.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      message: "Salary deleted successfully.",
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