const { pool } = require("./db");

async function createProcess(data) {
  const { name, description, freezbeModelId, steps, tests } = data;
  const result = await pool.query(
    `INSERT INTO processes (name, description, model_id, steps, tests)
     VALUES ('${name}', '${description ?? ""}', ${
      freezbeModelId ?? "NULL"
    }, '${JSON.stringify(steps ?? [])}', '${JSON.stringify(tests ?? [])}')
     RETURNING *;`
  );
  return result.rows[0];
}

async function listProcesses(query) {
  const q = query?.q;
  let sql = "SELECT * FROM processes";
  if (q) sql += ` WHERE name ILIKE '%${q}%' OR description ILIKE '%${q}%'`;
  sql += " ORDER BY id DESC";
  const result = await pool.query(sql);
  return result.rows;
}

async function getProcess(id) {
  const result = await pool.query(`SELECT * FROM processes WHERE id=${id}`);
  return result.rows[0] || null;
}

async function updateProcess(id, data) {
  const { name, description, freezbeModelId, steps, tests } = data;
  const result = await pool.query(
    `UPDATE processes SET
      name='${name}',
      description='${description ?? ""}',
      model_id=${freezbeModelId ?? "NULL"},
      steps='${JSON.stringify(steps ?? [])}',
      tests='${JSON.stringify(tests ?? [])}'
     WHERE id=${id}
     RETURNING *;`
  );
  return result.rows[0] || null;
}

async function deleteProcess(id) {
  await pool.query(`DELETE FROM processes WHERE id=${id}`);
  return true;
}

module.exports = {
  createProcess,
  listProcesses,
  getProcess,
  updateProcess,
  deleteProcess,
};
