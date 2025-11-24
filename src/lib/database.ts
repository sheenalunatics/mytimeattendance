import sql from "mssql";

const sqlConfig: sql.config = {
  server: process.env.DB_HOST || "",
  database: process.env.DB_DATABASE || "",
  user: process.env.DB_USERNAME || "",
  password: process.env.DB_PASSWORD || "",
  port: parseInt(process.env.DB_PORT || "1433"),
  options: {
    encrypt: false,
    trustServerCertificate: true,
    enableArithAbort: true,
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },
};

let pool: sql.ConnectionPool | null = null;

export const getSqlConnection = async (): Promise<sql.ConnectionPool> => {
  try {
    if (pool && pool.connected) {
      return pool;
    }

    pool = await sql.connect(sqlConfig);
    return pool;
  } catch (error) {
    console.error("Database connection failed:", error);
    throw new Error("Failed to connect to database");
  }
};

export const closeSqlConnection = async (): Promise<void> => {
  try {
    if (pool && pool.connected) {
      await pool.close();
      pool = null;
    }
  } catch (error) {
    console.error("Error closing database connection:", error);
  }
};
