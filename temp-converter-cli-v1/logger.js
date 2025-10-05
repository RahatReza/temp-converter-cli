// logger.js
const db = require('./db');

function logConversion(inputValue, inputUnit, outputValue, outputUnit) {
  const stmt = db.prepare(`
    INSERT INTO conversions (input_value, input_unit, output_value, output_unit)
    VALUES (?, ?, ?, ?)
  `);
  stmt.run(inputValue, inputUnit, outputValue, outputUnit);
  
}

module.exports = { logConversion };