# TypeScript Cheat Sheet

Шпаргалка по основах TypeScript: типи, tsconfig, interfaces, alias, union types, type casting.

---

## 1. Різниця між TS і JS

```typescript
// JS — без перевірки типів, помилка виявиться тільки в рантаймі
function add(a, b) {
  return a + b;
}
add(5, "10"); // "510" — тихо зламалось, TS би це відловив

// TS — компілятор ловить помилку ще до запуску
function addTS(a: number, b: number): number {
  return a + b;
}
addTS(5, "10"); // ❌ Error: Argument of type 'string' is not assignable to parameter of type 'number'
```

TS = JS + статична типізація. Компілюється (`tsc`) в звичайний JS, який виконується в браузері/Node.

---

## 2. tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",          // до якої версії JS компілювати
    "module": "commonjs",        // система модулів
    "strict": true,              // вмикає всі строгі перевірки типів
    "esModuleInterop": true,     // сумісність import/require
    "skipLibCheck": true,        // не перевіряти типи в .d.ts бібліотек (швидше)
    "outDir": "./dist",          // куди складати скомпільований JS
    "rootDir": "./src",          // де лежать вихідники
    "resolveJsonModule": true,   // дозволяє import json файлів
    "moduleResolution": "node"   // як шукати модулі (актуально для Playwright)
  },
  "include": ["src/**/*.ts"],
  "exclude": ["node_modules", "dist"]
}
```

---

## 3. Типи в TS

```typescript
// Примітиви
let name: string = "Ivan";
let age: number = 25;
let isActive: boolean = true;
let id: null = null;
let value: undefined = undefined;

// Спеціальні типи
let data: any = "може бути будь-чим"; // уникати, вимикає перевірку типів
let result: unknown = fetchData();     // безпечніший за any, треба звузити тип перед використанням
function log(): void {}                // функція нічого не повертає -- console.log
function fail(): never { throw new Error(); } // функція ніколи нормально не завершується
```

---

## 4. Як визначати типи

```typescript
// Явна анотація
let username: string = "qa_engineer";

// Type inference — TS сам визначає тип
let count = 10; // TS розуміє, що це number

// Для функцій
function multiply(a: number, b: number): number {
  return a * b;
}

// Для об'єктів
let user: { name: string; age: number } = { name: "Anna", age: 22 };
```

---

## 5. Масиви та кортежі (arrays and tuples)

```typescript
// Масив — усі елементи одного типу
let names: string[] = ["Anna", "Ivan"];
let scores: Array<number> = [90, 85, 100];

// Tuple — фіксована довжина, різні типи по позиціях
let user: [string, number] = ["Anna", 25]; 
let response: [number, string, boolean] = [200, "OK", true]; 

// Приклад для тестів API
type ApiResponse = [statusCode: number, body: string]; // дивись 7. Type alias
const res: ApiResponse = [200, '{"status":"success"}'];
```

---

## 6. Interfaces

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  isActive?: boolean; // необов'язкове поле
  readonly createdAt: string; // тільки для читання, не можна змінити після створення
}

const user: User = {
  id: 1,
  name: "Ivan",
  email: "ivan@test.com",
  createdAt: "2026-01-01",
};

// Interface для функції (корисно для Page Object методів)
interface LoginPage {
  login(username: string, password: string): Promise<void>;
}
```

---

## 7. Type alias

```typescript
type ID = number | string;

type User = {
  id: ID;
  name: string;
};

// Alias для функції
type ClickHandler = (element: string) => Promise<void>;

// Різниця з interface: alias може описувати примітиви, union, tuple тощо
type Status = "success" | "error" | "pending"; // interface так не може
```

---

## 8. Union types

```typescript
// Значення може бути одним із кількох типів
let id: number | string;
id = 123;
id = "abc-123";

function printStatus(status: "success" | "error" | "pending") {
  console.log(status);
}
printStatus("success"); // ✅
printStatus("done");    // ❌ Error

// Корисно для локаторів різного типу
function click(locator: Locator | string) {
  // ...
}
```

---

## 9. Type casting (as)

```typescript
// Коли ти впевнений у типі краще, ніж компілятор
const input = document.getElementById("username") as HTMLInputElement;
input.value = "test@mail.com";

// В Playwright — типова ситуація з response.json()
const response = await request.get("/api/user");
const body = await response.json() as { id: number; name: string };

// Альтернативний синтаксис (не працює в .tsx файлах)
const value = <string>someValue;
```

---

## Interface vs Type alias — коротко

| | `interface` | `type` |
|---|---|---|
| Розширення | `extends` | `&` (intersection) |
| Union types | ❌ | ✅ |
| Примітиви/tuple | ❌ | ✅ |
| Declaration merging | ✅ (можна доповнювати) | ❌ |

## Джерела для поглиблення

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [tsconfig Reference](https://www.typescriptlang.org/tsconfig)
