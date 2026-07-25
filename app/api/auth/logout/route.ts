import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const refreshToken = body.refreshToken;

    if (!refreshToken) {
      return NextResponse.json(
        {
          message: "Refresh token is required.",
        },
        {
          status: 400,
        }
      );
    }

    const existingToken = await prisma.refreshToken.findUnique({
      where: {
        token: refreshToken,
      },
    });

    if (!existingToken) {
      return NextResponse.json(
        {
          message: "Already logged out.",
        },
        {
          status: 200,
        }
      );
    }

    await prisma.refreshToken.delete({
      where: {
        token: refreshToken,
      },
    });

    return NextResponse.json({
      message: "Logout successful.",
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Logout failed.",
      },
      {
        status: 500,
      }
    );
  }
}