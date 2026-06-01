export function crudController(Model) {
  return {
    list: async (_req, res, next) => {
      try {
        res.json(await Model.find().sort({ createdAt: -1 }));
      } catch (error) {
        next(error);
      }
    },
    create: async (req, res, next) => {
      try {
        res.status(201).json(await Model.create(req.body));
      } catch (error) {
        next(error);
      }
    },
    update: async (req, res, next) => {
      try {
        const doc = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!doc) return res.status(404).json({ message: "Resource not found" });
        res.json(doc);
      } catch (error) {
        next(error);
      }
    },
    remove: async (req, res, next) => {
      try {
        const doc = await Model.findByIdAndDelete(req.params.id);
        if (!doc) return res.status(404).json({ message: "Resource not found" });
        res.json({ message: "Resource deleted" });
      } catch (error) {
        next(error);
      }
    }
  };
}
