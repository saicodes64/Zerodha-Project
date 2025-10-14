## 📌 Naming Conventions (Consistency Guide)

This project follows consistent naming conventions to maintain clarity and readability.

### 1. Folders

- Use **lowercase-plural**
  - Examples: `controllers/`, `routes/`, `models/`, `services/`

### 2. Files

- **camelCase.js** for regular files
  - Example: `userController.js`, `stockService.js`
- **PascalCase.js** for classes or models
  - Example: `User.js`, `Stock.js`

### 3. Classes & Models

- **PascalCase**

```js
class User { ... }
class Stock { ... }

```

class User { ... }
class Stock { ... }

4. Variables & Functions
   • camelCase

const stockPrice = 100;
function getStockData() { ... }

5. Constants & ENV Keys
   • UPPER_SNAKE_CASE

const MAX_RETRIES = 5;
process.env.API_KEY

6. API Routes
   • Use kebab-case, plural nouns

GET /api/users
GET /api/stocks/:symbol

⸻
