const { pool } = require("./db");

async function createModel(data) {
  const { name, description, pUHT, range, ingredients, weight } = data;
  const result = await pool.query(
    `INSERT INTO models (name, description, puht, range, ingredients, weights)
     VALUES ('${name}', '${description ?? ""}', ${pUHT ?? "NULL"}, '${
      range ?? ""
    }', '${JSON.stringify(ingredients ?? [])}', '${JSON.stringify(
      weight ?? []
    )}')
     RETURNING *;`
  );
  return result.rows[0];
}

async function listModels(query) {
  const q = query?.q;
  let sql = "SELECT * FROM models";
  if (q)
    sql += ` WHERE name ILIKE '%${q}%' OR description ILIKE '%${q}%' OR range ILIKE '%${q}%'`;
  sql += " ORDER BY id DESC";
  const result = await pool.query(sql);
  return result.rows;
}

async function getModel(id) {
  const result = await pool.query(`SELECT * FROM models WHERE id=${id}`);
  return result.rows[0] || null;
}

async function updateModel(id, data) {
  const { name, description, pUHT, range, ingredients, weight } = data;
  const result = await pool.query(
    `UPDATE models SET
      name='${name}',
      description='${description ?? ""}',
      puht=${pUHT ?? "NULL"},
      range='${range ?? ""}',
      ingredients='${JSON.stringify(ingredients ?? [])}',
      weights='${JSON.stringify(weight ?? [])}'
     WHERE id=${id}
     RETURNING *;`
  );
  return result.rows[0] || null;
}

async function deleteModel(id) {
  await pool.query(`DELETE FROM models WHERE id=${id}`);
  return true;
}

module.exports = {
  createModel,
  listModels,
  getModel,
  updateModel,
  deleteModel,
};
