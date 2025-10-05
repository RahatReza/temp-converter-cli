// index.js

const { Command } = require('commander');
const { TempInputSchema } = require('./validate');
const { celsiusToFahrenheit, fahrenheitToCelsius } = require('./converter');
const { logConversion } = require('./logger');

const program = new Command();

program
  .name('temp-converter')
  .description('CLI to convert temperatures with audit logging')
  .version('1.0.0')
  .argument('<value>', 'temperature value (number)')
  .option('-f, --from <unit>', 'input unit: C or F', 'C')
  .option('-t, --to <unit>', 'output unit: C or F', 'F')
  .action((valueStr, options) => {
    try {
      const value = parseFloat(valueStr);
      if (isNaN(value)) {
        throw new Error('Value must be a number');
      }

      const input = TempInputSchema.parse({
        value,
        from: options.from.toUpperCase(),
        to: options.to.toUpperCase(),
      });

      let result;
      if (input.from === 'C' && input.to === 'F') {
        result = celsiusToFahrenheit(input.value);
      } else if (input.from === 'F' && input.to === 'C') {
        result = fahrenheitToCelsius(input.value);
      }

      console.log(`${input.value}°${input.from} = ${result.toFixed(2)}°${input.to}`);

      // Log to SQLite
      logConversion(input.value, input.from, result, input.to);

    } catch (error) {
      if (error instanceof Error) {
        console.error('❌ Validation Error:', error.message);
        process.exit(1);
      }
      console.error('❌ Unexpected error:', error);
      process.exit(1);
    }
  });

program.parse();