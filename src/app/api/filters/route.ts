import { NextResponse } from "next/server";
import { getSqlConnection } from "@/lib/database";
import { FilterOption } from "@/types";
import sql from "mssql";

export async function GET() {
  try {
    const pool = await getSqlConnection();

    const usersRequest = new sql.Request(pool);
    const usersResult = await usersRequest.query(`
      SELECT DISTINCT ID, Name
      FROM NGAC_USERINFO
      WHERE ID IS NOT NULL AND Name IS NOT NULL
      ORDER BY Name
    `);

    const departmentsRequest = new sql.Request(pool);
    const departmentsResult = await departmentsRequest.query(`
      SELECT DISTINCT Department
      FROM NGAC_USERINFO
      WHERE Department IS NOT NULL
      ORDER BY Department
    `);

    const users: FilterOption[] = [
      { value: "all", label: "ทั้งหมด" },
      ...usersResult.recordset.map((row: any) => ({
        value: row.ID,
        label: `${row.Name} (${row.ID})`,
      })),
    ];

    const departments: FilterOption[] = [
      { value: "all", label: "ทั้งหมด" },
      ...departmentsResult.recordset.map((row: any) => ({
        value: row.Department,
        label: row.Department,
      })),
    ];

    return NextResponse.json({
      data: {
        users,
        departments,
      },
      message: "Filter options retrieved successfully",
    });
  } catch (error) {
    console.error("Error fetching filter options:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch filter options",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
