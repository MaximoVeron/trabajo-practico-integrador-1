import { validationResult, matchedData } from "express-validator";

const applyValidations = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    console.log("Errores de validación:", errors.array());
    return res.status(400).json(errors);
  }

  req.vData = matchedData(req);
  console.log("Datos validados:", req.vData);
  next();
};

export default applyValidations;
