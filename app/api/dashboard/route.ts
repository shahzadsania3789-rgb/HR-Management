import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { authenticate } from "@/lib/auth";

// =======================
// DASHBOARD STATS
// =======================

export async function GET(request: NextRequest) {
  try {
    // JWT Authentication
    authenticate(request);

    // Total Counts
    const totalCompanies = await prisma.company.count();
    const totalEmployees = await prisma.employee.count();
    const totalProjects = await prisma.project.count();
    const totalDesignations = await prisma.designation.count();
    const totalSalaries = await prisma.salary.count();
    const totalUsers = await prisma.user.count();

    return NextResponse.json({
      totalCompanies,
      totalEmployees,
      totalProjects,
      totalDesignations,
      totalSalaries,
      totalUsers,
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