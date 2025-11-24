import { NextRequest, NextResponse } from "next/server";
import { getSqlConnection } from "@/lib/database";
import { AuthLogFilter, AuthLogRecord } from "@/types";
import { startOfDayThailand, endOfDayThailand } from "@/lib/date-utils";
import sql from "mssql";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const filters: AuthLogFilter = {
      startDate: searchParams.get("startDate") || undefined,
      endDate: searchParams.get("endDate") || undefined,
      userId: searchParams.get("userId") || undefined,
      department: searchParams.get("department") || undefined,
    };

    const pool = await getSqlConnection();

    let query = `
      SELECT TOP 1000
        al.IndexKey,
        al.UserID,
        u.Name,
        al.TerminalID,
        al.TransactionTime,
        al.AuthResult,
        al.AuthType,
        u.Department         
      FROM NGAC_AUTHLOG al
      LEFT JOIN NGAC_USERINFO u ON al.UserID = u.ID
      WHERE 1=1
    `;

    const request_sql = new sql.Request(pool);

    if (filters.startDate) {
      query += ` AND al.TransactionTime >= @startDate`;
      request_sql.input(
        "startDate",
        sql.DateTime,
        startOfDayThailand(filters.startDate)
      );
    }

    if (filters.endDate) {
      query += ` AND al.TransactionTime <= @endDate`;
      request_sql.input(
        "endDate",
        sql.DateTime,
        endOfDayThailand(filters.endDate)
      );
    }

    if (filters.userId && filters.userId !== "all") {
      query += ` AND al.UserID = @userId`;
      request_sql.input("userId", sql.NVarChar, filters.userId);
    }

    if (filters.department && filters.department !== "all") {
      query += ` AND u.Department = @department`;
      request_sql.input("department", sql.NVarChar, filters.department);
    }

    query += ` ORDER BY al.TransactionTime DESC`;

    console.log("Executing query:", query);
    console.log("With filters:", filters);

    const result = await request_sql.query(query);

    const authLogs: AuthLogRecord[] = result.recordset.map((row: any) => ({
      IndexKey: row.IndexKey,
      UserID: row.UserID,
      Name: row.Name,
      TerminalID: row.TerminalID,
      TransactionTime: row.TransactionTime,
      AuthResult: row.AuthResult,
      AuthType: row.AuthType,
      Department: row.Department,
    }));

    return NextResponse.json({
      data: authLogs,
      count: authLogs.length,
      message: "Auth logs retrieved successfully",
    });
  } catch (error) {
    console.error("Error fetching auth logs:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch authentication logs",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
