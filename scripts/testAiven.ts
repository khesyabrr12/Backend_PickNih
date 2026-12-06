import db from "../src/config/db";

async function testConnection() {
  try {
    const connection = await db.getConnection();

    const [rows] = await connection.query(
      "SELECT DATABASE() AS database_name, NOW() AS server_time",
    );

    console.log("Berhasil terhubung ke Aiven!");
    console.log(rows);

    connection.release();
  } catch (error) {
    console.error("Gagal terhubung ke Aiven:", error);
    process.exitCode = 1;
  } finally {
    await db.end();
  }
}

testConnection();