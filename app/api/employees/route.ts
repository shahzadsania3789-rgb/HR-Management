import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { authenticate } from "@/lib/auth";

// =======================
// GET ALL EMPLOYEES
// =======================

export async function GET(request: NextRequest) {
  try {
    authenticate(request);

    const employees = await prisma.employee.findMany({
      include: {
        company: true,
        designation: true,
        manager: true,
      },
      orderBy: {
        id: "asc",
      },
    });

    return NextResponse.json(employees);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Authentication required." },
      { status: 401 }
    );
  }
}

// =======================
// CREATE EMPLOYEE
// =======================

export async function POST(request: NextRequest) {
  try {
    authenticate(request);

    const body = await request.json();

    const companyId = Number(body.companyId);
    const designationId = Number(body.designationId);
    const managerId = body.managerId
      ? Number(body.managerId)
      : null;

    // =======================
    // CHECK DUPLICATE EMAIL
    // =======================

    const existingEmail = await prisma.employee.findUnique({
      where: {
        email: body.email,
      },
    });

    if (existingEmail) {
      return NextResponse.json(
        {
          message: "Email already exists.",
        },
        {
          status: 400,
        }
      );
    }

    // =======================
    // CHECK DUPLICATE EMPLOYEE CODE
    // =======================

    const existingCode = await prisma.employee.findUnique({
      where: {
        employeeCode: body.employeeCode,
      },
    });

    if (existingCode) {
      return NextResponse.json(
        {
          message: "Employee code already exists.",
        },
        {
          status: 400,
        }
      );
    }

    // =======================
    // CHECK COMPANY EXISTS
    // =======================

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

    // =======================
    // CHECK DESIGNATION BELONGS TO COMPANY
    // =======================

    const designation = await prisma.designation.findFirst({
      where: {
        id: designationId,
        companyId: companyId,
      },
    });

    if (!designation) {
      return NextResponse.json(
        {
          message:
            "Designation does not belong to this company.",
        },
        {
          status: 400,
        }
      );
    }

    // =======================
    // CREATE EMPLOYEE
    // =======================

    const employee = await prisma.employee.create({
      data: {
        employeeCode: body.employeeCode,
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        phone: body.phone,
        address: body.address,
        joiningDate: new Date(body.joiningDate),
        status: body.status || "ACTIVE",
        companyId,
        designationId,
        managerId,
      },
    });

    return NextResponse.json(employee, {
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