# 🌡️ Temp Converter CLI  

**A production-ready, auditable temperature conversion tool for developers and teams**  

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)  
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-blue)](https://nodejs.org/)  
[![SQLite](https://img.shields.io/badge/SQLite-Audit_Logging-9c4668)](https://www.sqlite.org/)  

Built by **[@RahatReza](https://github.com/RahatReza)** as **Level 1** of the [Vive Coding 90-Level Curriculum](https://github.com/RahatReza/vive-coding)

---

## ✨ Features

- 🔁 Convert between **Celsius (°C)** and **Fahrenheit (°F)**
- 🛡️ **Strict input validation** using Zod (blocks invalid units or non-numeric values)
- 📝 **Automatic audit logging** to a local SQLite database (`audit.db`) with timestamps
- 🖥️ Clean, minimal CLI interface — no debug noise
- 💼 Ready for **freelance gigs** or **product sales**

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher

### Install & Run
```powershell
git clone https://github.com/RahatReza/temp-converter-cli.git
cd temp-converter-cli
npm install
node index.js 100 -f C -t F
Output:

100°C = 212.00°F


All conversions are silently logged to audit.db for compliance and debugging.

🛠️ Usage
node index.js <value> [options]

Arguments
Argument	Description	Example
<value>	Temperature (numeric)	25
Options
Option	Alias	Description	Default
`--from <C	F>`	-f	Input unit
`--to <C	F>`	-t	Output unit
--help	-h	Show help message	—
📘 Examples
# Convert 32°F to Celsius
node index.js 32 -f F -t C

# Convert 0°C to Fahrenheit
node index.js 0 -f C -t F


💡 Output Examples:

32°F = 0.00°C
0°C = 32.00°F

❌ Error Handling

Invalid inputs are gracefully rejected:

node index.js abc -f C -t F
# ❌ Validation Error: Value must be a number

🗃️ Audit Log Schema

All conversions are automatically stored in audit.db:

Column	Type	Example
id	INTEGER	1
input_value	REAL	100
input_unit	TEXT	"C"
output_value	REAL	212
output_unit	TEXT	"F"
timestamp	DATETIME	2024-06-05 14:30:00

🔍 View Logs:
Use the SQLite Viewer extension in VS Code or any SQLite GUI.

💰 Monetization Ready

This project is designed for immediate commercialization:

💵 Gumroad: Sell as a $29 CLI productivity tool

💼 Fiverr: Offer “Add SQLite audit logging to your Node.js CLI app” for $100/gig

Perfect for:

DevOps engineers needing auditable tools

Startups requiring compliant CLI utilities

Freelancers building custom CLI solutions

📦 Project Structure
temp-converter-cli/
├── index.js          # CLI entry (Commander)
├── converter.js      # Pure conversion logic
├── validate.js       # Zod input validation
├── logger.js         # Silent SQLite logger
├── db.js             # SQLite setup
├── audit.db          # Auto-generated audit log
├── package.json
└── README.md

📜 License

MIT © RahatReza
See the LICENSE file for details.