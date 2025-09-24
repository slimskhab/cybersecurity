const { pool } = require("./db");

// Intentionally vulnerable raw SQL
async function createIngredient(data) {
  const { name, description } = data;
  const result = await pool.query(
    `INSERT INTO ingredients (name, description) VALUES ('${name}', '${
      description ?? ""
    }') RETURNING *;`
  );
  return result.rows[0];
}

async function listIngredients(query) {
  const q = query?.q;
  let sql = "SELECT * FROM ingredients";
  if (q) sql += ` WHERE name ILIKE '%${q}%' OR description ILIKE '%${q}%'`;
  sql += " ORDER BY id DESC";
  const result = await pool.query(sql);
  return result.rows;
}

async function getIngredient(id) {
  const result = await pool.query(`SELECT * FROM ingredients WHERE id=${id}`);
  return result.rows[0] || null;
}

async function updateIngredient(id, data) {
  const { name, description } = data;
  const result = await pool.query(
    `UPDATE ingredients SET name='${name}', description='${
      description ?? ""
    }' WHERE id=${id} RETURNING *;`
  );
  return result.rows[0] || null;
}

async function deleteIngredient(id) {
  await pool.query(`DELETE FROM ingredients WHERE id=${id}`);
  return true;
}

module.exports = {
  createIngredient,
  listIngredients,
  getIngredient,
  updateIngredient,
  deleteIngredient,
};
