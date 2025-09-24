const service = require("../services/modelService");

module.exports = {
  async create(req, res) {
    try {
      const row = await service.createModel(req.body);
      res.json(row);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  },
  async list(req, res) {
    try {
      const rows = await service.listModels(req.query);
      res.json(rows);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  },
  async get(req, res) {
    try {
      const row = await service.getModel(req.params.id);
      if (!row) return res.status(404).json({ error: "Not found" });
      res.json(row);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  },
  async update(req, res) {
    try {
      const row = await service.updateModel(req.params.id, req.body);
      if (!row) return res.status(404).json({ error: "Not found" });
      res.json(row);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  },
  async remove(req, res) {
    try {
      await service.deleteModel(req.params.id);
      res.json({ ok: true });
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  },
};
