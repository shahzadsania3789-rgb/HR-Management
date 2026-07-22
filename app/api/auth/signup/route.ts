import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/hash";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    console.log("Request Body:", body);

    const {
      name,
      email,
      password,
      role,
      companyId,
    } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "All required fields are mandatory." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: "Invalid email format." },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { message: "Password must be at least 8 characters." },
        { status: 400 }
      );
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { message: "Email already registered." },
        { status: 409 }
      );
    }

    // Check company if companyId is provided
    if (companyId !== undefined && companyId !== null) {
      const company = await prisma.company.findUnique({
        where: {
          id: Number(companyId),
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

    const passwordHash = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role: role ?? "HR",
        companyId: companyId ? Number(companyId) : null,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        companyId: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        message: "User created successfully.",
        user,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error("Signup Error:", error);

    return NextResponse.json(
      {
        message: "Internal Server Error",
        error: String(error),
      },
      {
        status: 500,
      }
    );
  }
}