const { connectDB, sql } = require('./db');

async function getUsers() {
    const pool = await connectDB();
    if (!pool) return;

    try {
        const result = await pool.request()
            .query('SELECT * FROM Users'); // Замініть на вашу таблицю
        console.log('Результат запиту:', result.recordset);
    } catch (err) {
        console.error(' Помилка запиту:', err);
    } finally {
        sql.close(); // Закриває з’єднання
    }
}

getUsers();