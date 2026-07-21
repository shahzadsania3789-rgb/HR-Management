import {
  PrismaClient,
} from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // ===========================
  // DELETE OLD DATA
  // ===========================

  await prisma.projectEmployee.deleteMany();
  await prisma.salary.deleteMany();
  await prisma.project.deleteMany();
  await prisma.employee.deleteMany();
  await prisma.designation.deleteMany();
  await prisma.company.deleteMany();

  // ===========================
  // CREATE COMPANIES
  // ===========================

  const techSolutions = await prisma.company.create({
    data: {
      name: "Tech Solutions",
      email: "info@techsolutions.com",
      phone: "03001234567",
      address: "Lahore, Pakistan",
      website: "https://techsolutions.com",
      status: true,
    },
  });

  const digitalSoft = await prisma.company.create({
    data: {
      name: "Digital Soft",
      email: "info@digitalsoft.com",
      phone: "03111234567",
      address: "Islamabad, Pakistan",
      website: "https://digitalsoft.com",
      status: true,
    },
  });

  // ===========================
  // CREATE DESIGNATIONS
  // ===========================

  await prisma.designation.createMany({
    data: [
      {
        title: "Software Engineer",
        description: "Develops software applications.",
        companyId: techSolutions.id,
      },
      {
        title: "HR Manager",
        description: "Handles HR activities.",
        companyId: techSolutions.id,
      },
      {
        title: "Project Manager",
        description: "Manages software projects.",
        companyId: techSolutions.id,
      },
    ],
  });

  await prisma.designation.createMany({
    data: [
      {
        title: "Frontend Developer",
        description: "Builds frontend applications.",
        companyId: digitalSoft.id,
      },
      {
        title: "Backend Developer",
        description: "Develops backend APIs.",
        companyId: digitalSoft.id,
      },
      {
        title: "UI/UX Designer",
        description: "Designs UI and UX.",
        companyId: digitalSoft.id,
      },
    ],
  });

  // ===========================
  // GET DESIGNATIONS
  // ===========================

  const softwareEngineer = await prisma.designation.findFirst({
    where: {
      companyId: techSolutions.id,
      title: "Software Engineer",
    },
  });

  const hrManager = await prisma.designation.findFirst({
    where: {
      companyId: techSolutions.id,
      title: "HR Manager",
    },
  });

  const projectManager = await prisma.designation.findFirst({
    where: {
      companyId: techSolutions.id,
      title: "Project Manager",
    },
  });

  const frontendDeveloper = await prisma.designation.findFirst({
    where: {
      companyId: digitalSoft.id,
      title: "Frontend Developer",
    },
  });

  const backendDeveloper = await prisma.designation.findFirst({
    where: {
      companyId: digitalSoft.id,
      title: "Backend Developer",
    },
  });

  const uiuxDesigner = await prisma.designation.findFirst({
    where: {
      companyId: digitalSoft.id,
      title: "UI/UX Designer",
    },
  });

  if (
    !softwareEngineer ||
    !hrManager ||
    !projectManager ||
    !frontendDeveloper ||
    !backendDeveloper ||
    !uiuxDesigner
  ) {
    throw new Error("Designations not found.");
  }

 

    // ===========================
  // CREATE EMPLOYEES - COMPANY 1
  // ===========================

  const manager1 = await prisma.employee.create({
    data: {
      employeeCode: "EMP001",
      firstName: "Ali",
      lastName: "Khan",
      email: "ali@techsolutions.com",
      phone: "03001111111",
      address: "Lahore",
      joiningDate: new Date("2024-01-15"),
      status: "ACTIVE",
      companyId: techSolutions.id,
      designationId: projectManager.id,
    },
  });

  const emp2 = await prisma.employee.create({
    data: {
      employeeCode: "EMP002",
      firstName: "Ahmed",
      lastName: "Raza",
      email: "ahmed@techsolutions.com",
      phone: "03002222222",
      address: "Lahore",
      joiningDate: new Date("2024-02-01"),
      status: "ACTIVE",
      companyId: techSolutions.id,
      designationId: softwareEngineer.id,
      managerId: manager1.id,
    },
  });

  const emp3 = await prisma.employee.create({
    data: {
      employeeCode: "EMP003",
      firstName: "Hamza",
      lastName: "Ali",
      email: "hamza@techsolutions.com",
      phone: "03003333333",
      address: "Lahore",
      joiningDate: new Date("2024-02-10"),
      status: "ACTIVE",
      companyId: techSolutions.id,
      designationId: softwareEngineer.id,
      managerId: manager1.id,
    },
  });

  const emp4 = await prisma.employee.create({
    data: {
      employeeCode: "EMP004",
      firstName: "Usman",
      lastName: "Khalid",
      email: "usman@techsolutions.com",
      phone: "03004444444",
      address: "Lahore",
      joiningDate: new Date("2024-03-01"),
      status: "ACTIVE",
      companyId: techSolutions.id,
      designationId: hrManager.id,
      managerId: manager1.id,
    },
  });

  const emp5 = await prisma.employee.create({
    data: {
      employeeCode: "EMP005",
      firstName: "Bilal",
      lastName: "Iqbal",
      email: "bilal@techsolutions.com",
      phone: "03005555555",
      address: "Lahore",
      joiningDate: new Date("2024-03-15"),
      status: "ACTIVE",
      companyId: techSolutions.id,
      designationId: softwareEngineer.id,
      managerId: manager1.id,
    },
  });

  const emp6 = await prisma.employee.create({
    data: {
      employeeCode: "EMP006",
      firstName: "Saad",
      lastName: "Ahmed",
      email: "saad@techsolutions.com",
      phone: "03006666666",
      address: "Lahore",
      joiningDate: new Date("2024-04-01"),
      status: "ACTIVE",
      companyId: techSolutions.id,
      designationId: softwareEngineer.id,
      managerId: manager1.id,
    },
  });

  // ===========================
  // CREATE EMPLOYEES - COMPANY 2
  // ===========================

  const manager2 = await prisma.employee.create({
    data: {
      employeeCode: "EMP007",
      firstName: "Ayesha",
      lastName: "Malik",
      email: "ayesha@digitalsoft.com",
      phone: "03111111111",
      address: "Islamabad",
      joiningDate: new Date("2024-01-20"),
      status: "ACTIVE",
      companyId: digitalSoft.id,
      designationId: backendDeveloper.id,
    },
  });

  const emp8 = await prisma.employee.create({
    data: {
      employeeCode: "EMP008",
      firstName: "Fatima",
      lastName: "Noor",
      email: "fatima@digitalsoft.com",
      phone: "03112222222",
      address: "Islamabad",
      joiningDate: new Date("2024-02-05"),
      status: "ACTIVE",
      companyId: digitalSoft.id,
      designationId: frontendDeveloper.id,
      managerId: manager2.id,
    },
  });

  const emp9 = await prisma.employee.create({
    data: {
      employeeCode: "EMP009",
      firstName: "Hassan",
      lastName: "Ali",
      email: "hassan@digitalsoft.com",
      phone: "03113333333",
      address: "Islamabad",
      joiningDate: new Date("2024-02-20"),
      status: "ACTIVE",
      companyId: digitalSoft.id,
      designationId: backendDeveloper.id,
      managerId: manager2.id,
    },
  });

  const emp10 = await prisma.employee.create({
    data: {
      employeeCode: "EMP010",
      firstName: "Zain",
      lastName: "Ahmed",
      email: "zain@digitalsoft.com",
      phone: "03114444444",
      address: "Islamabad",
      joiningDate: new Date("2024-03-10"),
      status: "ACTIVE",
      companyId: digitalSoft.id,
      designationId: uiuxDesigner.id,
      managerId: manager2.id,
    },
  });

  const emp11 = await prisma.employee.create({
    data: {
      employeeCode: "EMP011",
      firstName: "Hira",
      lastName: "Khan",
      email: "hira@digitalsoft.com",
      phone: "03115555555",
      address: "Islamabad",
      joiningDate: new Date("2024-03-20"),
      status: "ACTIVE",
      companyId: digitalSoft.id,
      designationId: frontendDeveloper.id,
      managerId: manager2.id,
    },
  });

  const emp12 = await prisma.employee.create({
    data: {
      employeeCode: "EMP012",
      firstName: "Abdullah",
      lastName: "Tariq",
      email: "abdullah@digitalsoft.com",
      phone: "03116666666",
      address: "Islamabad",
      joiningDate: new Date("2024-04-05"),
      status: "ACTIVE",
      companyId: digitalSoft.id,
      designationId: backendDeveloper.id,
      managerId: manager2.id,
    },
  });

  console.log("✅ Employees seeded successfully.");


    // ===========================
  // CREATE PROJECTS
  // ===========================

  const hrPortal = await prisma.project.create({
    data: {
      name: "HR Portal",
      description: "Employee Management System",
      startDate: new Date("2026-01-01"),
      endDate: new Date("2026-06-30"),
      status: "IN_PROGRESS",
      companyId: techSolutions.id,
    },
  });

  const payrollSystem = await prisma.project.create({
    data: {
      name: "Payroll System",
      description: "Salary Management System",
      startDate: new Date("2026-02-01"),
      endDate: new Date("2026-08-31"),
      status: "PLANNED",
      companyId: techSolutions.id,
    },
  });

  const crm = await prisma.project.create({
    data: {
      name: "CRM System",
      description: "Customer Relationship Management",
      startDate: new Date("2026-01-15"),
      endDate: new Date("2026-09-30"),
      status: "IN_PROGRESS",
      companyId: digitalSoft.id,
    },
  });

  const inventorySystem = await prisma.project.create({
    data: {
      name: "Inventory System",
      description: "Inventory Management",
      startDate: new Date("2026-03-01"),
      endDate: new Date("2026-12-31"),
      status: "PLANNED",
      companyId: digitalSoft.id,
    },
  });

  // ===========================
  // PROJECT ASSIGNMENTS
  // ===========================

  await prisma.projectEmployee.createMany({
    data: [
      {
        projectId: hrPortal.id,
        employeeId: manager1.id,
        role: "Project Manager",
      },
      {
        projectId: hrPortal.id,
        employeeId: emp2.id,
        role: "Backend Developer",
      },
      {
        projectId: hrPortal.id,
        employeeId: emp3.id,
        role: "Frontend Developer",
      },
      {
        projectId: hrPortal.id,
        employeeId: emp4.id,
        role: "HR Coordinator",
      },
    ],
  });

  await prisma.projectEmployee.createMany({
    data: [
      {
        projectId: payrollSystem.id,
        employeeId: emp5.id,
        role: "Backend Developer",
      },
      {
        projectId: payrollSystem.id,
        employeeId: emp6.id,
        role: "Frontend Developer",
      },
      {
        projectId: payrollSystem.id,
        employeeId: manager1.id,
        role: "Project Lead",
      },
    ],
  });

  await prisma.projectEmployee.createMany({
    data: [
      {
        projectId: crm.id,
        employeeId: manager2.id,
        role: "Project Manager",
      },
      {
        projectId: crm.id,
        employeeId: emp8.id,
        role: "Frontend Developer",
      },
      {
        projectId: crm.id,
        employeeId: emp9.id,
        role: "Backend Developer",
      },
    ],
  });

  await prisma.projectEmployee.createMany({
    data: [
      {
        projectId: inventorySystem.id,
        employeeId: emp10.id,
        role: "UI/UX Designer",
      },
      {
        projectId: inventorySystem.id,
        employeeId: emp11.id,
        role: "Frontend Developer",
      },
      {
        projectId: inventorySystem.id,
        employeeId: emp12.id,
        role: "Backend Developer",
      },
      {
        projectId: inventorySystem.id,
        employeeId: manager2.id,
        role: "Technical Lead",
      },
    ],
  });

  console.log("✅ Projects and Project Assignments seeded successfully.");

  
    // ===========================
  // CREATE SALARY RECORDS
  // ===========================

  const salaryData = [
    {
      employee: manager1,
      companyId: techSolutions.id,
      month: 7,
      year: 2026,
      basicSalary: 120000,
      allowances: 15000,
      bonus: 10000,
      deductions: 5000,
      paymentStatus: "PAID" as const,
    },
    {
      employee: emp2,
      companyId: techSolutions.id,
      month: 7,
      year: 2026,
      basicSalary: 80000,
      allowances: 10000,
      bonus: 5000,
      deductions: 3000,
      paymentStatus: "PAID" as const,
    },
    {
      employee: emp3,
      companyId: techSolutions.id,
      month: 7,
      year: 2026,
      basicSalary: 78000,
      allowances: 8000,
      bonus: 4000,
      deductions: 2000,
      paymentStatus: "PENDING" as const,
    },
    {
      employee: emp4,
      companyId: techSolutions.id,
      month: 7,
      year: 2026,
      basicSalary: 70000,
      allowances: 7000,
      bonus: 3000,
      deductions: 1000,
      paymentStatus: "PAID" as const,
    },
    {
      employee: emp5,
      companyId: techSolutions.id,
      month: 7,
      year: 2026,
      basicSalary: 76000,
      allowances: 9000,
      bonus: 3500,
      deductions: 1500,
      paymentStatus: "PENDING" as const,
    },
    {
      employee: manager2,
      companyId: digitalSoft.id,
      month: 7,
      year: 2026,
      basicSalary: 125000,
      allowances: 15000,
      bonus: 12000,
      deductions: 5000,
      paymentStatus: "PAID" as const,
    },
    {
      employee: emp8,
      companyId: digitalSoft.id,
      month: 7,
      year: 2026,
      basicSalary: 82000,
      allowances: 9000,
      bonus: 4000,
      deductions: 2000,
      paymentStatus: "PAID" as const,
    },
    {
      employee: emp9,
      companyId: digitalSoft.id,
      month: 7,
      year: 2026,
      basicSalary: 85000,
      allowances: 10000,
      bonus: 5000,
      deductions: 2500,
      paymentStatus: "PENDING" as const,
    },
    {
      employee: emp10,
      companyId: digitalSoft.id,
      month: 7,
      year: 2026,
      basicSalary: 75000,
      allowances: 8000,
      bonus: 3000,
      deductions: 1500,
      paymentStatus: "PAID" as const,
    },
    {
      employee: emp11,
      companyId: digitalSoft.id,
      month: 7,
      year: 2026,
      basicSalary: 77000,
      allowances: 8500,
      bonus: 3500,
      deductions: 2000,
      paymentStatus: "CANCELLED" as const,
    },
  ];

  for (const salary of salaryData) {
    const netSalary =
      salary.basicSalary +
      salary.allowances +
      salary.bonus -
      salary.deductions;

    await prisma.salary.create({
      data: {
        employeeId: salary.employee.id,
        companyId: salary.companyId,
        month: salary.month,
        year: salary.year,
        basicSalary: salary.basicSalary,
        allowances: salary.allowances,
        bonus: salary.bonus,
        deductions: salary.deductions,
        netSalary,
        paymentStatus: salary.paymentStatus,
        paidAt:
          salary.paymentStatus === "PAID"
            ? new Date("2026-07-31")
            : null,
      },
    });
  }

  console.log("✅ Salary records seeded successfully.");
  console.log("🎉 Database seeded successfully!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });