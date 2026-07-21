# HR Management System

A full-stack HR Management System built with **Next.js 16**, **TypeScript**, **Prisma ORM**, and **PostgreSQL**.

The system allows administrators to manage companies, employees, designations, salaries, and projects through REST APIs.

---

# Tech Stack

## Frontend
- Next.js 16 (App Router)
- React
- TypeScript
- Tailwind CSS
- Lucide React

## Backend
- Next.js API Routes
- Prisma ORM
- PostgreSQL

---

# Features

## Company Management
- Create Company
- View Companies
- Update Company
- Delete Company

---

## Designation Management

- Create Designation
- View Designations
- Update Designation
- Delete Designation

---

## Employee Management

- Create Employee
- View Employees
- Update Employee
- Delete Employee

Validation includes:

- Unique Email
- Unique Employee Code
- Company Validation
- Designation Validation
- Manager Assignment

---

## Salary Management

- Create Salary
- View Salaries
- Update Salary
- Delete Salary

Features:

- Net Salary Calculation
- Payment Status
- Paid Date

---

## Project Management

- Create Project
- View Projects
- Update Project
- Delete Project

Supports:

- Project Status
- Employee Assignment
- Company Assignment

---

# Project Structure

```
src
│
├── app
│   ├── api
│   │
│   ├── dashboard
│   ├── login
│   └── layout.tsx
│
├── components
│   ├── companies
│   ├── employees
│   ├── designations
│   ├── salaries
│   ├── projects
│   ├── layout
│   └── ui
│
├── services
│
├── types
│
└── lib
      prisma.ts
```

---

# Database Schema

The application contains the following tables:

- Company
- Designation
- Employee
- Salary
- Project
- ProjectEmployee

---

# Relationships

Company

↓

Designation

↓

Employee

↓

Salary



Company

↓

Project

↓

ProjectEmployee

↓

Employee

---

# Installation

## 1 Clone Repository

```bash
git clone <repository-url>
```

---

## 2 Open Project

```bash
cd hr-management-system
```

---

## 3 Install Packages

```bash
npm install
```

---

## 4 Configure Environment

Create

```
.env
```

Add

```env
DATABASE_URL="postgresql://username:password@localhost:5432/hr_management"
```

---

## 5 Generate Prisma Client

```bash
npx prisma generate
```

---

## 6 Run Migration

```bash
npx prisma migrate dev
```

---

## 7 Start Development Server

```bash
npm run dev
```

Application:

```
http://localhost:3000
```

---

# Prisma Commands

Generate Client

```bash
npx prisma generate
```

Migration

```bash
npx prisma migrate dev
```

Open Prisma Studio

```bash
npx prisma studio
```

Reset Database

```bash
npx prisma migrate reset
```

---

# API Documentation

Base URL

```
http://localhost:3000/api
```

---

# Company APIs

## Get Companies

GET

```
/api/companies
```

Response

```json
[
  {
    "id":1,
    "name":"ABC Company",
    "email":"abc@gmail.com"
  }
]
```

---

## Create Company

POST

```
/api/companies
```

Request

```json
{
  "name":"ABC Company",
  "email":"abc@gmail.com",
  "phone":"03001234567",
  "address":"Lahore",
  "website":"https://abc.com"
}
```

Response

```json
{
  "message":"Company created successfully."
}
```

---

# Designation APIs

## Get Designations

GET

```
/api/designations
```

---

## Create Designation

POST

```
/api/designations
```

Request

```json
{
  "title":"Software Engineer",
  "description":"Backend Developer",
  "companyId":1
}
```

---

# Employee APIs

## Get Employees

GET

```
/api/employees
```

---

## Get Employee By ID

GET

```
/api/employees/1
```

---

## Create Employee

POST

```
/api/employees
```

Request

```json
{
  "employeeCode":"EMP001",
  "firstName":"Ali",
  "lastName":"Khan",
  "email":"ali@example.com",
  "phone":"03001234567",
  "address":"Lahore",
  "joiningDate":"2026-07-20",
  "status":"ACTIVE",
  "companyId":1,
  "designationId":1,
  "managerId":null
}
```

Response

```json
{
  "message":"Employee created successfully."
}
```

---

## Update Employee

PUT

```
/api/employees/1
```

---

## Delete Employee

DELETE

```
/api/employees/1
```

---

# Salary APIs

## Get Salaries

GET

```
/api/salaries
```

---

## Create Salary

POST

```
/api/salaries
```

Request

```json
{
  "employeeId":1,
  "companyId":1,
  "month":7,
  "year":2026,
  "basicSalary":50000,
  "allowances":10000,
  "bonus":5000,
  "deductions":2000,
  "paymentStatus":"PAID"
}
```

---

## Update Salary

PUT

```
/api/salaries/1
```

---

## Delete Salary

DELETE

```
/api/salaries/1
```

---

# Project APIs

## Get Projects

GET

```
/api/projects
```

---

## Create Project

POST

```
/api/projects
```

Request

```json
{
  "name":"HR Portal",
  "description":"Employee Management System",
  "startDate":"2026-07-01",
  "endDate":"2026-12-01",
  "status":"IN_PROGRESS",
  "companyId":1
}
```

---

## Update Project

PUT

```
/api/projects/1
```

---

## Delete Project

DELETE

```
/api/projects/1
```

---

# HTTP Status Codes

| Code | Meaning |
|------|---------|
|200|Success|
|201|Created|
|400|Bad Request|
|404|Not Found|
|409|Duplicate Record|
|500|Internal Server Error|

---

# Validation

Employee

- Email must be unique
- Employee Code must be unique
- Company must exist
- Designation must belong to company

Salary

- One salary per employee per month
- Employee must exist
- Company must exist

Project

- Company must exist
- Valid Project Status

Designation

- Company must exist

---

# Module Explanation

## Companies Module

Stores company information and acts as the parent entity for employees, designations, salaries, and projects.

---

## Designations Module

Stores job titles within a company. Every employee is assigned a designation.

---

## Employees Module

Maintains employee profiles including personal information, company assignment, designation, manager hierarchy, and employment status.

---

## Salaries Module

Stores monthly salary records including basic salary, allowances, bonuses, deductions, payment status, and net salary.

---

## Projects Module

Manages company projects, project status, timelines, and employee assignments.

---

# Future Improvements

- JWT Authentication
- Role-Based Access Control (RBAC)
- File Uploads
- Attendance Module
- Leave Management
- Payroll Reports
- Dashboard Charts
- Email Notifications
- Search & Pagination
- Docker Deployment

---

# Author

**Sania Shahzad**

BS Computer Science

University of Gujrat