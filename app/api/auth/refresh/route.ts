import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  verifyRefreshToken,
  generateAccessToken,
} from "@/lib/jwt";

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

    // Verify JWT
    const decoded = verifyRefreshToken(refreshToken) as {
      userId: number;
      email: string;
      role: string;
    };

    // Check token exists in DB
    const savedToken = await prisma.refreshToken.findUnique({
      where: {
        token: refreshToken,
      },
    });

    if (!savedToken) {
      return NextResponse.json(
        {
          message: "Invalid refresh token.",
        },
        {
          status: 401,
        }
      );
    }

    // Check expiry
    if (savedToken.expiresAt < new Date()) {
      await prisma.refreshToken.delete({
        where: {
          id: savedToken.id,
        },
      });

      return NextResponse.json(
        {
          message: "Refresh token expired.",
        },
        {
          status: 401,
        }
      );
    }

    // Generate new access token
    const accessToken = generateAccessToken({
      userId: decoded.userId,
      email: decoded.email,
      role: decoded.role,
    });

    return NextResponse.json({
      accessToken,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Invalid refresh token.",
      },
      {
        status: 401,
      }
    );
  }
}