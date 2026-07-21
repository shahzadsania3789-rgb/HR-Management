import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


// =======================
// GET ALL SALARIES
// =======================

export async function GET() {
  try {

    const salaries = await prisma.salary.findMany({

      include: {
        employee: true,
        company: true,
      },

      orderBy: {
        id: "asc",
      },

    });


    return NextResponse.json(salaries);


  } catch (error) {

    console.error(error);


    return NextResponse.json(
      {
        message: "Failed to fetch salaries."
      },
      {
        status: 500
      }
    );

  }
}





// =======================
// CREATE SALARY
// =======================

export async function POST(request: Request) {

  try {

    const body = await request.json();



    const employeeId = Number(body.employeeId);
    const companyId = Number(body.companyId);



    // Check employee

    const employee = await prisma.employee.findUnique({

      where: {
        id: employeeId,
      },

    });



    if (!employee) {

      return NextResponse.json(
        {
          message: "Employee not found."
        },
        {
          status:404
        }
      );

    }



    // Check company

    const company = await prisma.company.findUnique({

      where:{
        id: companyId
      }

    });



    if(!company){

      return NextResponse.json(
        {
          message:"Company not found."
        },
        {
          status:404
        }
      );

    }




    // Employee belongs to company check

    if(employee.companyId !== companyId){

      return NextResponse.json(
        {
          message:
          "Employee does not belong to this company."
        },
        {
          status:400
        }
      );

    }




    // Duplicate salary check

    const existingSalary =
      await prisma.salary.findUnique({

        where:{
          employeeId_month_year:{
            employeeId,
            month:Number(body.month),
            year:Number(body.year),
          }
        }

      });



    if(existingSalary){

      return NextResponse.json(
        {
          message:
          "Salary already exists for this month."
        },
        {
          status:400
        }
      );

    }




    // Calculate net salary

    const netSalary =
      Number(body.basicSalary)
      +
      Number(body.allowances || 0)
      +
      Number(body.bonus || 0)
      -
      Number(body.deductions || 0);





    const salary = await prisma.salary.create({

      data:{

        employeeId,

        companyId,

        month:Number(body.month),

        year:Number(body.year),

        basicSalary:Number(body.basicSalary),

        allowances:Number(body.allowances || 0),

        bonus:Number(body.bonus || 0),

        deductions:Number(body.deductions || 0),

        netSalary,

        paymentStatus:
          body.paymentStatus || "PENDING",

        paidAt:
          body.paidAt
          ? new Date(body.paidAt)
          : null,

      }

    });



    return NextResponse.json(
      salary,
      {
        status:201
      }
    );



  } catch(error){

    console.error(error);


    return NextResponse.json(
      {
        message:"Failed to create salary."
      },
      {
        status:500
      }
    );

  }

}