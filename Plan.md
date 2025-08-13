# Todo List Web Application Development Plan

## Project Overview
สร้าง Todo List Web Application ด้วย Full-Stack Technology:
- **Frontend**: React.js
- **Backend**: Express.js (Node.js)
- **Database**: MySQL (Docker)

## Architecture Overview
```
┌─────────────┐    HTTP/REST    ┌─────────────┐    MySQL    ┌─────────────┐
│   React     │ ──────────────→ │  Express.js │ ───────────→│   MySQL     │
│  Frontend   │ ←────────────── │   Backend   │ ←─────────── │  (Docker)   │
└─────────────┘                 └─────────────┘             └─────────────┘
```

---

## ✅ DATABASE 001: สร้าง docker-compose.yml ✅

**วัตถุประสงค์**: เตรียม MySQL database ด้วย Docker container

**ขั้นตอนการทำงาน**:
1. สร้างไฟล์ `docker-compose.yml` ใน root directory
2. กำหนด MySQL service configuration
3. ตั้งค่า environment variables สำหรับ database
4. สร้าง volume สำหรับ data persistence

**รายละเอียด**:
- **Service name**: mysql
- **MySQL version**: 8.0
- **Database name**: todoapp
- **Username**: root
- **Password**: password123
- **Port mapping**: 3306:3306
- **Volume**: ./data:/var/lib/mysql
- **Environment variables**:
  - MYSQL_ROOT_PASSWORD=password123
  - MYSQL_DATABASE=todoapp

**ไฟล์ที่สร้าง**: `docker-compose.yml`

---

## ✅ DATABASE 002: เตรียม database schema ✅

**วัตถุประสงค์**: สร้าง table structure สำหรับเก็บข้อมูล todos

**ขั้นตอนการทำงาน**:
1. สร้างไฟล์ `init.sql` สำหรับ database initialization
2. กำหนด table `todos` พร้อม columns
3. เพิ่ม sample data สำหรับทดสอบ

**Table Structure**:
- `id`: INT, PRIMARY KEY, AUTO_INCREMENT
- `title`: VARCHAR(255), NOT NULL (ชื่อของ todo)
- `description`: TEXT, NULL (รายละเอียดของ todo)
- `completed`: BOOLEAN, DEFAULT FALSE (สถานะการทำเสร็จ)
- `created_at`: TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
- `updated_at`: TIMESTAMP, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP

**Sample Data**:
- "Learn React" (completed: false)
- "Build Todo App" (completed: false)
- "Deploy to Production" (completed: false)

**ไฟล์ที่สร้าง**: `init.sql`

---

## ✅ DATABASE 003: ทดสอบ MySQL connection ✅

**วัตถุประสงค์**: ยืนยันว่า MySQL container ทำงานได้ถูกต้อง

**ขั้นตอนการทำงาน**:
1. รัน `docker-compose up -d` เพื่อเริ่ม MySQL container
2. ตรวจสอบ container status ด้วย `docker ps`
3. เชื่อมต่อเข้า MySQL ด้วย `docker exec -it mysql mysql -u root -p`
4. ทดสอบ query พื้นฐาน

**การทดสอบ**:
- ตรวจสอบว่า database `todoapp` ถูกสร้างแล้ว
- ตรวจสอบว่า table `todos` มี structure ถูกต้อง
- ทดสอบ INSERT, SELECT, UPDATE, DELETE operations
- ตรวจสอบว่า sample data ถูกเพิ่มเข้าไปแล้ว

**คำสั่งทดสอบ**:
```sql
USE todoapp;
SHOW TABLES;
DESCRIBE todos;
SELECT * FROM todos;
```

---

## ✅ BACKEND 001: เตรียม project structure ✅

**วัตถุประสงค์**: สร้าง Node.js/Express project พร้อม dependencies

**ขั้นตอนการทำงาน**:
1. สร้าง directory `backend/`
2. รัน `npm init -y` เพื่อสร้าง package.json
3. ติดตั้ง dependencies ที่จำเป็น
4. สร้าง basic project structure

**Dependencies ที่ติดตั้ง**:
- `express`: Web framework สำหรับ Node.js
- `mysql2`: MySQL client สำหรับ Node.js
- `cors`: สำหรับจัดการ Cross-Origin Resource Sharing
- `dotenv`: สำหรับ environment variables
- `body-parser`: สำหรับ parse request body (ถ้าจำเป็น)

**Dev Dependencies**:
- `nodemon`: Auto restart server เมื่อ code เปลี่ยน

**Project Structure**:
```
backend/
├── server.js           (main server file)
├── config/
│   └── database.js     (database connection)
├── routes/
│   └── todos.js        (todo routes)
├── middleware/
│   └── errorHandler.js (error handling)
├── package.json
└── .env               (environment variables)
```

**Scripts ใน package.json**:
- `"start": "node server.js"`
- `"dev": "nodemon server.js"`

---

## ✅ BACKEND 002: สร้าง database connection ✅

**วัตถุประสงค์**: เชื่อมต่อ Express.js กับ MySQL database

**ขั้นตอนการทำงาน**:
1. สร้างไฟล์ `config/database.js`
2. ใช้ mysql2 สำหรับการเชื่อมต่อ
3. สร้าง connection pool สำหรับ performance
4. ทดสอบการเชื่อมต่อ

**รายละเอียดการเชื่อมต่อ**:
- **Host**: localhost
- **Port**: 3306
- **Database**: todoapp
- **User**: root
- **Password**: จาก environment variable
- **Connection Limit**: 10
- **Queue Limit**: 0
- **Timezone**: '+07:00' (Thailand)

**Functions ที่สร้าง**:
- `createConnection()`: สร้าง database connection pool
- `testConnection()`: ทดสอบการเชื่อมต่อ
- `closeConnection()`: ปิดการเชื่อมต่อ

**Error Handling**:
- จัดการกรณีเชื่อมต่อไม่สำเร็จ
- Auto reconnect เมื่อการเชื่อมต่อขาด
- Logging สำหรับ debugging

**Environment Variables** (ใน .env):
```
DB_HOST=localhost
DB_PORT=3306
DB_NAME=todoapp
DB_USER=root
DB_PASSWORD=password123
```

---

## ✅ BACKEND 003: สร้าง Express server และ middleware ✅

**วัตถุประสงค์**: เตรียม Express server พร้อม middleware ที่จำเป็น

**ขั้นตอนการทำงาน**:
1. สร้างไฟล์ `server.js`
2. กำหนด Express app configuration
3. เพิ่ม middleware ที่จำเป็น
4. เตรียม route handlers

**Middleware ที่ใช้**:
- `express.json()`: สำหรับ parse JSON request body
- `express.urlencoded()`: สำหรับ parse URL-encoded data
- `cors()`: สำหรับ Cross-Origin requests จาก React
- Custom logging middleware: สำหรับ log requests
- Custom error handling middleware: สำหรับจัดการ errors

**CORS Configuration**:
- **Origin**: http://localhost:3000 (React app)
- **Methods**: GET, POST, PUT, DELETE, OPTIONS
- **Headers**: Content-Type, Authorization
- **Credentials**: true

**Server Configuration**:
- **Port**: 5000 (จาก environment variable หรือ default)
- **Base API Path**: /api
- **JSON Response Format**: standardized

**Response Format**:
```json
{
  "success": true/false,
  "data": {},
  "message": "Success message",
  "error": "Error message (if any)"
}
```

**Logging Format**:
- Request method, URL, timestamp
- Response status code และ response time
- Error details (if any)

---

## ✅ BACKEND 004: สร้าง GET /api/todos endpoint ✅

**วัตถุประสงค์**: API สำหรับดึงรายการ todos ทั้งหมด

**ขั้นตอนการทำงาน**:
1. สร้างไฟล์ `routes/todos.js`
2. สร้าง GET endpoint สำหรับ /api/todos
3. เชื่อมต่อกับ database เพื่อดึงข้อมูล
4. จัดการ query parameters และ filtering

**getAllTodos() Function ทำงานอะไร**:
1. รับ query parameters จาก request (completed, limit, offset, search, sort, order)
2. สร้าง SQL query ตาม parameters ที่ได้รับ
3. ดำเนิน prepared statement กับ database connection
4. แปลง raw database results เป็น API response format
5. คำนวณ total records, current count, pagination info
6. Return standardized response ด้วย success flag, data object, message
7. จัดการ database errors และ connection timeouts
8. Log query performance และ parameters สำหรับ debugging

**Functionality**:
- **Base Query**: SELECT * FROM todos ORDER BY created_at DESC
- **Filter by completion**: ?completed=true/false
- **Pagination**: ?limit=10&offset=0
- **Search**: ?search=keyword (ค้นหาใน title และ description)
- **Sorting**: ?sort=created_at&order=desc

**Query Parameters**:
- `completed`: boolean - filter by completion status
- `limit`: integer - จำนวน records ที่ return (default: 50, max: 100)
- `offset`: integer - skip records for pagination (default: 0)
- `search`: string - search in title and description
- `sort`: string - field to sort by (created_at, title, updated_at)
- `order`: string - sort order (asc, desc)

**Response Examples**:
```json
// Success Response
{
  "success": true,
  "data": {
    "todos": [
      {
        "id": 1,
        "title": "Learn React",
        "description": "Complete React tutorial",
        "completed": false,
        "created_at": "2024-01-01T10:00:00.000Z",
        "updated_at": "2024-01-01T10:00:00.000Z"
      }
    ],
    "total": 3,
    "count": 1,
    "hasMore": false
  },
  "message": "Todos retrieved successfully"
}

// Empty Response
{
  "success": true,
  "data": {
    "todos": [],
    "total": 0,
    "count": 0,
    "hasMore": false
  },
  "message": "No todos found"
}
```

**Error Handling**:
- Database connection errors
- Invalid query parameters
- SQL injection prevention
- Rate limiting (optional)

**SQL Query Examples**:
```sql
-- Base query
SELECT * FROM todos ORDER BY created_at DESC;

-- With completion filter
SELECT * FROM todos WHERE completed = ? ORDER BY created_at DESC;

-- With search
SELECT * FROM todos WHERE (title LIKE ? OR description LIKE ?) ORDER BY created_at DESC;

-- With pagination
SELECT * FROM todos ORDER BY created_at DESC LIMIT ? OFFSET ?;
```

---

## ✅ BACKEND 005: สร้าง POST /api/todos endpoint ✅

**วัตถุประสงค์**: API สำหรับสร้าง todo ใหม่

**ขั้นตอนการทำงาน**:
1. เพิ่ม POST endpoint ใน routes/todos.js
2. สร้าง validation middleware
3. เชื่อมต่อกับ database เพื่อเพิ่มข้อมูล
4. Return ข้อมูล todo ที่สร้างใหม่

**Request Body Validation**:
- `title`: required, string, 1-255 characters, trim whitespace
- `description`: optional, string, max 1000 characters, trim whitespace
- `completed`: optional, boolean, default false

**Request Body Example**:
```json
{
  "title": "Learn Node.js",
  "description": "Complete Node.js course on Udemy",
  "completed": false
}
```

**Validation Rules**:
- Title ห้ามเป็นค่าว่าง (after trim)
- Title ความยาวไม่เกิน 255 characters
- Description ความยาวไม่เกิน 1000 characters (ถ้ามี)
- Completed ต้องเป็น boolean (ถ้ามี)
- ป้องกัน XSS โดย sanitize input

**Database Operation**:
```sql
INSERT INTO todos (title, description, completed, created_at, updated_at) 
VALUES (?, ?, ?, NOW(), NOW());
```

**Response Examples**:
```json
// Success Response
{
  "success": true,
  "data": {
    "todo": {
      "id": 4,
      "title": "Learn Node.js",
      "description": "Complete Node.js course on Udemy",
      "completed": false,
      "created_at": "2024-01-01T15:30:00.000Z",
      "updated_at": "2024-01-01T15:30:00.000Z"
    }
  },
  "message": "Todo created successfully"
}

// Validation Error Response
{
  "success": false,
  "error": "Title is required",
  "details": {
    "field": "title",
    "code": "REQUIRED"
  }
}
```

**Error Handling**:
- Missing required fields
- Invalid data types
- Database constraint violations
- Duplicate titles (optional)
- SQL injection prevention

**Input Sanitization**:
- Trim whitespace from strings
- Escape HTML entities
- Validate data types
- Check string lengths

---

## ✅ BACKEND 006: สร้าง PUT /api/todos/:id endpoint ✅

**วัตถุประสงค์**: API สำหรับอัพเดท todo ที่มีอยู่

**ขั้นตอนการทำงาน**:
1. เพิ่ม PUT endpoint ใน routes/todos.js
2. สร้าง validation สำหรับ id parameter
3. สร้าง validation สำหรับ request body
4. อัพเดทข้อมูลใน database
5. Return ข้อมูล todo ที่อัพเดทแล้ว

**URL Parameter**:
- `id`: required, positive integer, must exist in database

**Request Body** (partial update supported):
- `title`: optional, string, 1-255 characters, trim whitespace
- `description`: optional, string, max 1000 characters, trim whitespace
- `completed`: optional, boolean

**Request Body Examples**:
```json
// Update title and description
{
  "title": "Learn Advanced React",
  "description": "Complete advanced React patterns course"
}

// Toggle completion status
{
  "completed": true
}

// Update all fields
{
  "title": "Deploy Todo App",
  "description": "Deploy to Heroku with CI/CD",
  "completed": false
}
```

**Validation Process**:
1. ตรวจสอบว่า id เป็น positive integer
2. ตรวจสอบว่า todo ที่มี id นั้นมีอยู่จริง
3. Validate request body fields (เฉพาะที่ส่งมา)
4. อัพเดทเฉพาะ fields ที่ส่งมา

**Database Operations**:
```sql
-- Check if todo exists
SELECT id FROM todos WHERE id = ?;

-- Update specific fields
UPDATE todos SET title = ?, description = ?, updated_at = NOW() WHERE id = ?;

-- Get updated todo
SELECT * FROM todos WHERE id = ?;
```

**Response Examples**:
```json
// Success Response
{
  "success": true,
  "data": {
    "todo": {
      "id": 1,
      "title": "Learn Advanced React",
      "description": "Complete advanced React patterns course",
      "completed": false,
      "created_at": "2024-01-01T10:00:00.000Z",
      "updated_at": "2024-01-01T16:00:00.000Z"
    }
  },
  "message": "Todo updated successfully"
}

// Not Found Response
{
  "success": false,
  "error": "Todo not found",
  "details": {
    "id": 999,
    "code": "NOT_FOUND"
  }
}
```

**Error Handling**:
- Invalid ID format
- Todo not found
- Validation errors
- Database update failures
- Optimistic locking (optional)

**Edge Cases**:
- Empty request body (no fields to update)
- Updating to same values
- Concurrent updates

---

## ✅ BACKEND 007: สร้าง DELETE /api/todos/:id endpoint ✅

**วัตถุประสงค์**: API สำหรับลบ todo

**ขั้นตอนการทำงาน**:
1. เพิ่ม DELETE endpoint ใน routes/todos.js
2. Validate id parameter
3. ตรวจสอบว่า todo มีอยู่จริง
4. ลบจาก database
5. Return confirmation message

**URL Parameter**:
- `id`: required, positive integer, must exist in database

**Validation Process**:
1. ตรวจสอบว่า id เป็น positive integer
2. ตรวจสอบว่า todo ที่มี id นั้นมีอยู่จริง
3. ดำเนินการลบ

**Database Operations**:
```sql
-- Check if todo exists and get details (for logging)
SELECT * FROM todos WHERE id = ?;

-- Delete todo
DELETE FROM todos WHERE id = ?;
```

**Response Examples**:
```json
// Success Response
{
  "success": true,
  "data": {
    "deletedId": 1,
    "deletedTodo": {
      "title": "Learn React",
      "completed": false
    }
  },
  "message": "Todo deleted successfully"
}

// Not Found Response
{
  "success": false,
  "error": "Todo not found",
  "details": {
    "id": 999,
    "code": "NOT_FOUND"
  }
}
```

**Error Handling**:
- Invalid ID format
- Todo not found
- Database delete failures
- Foreign key constraints (ถ้ามีการเชื่อมโยงกับ table อื่น)

**Security Considerations**:
- Authorization check (ถ้ามี user system)
- Audit logging (record who deleted what)
- Soft delete vs hard delete (optional)

**Optional Features**:
- Soft delete: เพิ่ม `deleted_at` column แทนการลบจริง
- Bulk delete: ลบหลาย todos พร้อมกัน
- Restore functionality: สำหรับ soft delete

---

## ✅ BACKEND 008: สร้าง error handling middleware ✅

**วัตถุประสงค์**: จัดการ errors แบบ centralized และ consistent

**ขั้นตอนการทำงาน**:
1. สร้างไฟล์ `middleware/errorHandler.js`
2. สร้าง custom error classes
3. สร้าง global error handler middleware
4. เพิ่ม error logging

**Custom Error Classes**:
- `ValidationError`: สำหรับ input validation errors
- `NotFoundError`: สำหรับ resource ไม่พบ
- `DatabaseError`: สำหรับ database operation errors
- `AuthenticationError`: สำหรับ authentication errors (future)

**Error Handler Functionality**:
- แปลง errors เป็น standard response format
- Log errors สำหรับ debugging
- ซ่อน sensitive information ใน production
- ส่ง appropriate HTTP status codes

**Error Response Format**:
```json
{
  "success": false,
  "error": "User-friendly error message",
  "details": {
    "code": "ERROR_CODE",
    "field": "fieldName",
    "timestamp": "2024-01-01T16:00:00.000Z",
    "requestId": "uuid"
  }
}
```

**HTTP Status Code Mapping**:
- 400: Bad Request (validation errors)
- 404: Not Found (resource not found)
- 500: Internal Server Error (database errors, unexpected errors)
- 422: Unprocessable Entity (business logic errors)

**Logging Implementation**:
- Log level based on error type (warn, error)
- Include request details (method, URL, user agent)
- Include stack trace for debugging
- Don't log sensitive information

**Production vs Development**:
- Development: include stack traces and detailed error info
- Production: generic error messages, log full details server-side

---

## ✅ BACKEND 009: ทดสอบ API endpoints ✅

**วัตถุประสงค์**: ยืนยันว่า API endpoints ทำงานถูกต้อง

**ขั้นตอนการทำงาน**:
1. เริ่ม Express server
2. ใช้ Postman หรือ curl ทดสอบแต่ละ endpoint
3. ทดสอบ happy path และ error cases
4. ตรวจสอบ response format และ status codes

**Test Cases สำหรับ GET /api/todos**:
- ดึงข้อมูล todos ทั้งหมด (expected: 200, array of todos)
- ดึงข้อมูลด้วย completed filter (expected: 200, filtered todos)
- ดึงข้อมูลด้วย pagination (expected: 200, paginated results)
- ดึงข้อมูลด้วย invalid parameters (expected: 400, error message)

**Test Cases สำหรับ POST /api/todos**:
- สร้าง todo ด้วยข้อมูลครบถ้วน (expected: 201, created todo)
- สร้าง todo ด้วย title เท่านั้น (expected: 201, created todo with defaults)
- สร้าง todo โดยไม่มี title (expected: 400, validation error)
- สร้าง todo ด้วย title เกิน 255 characters (expected: 400, validation error)

**Test Cases สำหรับ PUT /api/todos/:id**:
- อัพเดท todo ที่มีอยู่ (expected: 200, updated todo)
- อัพเดท todo ด้วย partial data (expected: 200, updated todo)
- อัพเดท todo ที่ไม่มีอยู่ (expected: 404, not found error)
- อัพเดท todo ด้วย invalid data (expected: 400, validation error)

**Test Cases สำหรับ DELETE /api/todos/:id**:
- ลบ todo ที่มีอยู่ (expected: 200, success message)
- ลบ todo ที่ไม่มีอยู่ (expected: 404, not found error)
- ลบ todo ด้วย invalid ID (expected: 400, validation error)

**Example Test Commands**:
```bash
# Test GET all todos
curl -X GET http://localhost:5000/api/todos

# Test POST new todo
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Todo","description":"Test Description"}'

# Test PUT update todo
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Test DELETE todo
curl -X DELETE http://localhost:5000/api/todos/1
```

**Expected Results Documentation**:
- สร้าง test results log
- บันทึก response times
- ตรวจสอบ database state หลังแต่ละ operation
- ยืนยันว่า error handling ทำงานถูกต้อง

---

## ✅ FRONTEND 001: เตรียม React project ✅

**วัตถุประสงค์**: สร้าง React application พร้อม dependencies

**ขั้นตอนการทำงาน**:
1. ✅ รัน `npx create-react-app frontend` ใน directory หลัก
2. ✅ ย้ายเข้าไป directory frontend/
3. ✅ ติดตั้ง additional dependencies
4. ✅ ตั้งค่า environment variables
5. ✅ ทดสอบเริ่ม React development server

**สิ่งที่ทำเสร็จแล้ว**:
- สร้าง React app ด้วย create-react-app
- ติดตั้ง axios, react-hot-toast, lucide-react
- ติดตั้ง Tailwind CSS, PostCSS, Autoprefixer
- สร้าง .env file สำหรับ environment variables
- ตั้งค่า Tailwind CSS configuration
- ทดสอบ React development server

**Dependencies ที่ติดตั้ง**:
- `axios`: HTTP client สำหรับเชื่อมต่อ API
- `@tailwindcss/forms`: Form styling with Tailwind CSS
- `react-hot-toast`: Toast notifications สำหรับ feedback
- `lucide-react`: Modern icon library

**Environment Variables** (ใน .env):
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_API_BASE_PATH=/api
REACT_APP_TITLE=Todo List App
```

**Initial Setup Commands**:
```bash
# Create React app
npx create-react-app frontend
cd frontend

# Install additional dependencies
npm install axios react-hot-toast lucide-react

# Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Start development server
npm start
```

**Project Structure (หลังจากสร้าง)**:
```
frontend/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   ├── services/
│   ├── hooks/
│   ├── styles/
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
└── .env
```

**Tailwind CSS Configuration**:
- ตั้งค่า content paths ใน tailwind.config.js
- เพิ่ม Tailwind directives ใน App.css
- ทดสอบ responsive design และ utility classes

---

## ✅ FRONTEND 002: สร้าง todoService.js (API client) ✅

**วัตถุประสงค์**: สร้าง API client สำหรับเชื่อมต่อกับ backend

**ขั้นตอนการทำงาน**:
1. ✅ สร้างไฟล์ `src/services/todoService.js`
2. ✅ สร้าง axios instance ด้วย base configuration
3. ✅ สร้าง functions สำหรับแต่ละ API operation
4. ✅ เพิ่ม error handling และ response transformation
5. ✅ ทดสอบแต่ละ function

**สิ่งที่ทำเสร็จแล้ว**:
- สร้าง axios instance พร้อม base configuration
- สร้าง API functions: getAllTodos, createTodo, updateTodo, deleteTodo
- เพิ่ม error handling และ response transformation
- สร้าง test-service.js สำหรับทดสอบ
- สร้าง TestService component สำหรับทดสอบใน browser

**Axios Instance Configuration**:
- **baseURL**: process.env.REACT_APP_API_URL + process.env.REACT_APP_API_BASE_PATH
- **timeout**: 10000ms (10 seconds)
- **headers**: { 'Content-Type': 'application/json' }
- **withCredentials**: false

**getAllTodos() Function ทำงานอะไร**:
1. รับ query parameters (filters, pagination, search)
2. สร้าง URL query string จาก parameters object
3. ส่ง GET request ไปยัง /api/todos endpoint
4. รอ response จาก server (status 200-299)
5. ตรวจสอบ response format (success: true, data object)
6. แยก data.todos array ออกมาจาก response
7. จัดการ network errors, timeout, server errors
8. Return Promise ที่ resolve เป็น todos array หรือ reject เป็น error object

**createTodo() Function ทำงานอะไร**:
1. รับ todo object parameter (title, description, completed)
2. Validate required fields (title ต้องไม่เป็นค่าว่าง)
3. ส่ง POST request ด้วย JSON body ไปยัง /api/todos
4. รอ response จาก server (status 201 Created)
5. ตรวจสอบ response มี created todo object
6. Return created todo object ด้วย full data
7. จัดการ validation errors (400), server errors (500)

**updateTodo() Function ทำงานอะไร**:
1. รับ id parameter และ updates object
2. Validate id เป็น positive integer
3. ส่ง PUT request ด้วย JSON body ไปยัง /api/todos/:id
4. รอ response จาก server (status 200 OK)
5. จัดการ 404 Not Found errors
6. Return updated todo object
7. จัดการ validation errors, permission errors

**deleteTodo() Function ทำงานอะไร**:
1. รับ id parameter
2. Validate id เป็น positive integer
3. ส่ง DELETE request ไปยัง /api/todos/:id
4. รอ response จาก server (status 200 OK)
5. จัดการ 404 Not Found errors
6. Return success confirmation object
7. Log deleted todo information สำหรับ debugging

**API Functions List**:
- `getAllTodos(params = {})`: ดึง todos ทั้งหมด ด้วย optional filtering
- `getTodoById(id)`: ดึง todo เดียว จาก ID
- `createTodo(todoData)`: สร้าง todo ใหม่
- `updateTodo(id, updates)`: อัพเดท todo ที่มีอยู่
- `deleteTodo(id)`: ลบ todo
- `toggleTodoComplete(id)`: สลับ status completion

**Error Response Handling**:
- Network errors: แสดงข้อความที่เข้าใจได้
- Server errors: แสดง server error message
- Validation errors: แสดง field-specific errors
- Timeout: แสดง "Request timed out" message

---

## ✅ FRONTEND 003: สร้าง useTodos custom hook ✅

**วัตถุประสงค์**: สร้าง React hook สำหรับ state management และ API operations

**ขั้นตอนการทำงาน**:
1. ✅ สร้างไฟล์ `src/hooks/useTodos.js`
2. ✅ Import React hooks (useState, useEffect, useCallback)
3. ✅ Import todoService functions
4. ✅ สร้าง state variables สำหรับ todos, loading, errors
5. ✅ สร้าง functions สำหรับ CRUD operations
6. ✅ เพิ่ม error handling และ loading states
7. ✅ Return object ด้วย state variables และ functions

**สิ่งที่ทำเสร็จแล้ว**:
- สร้าง useTodos hook พร้อม state management
- Implement CRUD operations: loadTodos, addTodo, updateTodo, removeTodo
- เพิ่ม optimistic updates และ error rollback
- สร้าง filtering และ statistics functions
- สร้าง TestHook component สำหรับทดสอบ
- อัพเดท App.js เพื่อทดสอบ useTodos hook

**State Variables**:
- `todos`: array - รายการ todos ทั้งหมด
- `loading`: boolean - สถานะการโหลดข้อมูล
- `error`: string|null - ข้อความ error ล่าสุด
- `filter`: string - การกรองปัจจุบัน ('all', 'active', 'completed')

**loadTodos() Function ทำงานอะไร**:
1. ตั้ง loading state เป็น true
2. เคลียร์ error state
3. เรียก getAllTodos() จาก todoService
4. อัพเดท todos state ด้วยข้อมูลที่ได้รับ
5. จัดการ API errors และตั้ง error state
6. ตั้ง loading state เป็น false
7. เป็น async function ที่ใช้ useCallback เพื่อ performance

**addTodo() Function ทำงานอะไร**:
1. รับ todoData parameter (title, description)
2. Validate required fields ก่อนส่ง API request
3. ตั้ง loading state เป็น true
4. เรียก createTodo() จาก todoService
5. เพิ่ม new todo เข้าใน todos state (prepend ที่ด้านบน)
6. แสดง success toast notification
7. จัดการ validation/server errors
8. Return created todo object หรือ throw error

**updateTodo() Function ทำงานอะไร**:
1. รับ id และ updates parameters
2. หา todo ใน current state โดยใช้ id
3. เรียก updateTodo() จาก todoService
4. อัพเดท todo ใน todos state ด้วยข้อมูลใหม่
5. แสดง success toast notification
6. จัดการ not found errors, validation errors
7. Rollback state changes ถ้ามี error

**removeTodo() Function ทำงานอะไร**:
1. รับ id parameter
2. เก็บ todo reference ก่อนลบ สำหรับ rollback
3. ลบ todo จาก todos state ทันที (optimistic update)
4. เรียก deleteTodo() จาก todoService
5. แสดง success toast notification
6. จัดการ API errors
7. Restore todo ใน state ถ้ามี error (rollback)

**toggleTodoComplete() Function ทำงานอะไร**:
1. รับ id parameter
2. หา current todo ใน state
3. สลับ completed status ใน state (optimistic)
4. เรียก updateTodo() ด้วย new completed value
5. แสดงข้อความ status change
6. Rollback ถ้ามี API error

**Filtering Functions**:
- `getFilteredTodos()`: return todos ตาม current filter
- `setFilter()`: เปลี่ยน filter setting
- `getTodoStats()`: return { total, completed, active } counts

**Return Object**:
```javascript
return {
  // State
  todos: getFilteredTodos(),
  loading,
  error,
  filter,
  stats: getTodoStats(),
  
  // Actions
  loadTodos,
  addTodo,
  updateTodo,
  removeTodo,
  toggleTodoComplete,
  setFilter,
  clearError: () => setError(null)
};
```

---

## ✅ FRONTEND 004: สร้าง Header component ✅

**วัตถุประสงค์**: สร้าง header component แสดงชื่อ app และสถิติ

**ขั้นตอนการทำงาน**:
1. ✅ สร้างไฟล์ `src/components/Header.js`
2. ✅ Import React และ required icons
3. ✅ รับ props สำหรับ statistics จาก parent
4. ✅ แสดงชื่อ application, todo counts
5. ✅ เพิ่ม responsive design และ styling
6. ✅ Export default component

**สิ่งที่ทำเสร็จแล้ว**:
- สร้าง Header component พร้อม statistics display
- Responsive design สำหรับ mobile และ desktop
- แสดง completion percentage และ todo counts
- Beautiful UI design พร้อม Tailwind CSS
- สร้าง TestHeader component สำหรับทดสอบ
- อัพเดท App.js เพื่อทดสอบ Header

---

## ✅ FRONTEND 005: สร้าง AddTodo component ✅

**วัตถุประสงค์**: สร้าง form component สำหรับเพิ่ม todo ใหม่

**ขั้นตอนการทำงาน**:
1. ✅ สร้างไฟล์ `src/components/AddTodo.js`
2. ✅ Import React hooks และ icons
3. ✅ สร้าง controlled form inputs
4. ✅ เพิ่ม validation และ error handling
5. ✅ เชื่อมต่อกับ useTodos hook
6. ✅ เพิ่ม responsive styling

**สิ่งที่ทำเสร็จแล้ว**:
- สร้าง AddTodo component พร้อม expandable form
- Real-time validation สำหรับ title และ description
- Loading states และ error handling
- Keyboard shortcuts (Ctrl+Enter, Escape)
- Beautiful UI design พร้อม Tailwind CSS
- สร้าง TestAddTodo component สำหรับทดสอบ
- อัพเดท App.js เพื่อทดสอบ AddTodo

---

## ✅ FRONTEND 006: สร้าง TodoItem component แยกออกมา ✅

**วัตถุประสงค์**: สร้าง component แยกออกมาจาก TodoList เพื่อให้สามารถ reuse ได้

**ขั้นตอนการทำงาน**:
1. ✅ สร้างไฟล์ `src/components/TodoItem.js`
2. ✅ Import React hooks และ icons
3. ✅ สร้าง state สำหรับ edit mode
4. ✅ เพิ่ม inline editing functionality
5. ✅ Handle action buttons (edit, delete, toggle)
6. ✅ เพิ่ม keyboard shortcuts

**สิ่งที่ทำเสร็จแล้ว**:
- สร้าง TodoItem component แยกออกมา
- Inline editing mode พร้อม form validation
- Loading states สำหรับ async operations
- Keyboard shortcuts (Ctrl+Enter to save, Esc to cancel)
- Beautiful UI design พร้อม hover effects
- อัพเดท TodoList ให้ใช้ TodoItem component
- สร้าง FilterTabs component สำหรับกรอง todos
- สร้าง TestTodoList component สำหรับทดสอบ

**Props Interface**:
- `stats`: object { total, completed, active } - จำนวน todos ในแต่ละ category
- `title`: string - ชื่อ application (optional, default: "Todo List")

**Header Component ทำงานอะไร**:
1. รับ stats และ title props จาก parent component
2. Destructure stats object เพื่อเข้าถึง individual counts
3. คำนวณ completion percentage จาก completed/total
4. แสดงชื่อ application ด้วย typography ที่เหมาะสม
5. แสดง statistics ในรูปแบบ cards หรือ badges
6. เพิ่ม icons สำหรับ visual appeal (CheckCircle, Clock, BarChart)
7. Handle edge cases (เมื่อไม่มี todos, division by zero)
8. Return JSX ด้วย responsive layout

**Display Elements**:
- **App Title**: แสดงใน large, bold typography
- **Total Todos**: จำนวน todos ทั้งหมด ด้วย icon
- **Completed**: จำนวน completed todos ด้วย checkmark icon
- **Active**: จำนวน pending todos ด้วย clock icon
- **Progress**: แสดง completion percentage

**Styling Features**:
- Responsive design (mobile-first)
- Clean, modern typography
- Subtle shadows และ gradients
- Color coding (green for completed, orange for active)
- Smooth transitions และ hover effects

**Example JSX Structure**:
```jsx
return (
  <header className="bg-white shadow-lg rounded-lg p-6 mb-6">
    <div className="text-center mb-4">
      <h1 className="text-3xl font-bold text-gray-800">{title}</h1>
    </div>
    
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <StatCard icon={BarChart} label="Total" value={stats.total} color="blue" />
      <StatCard icon={CheckCircle} label="Completed" value={stats.completed} color="green" />
      <StatCard icon={Clock} label="Active" value={stats.active} color="orange" />
      <StatCard label="Progress" value={`${percentage}%`} color="purple" />
    </div>
  </header>
);
```

---

## File Structure
```
todo-app/
├── backend/
│   ├── server.js
│   ├── routes/
│   │   └── todos.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── config/
│   │   └── database.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── AddTodo.js
│   │   │   ├── TodoList.js
│   │   │   ├── TodoItem.js
│   │   │   └── FilterTabs.js
│   │   ├── services/
│   │   │   └── todoService.js
│   │   ├── hooks/
│   │   │   └── useTodos.js
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── .env
├── docker-compose.yml
├── init.sql
├── Plan.md
└── README.md
```

## Expected Timeline
- **Database (001-003)**: 1-2 hours
- **Backend (001-009)**: 3-4 hours  
- **Frontend (001-020)**: 4-5 hours
- **Integration (001-005)**: 1-2 hours
- **Testing (001-010)**: 1-2 hours

**Total**: 10-15 hours

## Key Features Summary
1. ✅ Create new todos
2. ✅ View all todos
3. ✅ Edit todos
4. ✅ Delete todos
5. ✅ Mark as completed/incomplete
6. ✅ Filter todos (all/active/completed)
7. ✅ Persistent data storage
8. ✅ Responsive design
9. ✅ Error handling
10. ✅ Real-time updates
11. ✅ Header component with statistics
12. ✅ AddTodo form component
13. ✅ Custom hooks for state management

---

## 📊 **สรุปความคืบหน้าปัจจุบัน (Updated: 2024)**

### ✅ **เสร็จแล้ว (100%)**
- **Database Setup**: Docker container, MySQL schema, connection testing
- **Backend API**: Express server, CRUD endpoints, error handling
- **Frontend Core**: React project, API service, custom hooks
- **Components**: Header, AddTodo, TodoItem, TodoList, FilterTabs
- **App Integration**: รวม components ทั้งหมดใน App.js
- **Responsive Design**: ปรับปรุง UI สำหรับ mobile และ tablet
- **Integration Setup**: Environment configuration, CORS, proxy, API service

### 🎯 **เป้าหมายถัดไป**
1. ✅ สร้าง TodoList component
2. ✅ สร้าง TodoItem component  
3. ✅ สร้าง FilterTabs component
4. ✅ **FRONTEND 007**: สร้าง App.js main integration
5. ✅ **FRONTEND 008**: เพิ่ม responsive styling
6. ✅ **INTEGRATION 001**: Environment setup
7. **INTEGRATION 002**: API connection testing
8. **TESTING**: Component testing, integration testing

---

## 🚀 **โครงสร้างขั้นตอนถัดไป (Next Steps Roadmap)**

### **FRONTEND 007: สร้าง App.js main integration** ✅
**วัตถุประสงค์**: รวม components ทั้งหมดเข้าด้วยกันใน App.js
- Import components ทั้งหมด (Header, AddTodo, FilterTabs, TodoList) ✅
- ใช้ useTodos hook สำหรับ state management ✅
- สร้าง layout structure ✅
- เพิ่ม toast notifications ✅
- เพิ่ม error boundaries ✅

### **FRONTEND 008: เพิ่ม responsive styling** ✅
**วัตถุประสงค์**: ปรับปรุง UI ให้รองรับทุก device sizes
- อัพเดท Tailwind CSS configuration ✅
- เพิ่ม responsive breakpoints ✅
- ปรับปรุง component styles สำหรับ mobile ✅
- เพิ่ม touch-friendly interactions ✅
- ทดสอบใน device sizes ต่างๆ ✅

### **INTEGRATION 001: Environment setup** ✅
**วัตถุประสงค์**: เตรียมการตั้งค่าสำหรับเชื่อมต่อ Frontend กับ Backend
- ตรวจสอบ environment variables ✅
- ตั้งค่า CORS configuration ✅
- เพิ่ม proxy configuration ✅
- ทดสอบ network connectivity ✅
- เตรียม error handling ✅

### **INTEGRATION 002: API connection testing**
**วัตถุประสงค์**: ทดสอบการเชื่อมต่อพื้นฐานระหว่าง React และ Express
- เริ่ม MySQL database container
- เริ่ม Express backend server
- เริ่ม React development server
- ทดสอบ API connectivity
- ตรวจสอบ network requests

### **TESTING PHASE**
**วัตถุประสงค์**: ทดสอบระบบทั้งหมด
- Component testing (Jest + React Testing Library)
- Integration testing (Frontend + Backend)
- End-to-end testing (User workflows)
- Performance testing
- Browser compatibility testing

---

## File Structure
```
todo-app/
├── backend/
│   ├── server.js
│   ├── routes/
│   │   └── todos.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── config/
│   │   └── database.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── AddTodo.js
│   │   │   ├── TodoList.js
│   │   │   ├── TodoItem.js
│   │   │   └── FilterTabs.js
│   │   ├── services/
│   │   │   └── todoService.js
│   │   ├── hooks/
│   │   │   └── useTodos.js
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── .env
├── database/
│   ├── docker-compose.yml
│   └── init.sql
├── Plan.md
├── CLAUDE.md
└── README.md
```

## Expected Timeline
- **Database (001-003)**: 1-2 hours ✅
- **Backend (001-009)**: 3-4 hours ✅
- **Frontend (001-004)**: 4-5 hours ✅
- **Frontend (005-010)**: 4-5 hours
- **Integration (001-005)**: 2-3 hours
- **Testing (001-010)**: 3-4 hours

**Total**: 17-23 hours (ประมาณ 65% เสร็จแล้ว)

## Key Features Summary
1. ✅ Create new todos
2. ✅ View all todos
3. ✅ Edit todos
4. ✅ Delete todos
5. ✅ Mark as completed/incomplete
6. ✅ Filter todos (all/active/completed)
7. ✅ Persistent data storage
8. ✅ Responsive design
9. ✅ Error handling
10. ✅ Real-time updates
11. ✅ Header component with statistics
12. ✅ AddTodo form component
13. ✅ Custom hooks for state management

---
*Created by: AI-assisted development workshop*

## ✅ FRONTEND 005: สร้าง AddTodo component ✅

**วัตถุประสงค์**: สร้าง form component สำหรับเพิ่ม todo ใหม่

**ขั้นตอนการทำงาน**:
1. ✅ สร้างไฟล์ `src/components/AddTodo.js`
2. ✅ Import React hooks และ icons
3. ✅ สร้าง controlled form inputs
4. ✅ เพิ่ม validation และ error handling
5. ✅ เชื่อมต่อกับ useTodos hook
6. ✅ เพิ่ม responsive styling

**สิ่งที่ทำเสร็จแล้ว**:
- สร้าง AddTodo component พร้อม expandable form
- Real-time validation สำหรับ title และ description
- Loading states และ error handling
- Keyboard shortcuts (Ctrl+Enter, Escape)
- Beautiful UI design พร้อม Tailwind CSS
- สร้าง TestAddTodo component สำหรับทดสอบ
- อัพเดท App.js เพื่อทดสอบ AddTodo

**AddTodo Component ทำงานอะไร**:
1. รับ onAddTodo function จาก parent component
2. สร้าง state สำหรับ form fields (title, description)
3. Handle form submission และ validation
4. แสดง loading state ระหว่าง API call
5. Clear form หลังจาก submit สำเร็จ
6. แสดง error messages ถ้ามี validation errors
7. Support keyboard shortcuts (Enter to submit, Escape to clear)
8. Auto-focus ที่ title input เมื่อ component mount

**Form Fields**:
- `title`: required text input, max 255 characters
- `description`: optional textarea, max 1000 characters
- Submit button with loading state
- Clear/Reset button

**Validation Rules**:
- Title ห้ามเป็นค่าว่าง (after trim)
- Title ความยาวไม่เกิน 255 characters
- Description ความยาวไม่เกิน 1000 characters (ถ้ามี)
- Trim whitespace จาก inputs ก่อน submit

**UI Features**:
- Floating labels สำหรับ modern UX
- Character count indicators
- Icon buttons (Plus icon, X icon)
- Loading spinner ระหว่าง submit
- Success animation หลัง submit

**Example JSX Structure**:
```jsx
<form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
  <div className="space-y-4">
    <div className="relative">
      <input 
        type="text" 
        value={title}
        onChange={handleTitleChange}
        className="w-full px-4 py-3 border rounded-lg focus:ring-2"
        placeholder="What needs to be done?"
      />
    </div>
    <div className="flex gap-2">
      <button type="submit" disabled={loading || !title.trim()}>
        {loading ? <Spinner /> : <Plus />} Add Todo
      </button>
      <button type="button" onClick={handleClear}>
        <X /> Clear
      </button>
    </div>
  </div>
</form>
```

---

## ✅ FRONTEND 006: สร้าง TodoList component ✅

**วัตถุประสงค์**: สร้าง container component แสดงรายการ todos ทั้งหมด

**สิ่งที่ทำเสร็จแล้ว**:
✅ สร้างไฟล์ `src/components/TodoList.js`
✅ Import TodoItem component และ required hooks
✅ รับ todos array จาก props
✅ Handle empty states และ loading states
✅ Loading skeleton components
✅ Error state handling
✅ Filter-based todo display
✅ Responsive design

**ขั้นตอนการทำงาน**:
1. สร้างไฟล์ `src/components/TodoList.js` ✅
2. Import TodoItem component และ required hooks ✅
3. รับ todos array จาก props ✅
4. Handle empty states และ loading states ✅
5. เพิ่ม virtual scrolling สำหรับ performance (optional)
6. เพิ่ม drag & drop functionality (optional)

**TodoList Component ทำงานอะไร**:
1. รับ props: todos array, loading state, onUpdate, onDelete, onToggle functions
2. แสดง loading skeleton ขณะโหลดข้อมูล
3. แสดง empty state message เมื่อไม่มี todos
4. Render TodoItem สำหรับแต่ละ todo
5. Handle virtual scrolling เมื่อ todos มีจำนวนมาก (>100 items)
6. เพิ่ม animations สำหรับ add/remove items
7. Support keyboard navigation (Arrow keys, Tab)
8. Implement drag & drop reordering (optional)

**Props Interface**:
- `todos`: array of todo objects
- `loading`: boolean loading state
- `onToggleComplete`: function to toggle completion
- `onUpdateTodo`: function to update todo
- `onDeleteTodo`: function to delete todo
- `filter`: current filter state ('all', 'active', 'completed')

**Empty States**:
- **No todos**: "No todos yet. Add one above!"
- **No active**: "All tasks completed! 🎉"
- **No completed**: "No completed tasks yet"
- **Loading**: Skeleton components

**Virtual Scrolling Implementation**:
- Render only visible items + buffer
- Calculate item heights dynamically
- Smooth scrolling with proper scroll position
- Memory efficient for large lists

**Animation Features**:
- Slide-in animation สำหรับ new todos
- Fade-out animation สำหรับ deleted todos
- Smooth height transitions
- Staggered animations สำหรับ multiple items

**Example JSX Structure**:
```jsx
<div className="space-y-2 max-h-96 overflow-y-auto">
  {loading && <SkeletonLoader />}
  {!loading && todos.length === 0 && <EmptyState filter={filter} />}
  {todos.map((todo) => (
    <TodoItem 
      key={todo.id}
      todo={todo}
      onToggle={() => onToggleComplete(todo.id)}
      onUpdate={(updates) => onUpdateTodo(todo.id, updates)}
      onDelete={() => onDeleteTodo(todo.id)}
    />
  ))}
</div>
```

---

## ✅ FRONTEND 007: สร้าง TodoItem component ✅

**วัตถุประสงค์**: สร้าง component แสดงและจัดการ todo รายการ

**สิ่งที่ทำเสร็จแล้ว**:
✅ สร้างไฟล์ `src/components/TodoItem.js`
✅ Import required icons และ hooks
✅ สร้าง state สำหรับ edit mode
✅ เพิ่ม inline editing functionality
✅ Handle action buttons (edit, delete, toggle)
✅ เพิ่ม keyboard shortcuts (Enter, Escape, Ctrl+Enter)
✅ Responsive design
✅ Loading states
✅ Error handling

**ขั้นตอนการทำงาน**:
1. สร้างไฟล์ `src/components/TodoItem.js`
2. Import required icons และ hooks
3. สร้าง state สำหรับ edit mode
4. เพิ่ม inline editing functionality
5. Handle action buttons (edit, delete, toggle)
6. เพิ่ม keyboard shortcuts

**TodoItem Component ทำงานอะไร**:
1. รับ todo object และ action functions จาก props
2. แสดง todo ใน view mode หรือ edit mode
3. Toggle ระหว่าง view และ edit mode
4. Handle inline editing ด้วย Enter/Escape keys
5. แสดง completion status ด้วย visual indicators
6. เพิ่ม hover effects และ action buttons
7. Support accessibility (ARIA labels, keyboard navigation)
8. แสดง timestamps (created, updated)

**Props Interface**:
- `todo`: todo object {id, title, description, completed, created_at, updated_at}
- `onToggle`: function to toggle completion status
- `onUpdate`: function to update todo data
- `onDelete`: function to delete todo

**Component States**:
- `isEditing`: boolean สำหรับ edit mode
- `editTitle`: string สำหรับ edit form
- `editDescription`: string สำหรับ edit form
- `isLoading`: boolean สำหรับ loading state

**View Mode Features**:
- Checkbox สำหรับ toggle completion
- Title แสดงด้วย strikethrough ถ้า completed
- Description แสดงเป็น collapsed text
- Action buttons: Edit, Delete
- Timestamps แสดงเป็น relative time ("2 hours ago")
- Priority indicators (ถ้ามี)

**Edit Mode Features**:
- Inline text inputs สำหรับ title และ description
- Save button (checkmark icon)
- Cancel button (X icon)
- Auto-focus ที่ title input
- Save on Enter key, Cancel on Escape key
- Validation feedback

**Visual States**:
- **Normal**: White background, black text
- **Completed**: Light gray background, strikethrough text
- **Editing**: Border highlight, focused inputs
- **Loading**: Disabled state with spinner
- **Hover**: Show action buttons, subtle shadow

**Accessibility Features**:
- Proper ARIA labels สำหรับ screen readers
- Keyboard navigation support
- Focus management ใน edit mode
- Color contrast compliance
- Semantic HTML structure

**Example JSX Structure**:
```jsx
<div className={`todo-item ${completed ? 'completed' : ''} ${isEditing ? 'editing' : ''}`}>
  {isEditing ? (
    <EditForm 
      title={editTitle}
      description={editDescription}
      onSave={handleSave}
      onCancel={handleCancel}
    />
  ) : (
    <ViewMode 
      todo={todo}
      onToggle={onToggle}
      onEdit={() => setIsEditing(true)}
      onDelete={onDelete}
    />
  )}
</div>
```

---

## ✅ FRONTEND 008: สร้าง FilterTabs component ✅

**วัตถุประสงค์**: สร้าง navigation tabs สำหรับกรอง todos

**สิ่งที่ทำเสร็จแล้ว**:
✅ สร้างไฟล์ `src/components/FilterTabs.js`
✅ Import required icons และ hooks
✅ สร้าง tab navigation interface
✅ เชื่อมต่อกับ filter state
✅ เพิ่ม badge counts สำหรับแต่ละ filter
✅ เพิ่ม keyboard navigation
✅ Responsive design (mobile-first)
✅ Progress indicator
✅ Smooth transitions

**ขั้นตอนการทำงาน**:
1. สร้างไฟล์ `src/components/FilterTabs.js`
2. Import required icons และ hooks
3. สร้าง tab navigation interface
4. เชื่อมต่อกับ useTodos hook สำหรับ filter state
5. เพิ่ม badge counts สำหรับแต่ละ filter
6. เพิ่ม keyboard navigation

**FilterTabs Component ทำงานอะไร**:
1. รับ current filter state และ todos statistics จาก props
2. แสดง tabs สำหรับ All, Active, Completed
3. แสดง count badges สำหรับแต่ละ category
4. Handle tab switching ด้วย onClick
5. แสดง active tab ด้วย visual highlighting
6. Support keyboard navigation (Arrow keys, Enter)
7. Responsive design สำหรับ mobile devices
8. Smooth transitions ระหว่าง tabs

**Props Interface**:
- `currentFilter`: string ('all', 'active', 'completed')
- `onFilterChange`: function to change filter
- `stats`: object {total, active, completed, completionRate}

**Tab Configuration**:
- **All**: แสดง todos ทั้งหมด, badge = total count
- **Active**: แสดงเฉพาะ incomplete todos, badge = active count  
- **Completed**: แสดงเฉพาะ completed todos, badge = completed count

**Visual Features**:
- Tab design ด้วย rounded corners
- Active tab ด้วย different background color
- Badge numbers ด้วย contrasting colors
- Icons สำหรับแต่ละ tab (List, Clock, CheckCircle)
- Smooth underline animation สำหรับ active tab
- Hover effects

**Keyboard Navigation**:
- Left/Right arrows เพื่อ navigate tabs
- Enter/Space เพื่อ activate tab
- Tab key สำหรับ focus management
- Escape เพื่อ blur focus

**Mobile Responsive**:
- Horizontal scrolling สำหรับ narrow screens
- Touch-friendly tap targets
- Swipe gestures (optional)
- Compact layout

**Example JSX Structure**:
```jsx
<nav className="filter-tabs flex bg-gray-100 rounded-lg p-1">
  {tabs.map((tab) => (
    <button
      key={tab.key}
      className={`tab ${currentFilter === tab.key ? 'active' : ''}`}
      onClick={() => onFilterChange(tab.key)}
    >
      <tab.icon className="w-4 h-4" />
      {tab.label}
      <span className="badge">{tab.count}</span>
    </button>
  ))}
</nav>
```

---

## ✅ FRONTEND 009: อัพเดท App.js main integration ✅

**วัตถุประสงค์**: รวม components ทั้งหมดเข้าด้วยกันใน App.js

**สิ่งที่ทำเสร็จแล้ว**:
✅ อัพเดทไฟล์ `src/App.js`
✅ Import components ทั้งหมด (Header, AddTodo, FilterTabs, TodoList)
✅ ใช้ TestAppIntegration สำหรับ testing
✅ สร้าง layout structure
✅ รวม NetworkTest component
✅ Responsive design
✅ Error boundaries

**ขั้นตอนการทำงาน**:
1. อัพเดทไฟล์ `src/App.js`
2. Import components ทั้งหมด (Header, AddTodo, FilterTabs, TodoList)
3. ใช้ useTodos hook สำหรับ state management
4. สร้าง layout structure
5. เพิ่ม toast notifications
6. เพิ่ม error boundaries

**App Component ทำงานอะไร**:
1. ใช้ useTodos hook เพื่อจัดการ todo state
2. useEffect เพื่อ load todos เมื่อ component mount
3. Pass props ลงไปยัง child components
4. Handle global error states
5. แสดง toast notifications สำหรับ user feedback
6. จัดการ loading states ของทั้ง application
7. Implement error boundaries สำหรับ component errors
8. Setup responsive layout grid

**Layout Structure**:
- **Header**: แสดง app title และ statistics
- **Main Content**: Container สำหรับ todo functionality
- **AddTodo Form**: Fixed ที่ด้านบน
- **FilterTabs**: Navigation tabs
- **TodoList**: Scrollable list area
- **Footer**: Optional footer information

**State Management Integration**:
```javascript
const {
  todos,
  loading,
  error,
  filter,
  stats,
  loadTodos,
  addTodo,
  updateTodo,
  removeTodo,
  toggleTodoComplete,
  setFilter,
  clearError
} = useTodos();
```

**Toast Notifications**:
- Success: "Todo added successfully", "Todo updated", "Todo deleted"
- Error: "Failed to save todo", "Network error", "Validation failed"
- Info: "Loading todos...", "No internet connection"

**Error Boundary Implementation**:
- Catch JavaScript errors ใน component tree
- แสดง fallback UI แทนที่ crashed components
- Log errors สำหรับ debugging
- Provide retry functionality

**Responsive Layout**:
- Mobile: Single column, full width
- Tablet: Centered with max width
- Desktop: Centered with sidebar (optional)
- Dark mode support (optional)

**Example App Structure**:
```jsx
function App() {
  const todoState = useTodos();
  
  useEffect(() => {
    todoState.loadTodos();
  }, []);
  
  return (
    <div className="App min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Toaster position="top-right" />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Header stats={todoState.stats} />
        <AddTodo onAdd={todoState.addTodo} loading={todoState.loading} />
        <FilterTabs 
          currentFilter={todoState.filter}
          onFilterChange={todoState.setFilter}
          stats={todoState.stats}
        />
        <TodoList 
          todos={todoState.todos}
          loading={todoState.loading}
          onToggle={todoState.toggleTodoComplete}
          onUpdate={todoState.updateTodo}
          onDelete={todoState.removeTodo}
        />
        {todoState.error && <ErrorMessage error={todoState.error} onClear={todoState.clearError} />}
      </div>
    </div>
  );
}
```

---

## ✅ FRONTEND 010: เพิ่ม responsive styling ✅

**วัตถุประสงค์**: ปรับปรุง UI ให้รองรับทุก device sizes

**สิ่งที่ทำเสร็จแล้ว**:
✅ อัพเดท Tailwind CSS configuration
✅ เพิ่ม responsive breakpoints (xs, sm, md, lg, xl, 3xl, 4xl)
✅ ปรับปรุง component styles สำหรับ mobile
✅ เพิ่ม touch-friendly interactions
✅ Mobile-first responsive design
✅ Responsive typography และ spacing
✅ Responsive grid layouts
✅ Touch-friendly button sizes
✅ Responsive padding และ margins

**ขั้นตอนการทำงาน**:
1. อัพเดท Tailwind CSS configuration
2. เพิ่ม responsive breakpoints
3. ปรับปรุง component styles สำหรับ mobile
4. เพิ่ม touch-friendly interactions
5. ทดสอบใน device sizes ต่างๆ
6. เพิ่ม print styles (optional)

**Responsive Design Strategy**:
1. **Mobile First**: เริ่มจาก mobile design แล้วขยายขึ้น
2. **Progressive Enhancement**: เพิ่ม features สำหรับ larger screens
3. **Touch Targets**: ขนาด minimum 44px สำหรับ touch elements
4. **Content Priority**: แสดง important content ก่อนใน mobile
5. **Performance**: ปรับปรุง loading times สำหรับ mobile networks
6. **Accessibility**: รองรับ screen readers และ keyboard navigation

**Breakpoint Strategy**:
- **Mobile**: 320px - 768px (single column layout)
- **Tablet**: 768px - 1024px (expanded spacing, larger text)
- **Desktop**: 1024px+ (multi-column, hover effects, keyboard shortcuts)

**Component Responsive Updates**:

**Header Component**:
- Mobile: Stack title and stats vertically
- Tablet: Side-by-side layout with more spacing
- Desktop: Full width with additional statistics

**AddTodo Component**:
- Mobile: Full width inputs, stack buttons vertically
- Tablet: Larger inputs with better spacing
- Desktop: Inline layout with keyboard shortcuts displayed

**FilterTabs Component**:
- Mobile: Horizontal scrolling tabs, compact badges
- Tablet: Fixed width tabs with more spacing
- Desktop: Full width tabs with hover effects

**TodoList Component**:
- Mobile: Single column, full width items
- Tablet: Improved spacing, larger touch targets
- Desktop: Multi-column layout (optional), hover actions

**TodoItem Component**:
- Mobile: Stack content vertically, large touch buttons
- Tablet: Inline layout with visible action buttons
- Desktop: Hover reveal actions, keyboard shortcuts

**CSS Custom Properties (CSS Variables)**:
```css
:root {
  --spacing-mobile: 1rem;
  --spacing-tablet: 1.5rem;
  --spacing-desktop: 2rem;
  --touch-target: 44px;
  --border-radius: 0.5rem;
  --transition: 0.2s ease-in-out;
}
```

**Touch Interactions**:
- Swipe to delete todos (mobile)
- Pull to refresh todo list
- Long press for context menu
- Double tap to edit
- Pinch to zoom text size

**Performance Optimizations**:
- Lazy loading for images/icons
- Virtual scrolling for large lists
- Debounced search inputs
- Optimistic UI updates
- Service worker for offline support

**Print Styles** (Optional):
- Hide interactive elements
- Show only essential content
- Black and white color scheme
- Page breaks between sections

**Example Responsive CSS**:
```css
/* Mobile First */
.todo-container {
  @apply px-4 py-2;
}

/* Tablet */
@screen md {
  .todo-container {
    @apply px-6 py-4;
  }
}

/* Desktop */
@screen lg {
  .todo-container {
    @apply px-8 py-6;
    max-width: 1200px;
  }
}
```

---

## INTEGRATION 001: Environment setup

**วัตถุประสงค์**: เตรียมการตั้งค่าสำหรับเชื่อมต่อ Frontend กับ Backend

**ขั้นตอนการทำงาน**:
1. ตรวจสอบ environment variables ใน backend และ frontend
2. ตั้งค่า CORS configuration ใน Express server
3. เพิ่ม proxy configuration ใน React (ถ้าจำเป็น)
4. ทดสอบ network connectivity
5. เตรียม error handling สำหรับ connection failures
6. Setup health check endpoints

**Backend CORS Configuration ทำงานอะไร**:
1. ตรวจสอบ corsOptions ใน server.js
2. อนุญาต origin จาก React development server (localhost:3000)
3. กำหนด allowed methods: GET, POST, PUT, DELETE, OPTIONS
4. กำหนด allowed headers: Content-Type, Authorization
5. Enable credentials สำหรับ cookie support (ถ้าใช้)
6. Handle preflight requests อย่างถูกต้อง
7. Test กับ different origins สำหรับ production

**Frontend Environment Variables**:
```
REACT_APP_API_URL=http://localhost:5001
REACT_APP_API_BASE_PATH=/api
REACT_APP_TITLE=Todo List App
REACT_APP_TIMEOUT=10000
```

**Backend Environment Variables**:
```
PORT=5001
CORS_ORIGIN=http://localhost:3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=todoapp
DB_USER=todoapp_user
DB_PASSWORD=todoapp_pass
```

**Health Check Implementation**:
- Backend: GET `/api/health` endpoint with database status
- Frontend: Periodic health checks every 30 seconds
- Connection recovery mechanisms
- User notifications for connection issues

**Network Connectivity Testing**:
1. Test API base URL accessibility
2. Test database connection from backend
3. Test CORS preflight requests
4. Test different HTTP methods
5. Validate response formats
6. Test error response handling

**Development vs Production Setup**:
- Development: localhost URLs, detailed error messages
- Production: environment-specific URLs, generic error messages
- Environment detection and conditional configuration

---

## INTEGRATION 002: API connection testing

**วัตถุประสงค์**: ทดสอบการเชื่อมต่อพื้นฐานระหว่าง React และ Express

**ขั้นตอนการทำงาน**:
1. เริ่ม MySQL database container
2. เริ่ม Express backend server
3. เริ่ม React development server
4. ทดสอบ API connectivity ผ่าน browser
5. ตรวจสอบ network requests ใน DevTools
6. ทดสอบ error scenarios

**Connection Testing Checklist ทำงานอะไร**:
1. **Database Connection**: ตรวจสอบว่า MySQL container running
2. **Backend Startup**: ตรวจสอบ Express server เริ่มต้นสำเร็จ
3. **API Endpoints**: ทดสอบ health check endpoint (/api/health)
4. **CORS Headers**: ตรวจสอบว่า CORS headers ถูกส่งมา
5. **Frontend Connection**: ทดสอบ API calls จาก React
6. **Response Format**: ตรวจสอบ JSON response structure
7. **Error Handling**: ทดสอบการจัดการ errors
8. **Network DevTools**: ตรวจสอบ request/response ใน browser

**Manual Testing Steps**:
1. เปิด browser ไปที่ `http://localhost:3000`
2. เปิด DevTools → Network tab
3. ทดสอบ API call แรก (GET /api/todos)
4. ตรวจสอบ response status code (200 OK)
5. ตรวจสอบ response headers (CORS, Content-Type)
6. ตรวจสอบ response body format
7. ทดสอบ error case (หยุด backend server)
8. ตรวจสอบ error handling ใน frontend

**Connection Testing Commands**:
```bash
# Test health endpoint directly
curl http://localhost:5001/api/health

# Test with CORS headers
curl -H "Origin: http://localhost:3000" \
     -H "Access-Control-Request-Method: GET" \
     -H "Access-Control-Request-Headers: X-Requested-With" \
     -X OPTIONS \
     http://localhost:5001/api/todos

# Test API endpoint
curl http://localhost:5001/api/todos
```

**Expected Response Examples**:
```json
// Health Check Response
{
  "success": true,
  "message": "Todo API is running",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "uptime": 123.45
}

// Todos Response
{
  "success": true,
  "data": {
    "todos": [],
    "total": 0,
    "count": 0,
    "hasMore": false
  },
  "message": "Todos retrieved successfully"
}
```

**Common Connection Issues**:
- Port conflicts (5001 already in use)
- CORS errors (missing headers)
- Database connection failures
- Firewall blocking requests
- Environment variable mismatches

---

## INTEGRATION 003: CRUD operations testing

**วัตถุประสงค์**: ทดสอบ Create, Read, Update, Delete operations จาก UI

**ขั้นตอนการทำงาน**:
1. ทดสอบการเพิ่ม todo ใหม่ (CREATE)
2. ทดสอบการดึงรายการ todos (READ)
3. ทดสอบการแก้ไข todo (UPDATE)
4. ทดสอบการลบ todo (DELETE)
5. ทดสอบการ toggle completion status
6. ทดสอบ filtering และ searching

**CREATE Operation Testing**:
1. **Valid Data**: กรอก title และ description ปกติ
   - คาดหวัง: todo ใหม่ปรากฏใน list ทันที
   - ตรวจสอบ: optimistic update ใน UI
   - ตรวจสอบ: toast notification success
   - ตรวจสอบ: form cleared หลัง submit

2. **Validation Testing**: ทดสอบ validation rules
   - Empty title → แสดง error message
   - Title เกิน 255 characters → แสดง error
   - Description เกิน 1000 characters → แสดง error
   - ตรวจสอบ: error messages แสดงที่ถูกต้อง

3. **Network Error Simulation**:
   - หยุด backend server ระหว่าง submit
   - คาดหวัง: error toast และ rollback UI state

**READ Operation Testing**:
1. **Load Initial Data**: refresh page และดู todos
   - ตรวจสอบ: loading state แสดงก่อน data
   - ตรวจสอบ: todos แสดงตาม creation order
   - ตรวจสอบ: empty state เมื่อไม่มี todos

2. **Filtering Testing**:
   - สร้าง todos บางส่วน completed, บางส่วน active
   - ทดสอบ filter tabs: All, Active, Completed
   - ตรวจสอบ: counts ใน badges ถูกต้อง
   - ตรวจสอบ: todos แสดงตาม filter

**UPDATE Operation Testing**:
1. **Edit Todo**: คลิก edit button บน todo item
   - ตรวจสอบ: เข้า edit mode
   - แก้ไข title และ description
   - กด Save → ตรวจสอบ updated ทันที
   - ตรวจสอบ: success toast

2. **Toggle Completion**: คลิก checkbox
   - ตรวจสอบ: visual state เปลี่ยนทันที
   - ตรวจสอบ: strikethrough text สำหรับ completed
   - ตรวจสอบ: filter counts อัพเดท

3. **Validation in Edit Mode**:
   - ลบ title ออกหมด → แสดง error
   - Cancel edit → rollback ค่าเดิม

**DELETE Operation Testing**:
1. **Single Delete**: คลิก delete button
   - ตรวจสอบ: confirmation dialog (ถ้ามี)
   - ยืนยัน delete → todo หายจาก list ทันที
   - ตรวจสอบ: success toast
   - ตรวจสอบ: filter counts อัพเดท

2. **Delete Error Handling**:
   - หยุด backend ระหว่าง delete
   - ตรวจสอบ: error toast และ restore todo

**Integration Test Scenarios**:
1. **Complete Workflow**: Add → Edit → Complete → Delete
2. **Multiple Operations**: เพิ่ม 5 todos, complete 2, delete 1
3. **Filter Switching**: สร้าง mixed todos และ switch filters
4. **Page Refresh**: ทำ operations แล้ว refresh ดู persistence

**Performance Testing**:
- เพิ่ม 50+ todos และทดสอบ responsiveness
- ทดสอบ virtual scrolling (ถ้ามี)
- ตรวจสอบ memory usage ใน DevTools

---

## INTEGRATION 004: Error handling

**วัตถุประสงค์**: จัดการ network errors, API errors, และ validation errors

**ขั้นตอนการทำงาน**:
1. ทดสอบ network connection failures
2. ทดสอบ API server errors (500, 404, etc.)
3. ทดสอบ validation errors (400)
4. ทดสอบ timeout scenarios
5. เพิ่ม user-friendly error messages
6. เพิ่ม error recovery mechanisms

**Network Error Scenarios ทำงานอะไร**:
1. **Connection Refused**: หยุด backend server
   - Frontend: แสดง "Unable to connect to server" message
   - UI: Disable action buttons, show offline indicator
   - Recovery: Auto-retry every 30 seconds
   - User Action: Manual retry button

2. **Network Timeout**: จำลอง slow network
   - Frontend: แสดง loading state นาน
   - Timeout: หลังจาก 10 seconds แสดง timeout error
   - Recovery: Retry with exponential backoff
   - User Feedback: "Request timed out. Retrying..."

3. **Intermittent Failures**: จำลอง unstable connection
   - Frontend: Optimistic updates with rollback
   - Error Handling: Automatic retry up to 3 times
   - User Notification: "Having connection issues"

**API Server Error Scenarios**:
1. **500 Internal Server Error**:
   - Trigger: หยุด MySQL database
   - Expected: "Server error. Please try again later."
   - Action: Log error details for debugging
   - Recovery: Show retry button

2. **404 Not Found Error**:
   - Trigger: ลบ todo จาก database โดยตรง
   - Expected: "Todo not found. It may have been deleted."
   - Action: Remove todo from frontend state
   - Recovery: Refresh todo list

3. **403 Forbidden Error** (ถ้ามี authentication):
   - Trigger: Invalid or expired token
   - Expected: "Access denied. Please log in again."
   - Action: Redirect to login page

**Validation Error Scenarios**:
1. **400 Bad Request (Title required)**:
   - Trigger: ส่ง empty title
   - Expected: Field-level error message
   - UI: Highlight invalid field with red border
   - Focus: Auto-focus invalid field

2. **400 Bad Request (Title too long)**:
   - Trigger: ส่ง title > 255 characters
   - Expected: "Title must be less than 255 characters"
   - UI: Character counter แสดง exceeded limit

3. **422 Unprocessable Entity**:
   - Trigger: Business logic violation
   - Expected: Specific business rule error message
   - Action: Explain what user needs to fix

**Error Recovery Mechanisms**:
1. **Optimistic Updates with Rollback**:
```javascript
// Example: Add todo with rollback
const addTodo = async (todoData) => {
  // Optimistically add to UI
  const tempId = Date.now();
  setTodos(prev => [{ ...todoData, id: tempId }, ...prev]);
  
  try {
    const newTodo = await todoService.createTodo(todoData);
    // Replace temp todo with real one
    setTodos(prev => prev.map(t => t.id === tempId ? newTodo : t));
    toast.success('Todo added successfully');
  } catch (error) {
    // Rollback optimistic update
    setTodos(prev => prev.filter(t => t.id !== tempId));
    handleError(error);
  }
};
```

2. **Automatic Retry Logic**:
```javascript
const apiCall = async (operation, maxRetries = 3) => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await operation();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await delay(1000 * Math.pow(2, i)); // Exponential backoff
    }
  }
};
```

3. **Error Boundary Implementation**:
```javascript
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  
  render() {
    if (this.state.hasError) {
      return (
        <ErrorFallback 
          error={this.state.error}
          onRetry={() => this.setState({ hasError: false, error: null })}
        />
      );
    }
    return this.props.children;
  }
}
```

**User-Friendly Error Messages**:
- Technical Error: "Network request failed with status 500"
- User Message: "We're having trouble saving your changes. Please try again."
- Action: Provide clear next steps

**Error Logging and Monitoring**:
```javascript
const logError = (error, context) => {
  console.error('Application Error:', {
    message: error.message,
    stack: error.stack,
    context,
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent
  });
  
  // Send to monitoring service (optional)
  // sendToErrorService(errorData);
};
```

---

## INTEGRATION 005: Performance optimization

**วัตถุประสงค์**: ปรับปรุง performance ด้วย caching, loading states, debouncing

**ขั้นตอนการทำงาน**:
1. เพิ่ม caching strategies สำหรับ API responses
2. ปรับปรุง loading states และ skeleton screens
3. เพิ่ม debouncing สำหรับ search และ input fields
4. เพิ่ม virtual scrolling สำหรับ large lists
5. ปรับปรุง bundle size และ code splitting
6. เพิ่ม service worker สำหรับ offline support

**Caching Strategies Implementation**:
1. **Memory Caching สำหรับ API Responses**:
```javascript
const cache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

const getCachedData = (key) => {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }
  return null;
};

const setCachedData = (key, data) => {
  cache.set(key, { data, timestamp: Date.now() });
};
```

2. **Browser Storage Caching**:
```javascript
// Cache todos in localStorage
const STORAGE_KEY = 'todoapp_cache';

const saveTodosToStorage = (todos) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      todos,
      timestamp: Date.now()
    }));
  } catch (error) {
    console.warn('Failed to save to localStorage:', error);
  }
};

const loadTodosFromStorage = () => {
  try {
    const cached = localStorage.getItem(STORAGE_KEY);
    if (cached) {
      const { todos, timestamp } = JSON.parse(cached);
      // Return cached data if less than 5 minutes old
      if (Date.now() - timestamp < 5 * 60 * 1000) {
        return todos;
      }
    }
  } catch (error) {
    console.warn('Failed to load from localStorage:', error);
  }
  return null;
};
```

**Loading States Optimization**:
1. **Skeleton Screens**:
```javascript
const TodoSkeleton = () => (
  <div className="animate-pulse p-4 border rounded-lg">
    <div className="flex items-center space-x-4">
      <div className="w-5 h-5 bg-gray-300 rounded"></div>
      <div className="flex-1">
        <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-gray-300 rounded w-1/2"></div>
      </div>
    </div>
  </div>
);

const TodoListSkeleton = () => (
  <div className="space-y-4">
    {[...Array(5)].map((_, i) => <TodoSkeleton key={i} />)}
  </div>
);
```

2. **Progressive Loading**:
```javascript
const useTodos = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [initialLoad, setInitialLoad] = useState(true);
  
  const loadTodos = async () => {
    // Show skeleton only on initial load
    if (initialLoad) {
      setLoading(true);
    }
    
    try {
      const data = await todoService.getAllTodos();
      setTodos(data);
    } finally {
      setLoading(false);
      setInitialLoad(false);
    }
  };
};
```

**Debouncing Implementation**:
1. **Search Input Debouncing**:
```javascript
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    
    return () => clearTimeout(handler);
  }, [value, delay]);
  
  return debouncedValue;
};

// Usage in search component
const SearchTodos = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 300);
  
  useEffect(() => {
    onSearch(debouncedSearchTerm);
  }, [debouncedSearchTerm, onSearch]);
};
```

2. **Auto-save Debouncing**:
```javascript
const useAutoSave = (data, saveFunction, delay = 1000) => {
  const [isSaving, setIsSaving] = useState(false);
  
  useEffect(() => {
    if (!data) return;
    
    const timeoutId = setTimeout(async () => {
      setIsSaving(true);
      try {
        await saveFunction(data);
      } finally {
        setIsSaving(false);
      }
    }, delay);
    
    return () => clearTimeout(timeoutId);
  }, [data, saveFunction, delay]);
  
  return isSaving;
};
```

**Virtual Scrolling (สำหรับ large lists)**:
```javascript
const VirtualTodoList = ({ todos }) => {
  const [visibleRange, setVisibleRange] = useState({ start: 0, end: 20 });
  const ITEM_HEIGHT = 80;
  const BUFFER_SIZE = 5;
  
  const handleScroll = useCallback((e) => {
    const scrollTop = e.target.scrollTop;
    const containerHeight = e.target.clientHeight;
    
    const start = Math.max(0, Math.floor(scrollTop / ITEM_HEIGHT) - BUFFER_SIZE);
    const end = Math.min(todos.length, start + Math.ceil(containerHeight / ITEM_HEIGHT) + BUFFER_SIZE * 2);
    
    setVisibleRange({ start, end });
  }, [todos.length]);
  
  const visibleTodos = todos.slice(visibleRange.start, visibleRange.end);
  
  return (
    <div className="virtual-list" onScroll={handleScroll} style={{ height: '400px', overflowY: 'auto' }}>
      <div style={{ height: visibleRange.start * ITEM_HEIGHT }}></div>
      {visibleTodos.map((todo, index) => (
        <TodoItem key={todo.id} todo={todo} style={{ height: ITEM_HEIGHT }} />
      ))}
      <div style={{ height: (todos.length - visibleRange.end) * ITEM_HEIGHT }}></div>
    </div>
  );
};
```

**Bundle Size Optimization**:
1. **Code Splitting**:
```javascript
// Lazy load components
const TodoList = React.lazy(() => import('./components/TodoList'));
const Statistics = React.lazy(() => import('./components/Statistics'));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<TodoList />} />
        <Route path="/stats" element={<Statistics />} />
      </Routes>
    </Suspense>
  );
}
```

2. **Tree Shaking**:
```javascript
// Import only what you need
import { debounce } from 'lodash'; // ❌ Imports entire lodash
import debounce from 'lodash/debounce'; // ✅ Imports only debounce

// Use ES6 modules
import { format } from 'date-fns'; // ✅ Tree-shakeable
```

**Performance Monitoring**:
```javascript
const usePerformanceMonitor = () => {
  useEffect(() => {
    // Monitor Core Web Vitals
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        console.log(`${entry.name}: ${entry.value}ms`);
      }
    });
    
    observer.observe({ entryTypes: ['largest-contentful-paint', 'first-input', 'cumulative-layout-shift'] });
    
    return () => observer.disconnect();
  }, []);
};
```

---

## TESTING 001: Database testing

**วัตถุประสงค์**: ทดสอบ MySQL operations และ data integrity

**ขั้นตอนการทำงาน**:
1. ทดสอบ database connection
2. ทดสอบ table schema และ constraints
3. ทดสอบ CRUD operations ที่ database level
4. ทดสอบ data integrity และ validation
5. ทดสอบ performance กับ large datasets
6. ทดสอบ concurrent operations

**Database Connection Testing ทำงานอะไร**:
1. **Container Status**: ตรวจสอบ MySQL container running
   ```bash
   docker ps | grep todoapp-mysql
   # Expected: Container status "Up"
   ```

2. **Connection Pool Testing**:
   ```javascript
   const { testConnection, getConnection } = require('./config/database');
   
   // Test basic connection
   const isConnected = await testConnection();
   console.log('Database connected:', isConnected); // Expected: true
   
   // Test connection pool
   const pool = getConnection();
   const connection = await pool.getConnection();
   console.log('Pool connection ID:', connection.threadId);
   connection.release();
   ```

3. **Authentication Testing**:
   ```bash
   docker exec -it todoapp-mysql mysql -u todoapp_user -ptodoapp_pass todoapp
   # Expected: Successful login to todoapp database
   ```

**Schema Validation Testing**:
1. **Table Structure**:
   ```sql
   USE todoapp;
   DESCRIBE todos;
   
   -- Expected columns:
   -- id: int(11) NOT NULL AUTO_INCREMENT
   -- title: varchar(255) NOT NULL
   -- description: text
   -- completed: tinyint(1) DEFAULT '0'
   -- created_at: timestamp DEFAULT CURRENT_TIMESTAMP
   -- updated_at: timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
   ```

2. **Constraints Testing**:
   ```sql
   -- Test NOT NULL constraint
   INSERT INTO todos (title) VALUES (NULL); -- Expected: Error
   INSERT INTO todos (title) VALUES (''); -- Expected: Error or empty string handling
   
   -- Test AUTO_INCREMENT
   INSERT INTO todos (title) VALUES ('Test 1');
   INSERT INTO todos (title) VALUES ('Test 2');
   SELECT id FROM todos ORDER BY id DESC LIMIT 2;
   -- Expected: Sequential IDs
   ```

**CRUD Operations Testing**:
1. **CREATE (INSERT)**:
   ```sql
   INSERT INTO todos (title, description, completed) 
   VALUES ('Test Todo', 'Test Description', 0);
   
   -- Expected: 1 row affected
   -- Test: SELECT LAST_INSERT_ID() returns new ID
   ```

2. **READ (SELECT)**:
   ```sql
   -- Test basic select
   SELECT * FROM todos WHERE id = LAST_INSERT_ID();
   
   -- Test filtering
   SELECT * FROM todos WHERE completed = 1;
   SELECT * FROM todos WHERE title LIKE '%Test%';
   
   -- Test ordering
   SELECT * FROM todos ORDER BY created_at DESC;
   ```

3. **UPDATE**:
   ```sql
   UPDATE todos SET completed = 1 WHERE id = 1;
   -- Expected: 1 row affected
   
   -- Test updated_at auto-update
   SELECT updated_at FROM todos WHERE id = 1;
   -- Expected: updated_at > created_at
   ```

4. **DELETE**:
   ```sql
   DELETE FROM todos WHERE id = 1;
   -- Expected: 1 row affected
   
   SELECT COUNT(*) FROM todos WHERE id = 1;
   -- Expected: 0
   ```

**Data Integrity Testing**:
1. **Character Encoding (UTF-8)**:
   ```sql
   INSERT INTO todos (title) VALUES ('ทดสอบภาษาไทย 🎉');
   SELECT title FROM todos WHERE title LIKE '%ทดสอบ%';
   -- Expected: Proper Thai characters and emoji display
   ```

2. **Data Length Limits**:
   ```sql
   -- Test title length (255 chars)
   INSERT INTO todos (title) VALUES (REPEAT('a', 255)); -- Should work
   INSERT INTO todos (title) VALUES (REPEAT('a', 256)); -- Should truncate or error
   
   -- Test description (TEXT type)
   INSERT INTO todos (description) VALUES (REPEAT('b', 65535)); -- Should work
   ```

**Performance Testing**:
1. **Large Dataset Testing**:
   ```sql
   -- Insert 1000 test records
   INSERT INTO todos (title, description, completed)
   SELECT 
     CONCAT('Todo ', n),
     CONCAT('Description for todo ', n),
     n % 3 = 0
   FROM (
     SELECT a.N + b.N * 10 + c.N * 100 + 1 AS n
     FROM 
       (SELECT 0 AS N UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9) a,
       (SELECT 0 AS N UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9) b,
       (SELECT 0 AS N UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9) c
   ) numbers
   LIMIT 1000;
   ```

2. **Query Performance**:
   ```sql
   -- Test with EXPLAIN
   EXPLAIN SELECT * FROM todos WHERE completed = 1 ORDER BY created_at DESC LIMIT 20;
   -- Expected: Reasonable execution plan
   
   -- Measure query time
   SET profiling = 1;
   SELECT * FROM todos WHERE title LIKE '%search%';
   SHOW PROFILES;
   -- Expected: Query time < 0.1 seconds for 1000 records
   ```

---

## TESTING 002: Backend API testing

**วัตถุประสงค์**: ทดสอบแต่ละ API endpoint ด้วย Postman/curl

**ขั้นตอนการทำงาน**:
1. เตรียม test data และ environment
2. ทดสอบ health check endpoint
3. ทดสอบ CRUD endpoints แต่ละตัว
4. ทดสอบ query parameters และ filtering
5. ทดสอบ error scenarios และ status codes
6. ทดสอบ response format consistency

**Test Environment Setup**:
```bash
# Start required services
cd database && docker-compose up -d
cd ../backend && npm run dev

# Verify services are running
curl http://localhost:5001/api/health
# Expected: {"success": true, "message": "Todo API is running"}
```

**Health Check Endpoint Testing**:
```bash
# Test health endpoint
curl -X GET http://localhost:5001/api/health

# Expected Response:
{
  "success": true,
  "message": "Todo API is running",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "uptime": 123.45
}

# Test response headers
curl -I http://localhost:5001/api/health
# Expected: 
# HTTP/1.1 200 OK
# Content-Type: application/json
# Access-Control-Allow-Origin: http://localhost:3000
```

**GET /api/todos Testing**:
1. **Basic GET Request**:
   ```bash
   curl -X GET http://localhost:5001/api/todos
   
   # Expected Response:
   {
     "success": true,
     "data": {
       "todos": [],
       "total": 0,
       "count": 0,
       "hasMore": false
     },
     "message": "Todos retrieved successfully"
   }
   ```

2. **Query Parameters Testing**:
   ```bash
   # Test pagination
   curl "http://localhost:5001/api/todos?limit=5&offset=0"
   
   # Test filtering
   curl "http://localhost:5001/api/todos?completed=true"
   curl "http://localhost:5001/api/todos?completed=false"
   
   # Test search
   curl "http://localhost:5001/api/todos?search=test"
   
   # Test sorting
   curl "http://localhost:5001/api/todos?sort=created_at&order=desc"
   ```

3. **Invalid Parameters Testing**:
   ```bash
   # Test invalid limit
   curl "http://localhost:5001/api/todos?limit=abc"
   # Expected: 400 Bad Request with error message
   
   # Test excessive limit
   curl "http://localhost:5001/api/todos?limit=1000"
   # Expected: Capped at maximum limit (100)
   ```

**POST /api/todos Testing**:
1. **Valid Data**:
   ```bash
   curl -X POST http://localhost:5001/api/todos \
     -H "Content-Type: application/json" \
     -d '{
       "title": "Test Todo",
       "description": "This is a test todo",
       "completed": false
     }'
   
   # Expected Response (201 Created):
   {
     "success": true,
     "data": {
       "todo": {
         "id": 1,
         "title": "Test Todo",
         "description": "This is a test todo",
         "completed": false,
         "created_at": "2024-01-01T12:00:00.000Z",
         "updated_at": "2024-01-01T12:00:00.000Z"
       }
     },
     "message": "Todo created successfully"
   }
   ```

2. **Validation Testing**:
   ```bash
   # Test missing title
   curl -X POST http://localhost:5001/api/todos \
     -H "Content-Type: application/json" \
     -d '{"description": "No title"}'
   # Expected: 400 Bad Request
   
   # Test empty title
   curl -X POST http://localhost:5001/api/todos \
     -H "Content-Type: application/json" \
     -d '{"title": "", "description": "Empty title"}'
   # Expected: 400 Bad Request
   
   # Test title too long
   curl -X POST http://localhost:5001/api/todos \
     -H "Content-Type: application/json" \
     -d '{"title": "'$(printf 'a%.0s' {1..300})'"}'  # 300 characters
   # Expected: 400 Bad Request
   ```

**PUT /api/todos/:id Testing**:
1. **Valid Update**:
   ```bash
   # First create a todo to update
   TODO_ID=$(curl -X POST http://localhost:5001/api/todos \
     -H "Content-Type: application/json" \
     -d '{"title": "Original Title"}' | \
     jq -r '.data.todo.id')
   
   # Update the todo
   curl -X PUT http://localhost:5001/api/todos/$TODO_ID \
     -H "Content-Type: application/json" \
     -d '{
       "title": "Updated Title",
       "description": "Updated description",
       "completed": true
     }'
   
   # Expected: 200 OK with updated todo
   ```

2. **Partial Update**:
   ```bash
   # Update only completion status
   curl -X PUT http://localhost:5001/api/todos/$TODO_ID \
     -H "Content-Type: application/json" \
     -d '{"completed": false}'
   # Expected: 200 OK, only completed field updated
   ```

3. **Not Found Testing**:
   ```bash
   curl -X PUT http://localhost:5001/api/todos/999999 \
     -H "Content-Type: application/json" \
     -d '{"title": "Non-existent todo"}'
   # Expected: 404 Not Found
   ```

**DELETE /api/todos/:id Testing**:
1. **Valid Delete**:
   ```bash
   curl -X DELETE http://localhost:5001/api/todos/$TODO_ID
   
   # Expected Response (200 OK):
   {
     "success": true,
     "data": {
       "deletedId": 1,
       "deletedTodo": {
         "title": "Updated Title",
         "completed": false
       }
     },
     "message": "Todo deleted successfully"
   }
   ```

2. **Delete Non-existent**:
   ```bash
   curl -X DELETE http://localhost:5001/api/todos/999999
   # Expected: 404 Not Found
   ```

**Error Scenarios Testing**:
1. **Server Error Simulation**:
   ```bash
   # Stop database while server is running
   cd database && docker-compose stop mysql
   
   # Try API call
   curl http://localhost:5001/api/todos
   # Expected: 500 Internal Server Error
   
   # Restart database
   docker-compose start mysql
   ```

2. **Invalid JSON**:
   ```bash
   curl -X POST http://localhost:5001/api/todos \
     -H "Content-Type: application/json" \
     -d '{"title": "Invalid JSON"' # Missing closing brace
   # Expected: 400 Bad Request
   ```

**Performance Testing**:
```bash
# Test response times
time curl http://localhost:5001/api/todos
# Expected: < 200ms

# Test concurrent requests
for i in {1..10}; do
  curl -X POST http://localhost:5001/api/todos \
    -H "Content-Type: application/json" \
    -d '{"title": "Concurrent Todo '$i'"}' &
done
wait
# Expected: All requests succeed
```

---

## TESTING 003: Frontend component testing

**วัตถุประสงค์**: ทดสอบ individual React components

**ขั้นตอนการทำงาน**:
1. เตรียม testing environment (Jest, React Testing Library)
2. ทดสอบ individual components ใน isolation
3. ทดสอบ component props และ state
4. ทดสอบ user interactions และ events
5. ทดสอบ accessibility compliance
6. ทดสอบ responsive behavior

**Testing Environment Setup**:
```javascript
// src/setupTests.js
import '@testing-library/jest-dom';
import { server } from './mocks/server';

// Setup MSW (Mock Service Worker) for API mocking
beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
```

**Header Component Testing**:
```javascript
// src/components/__tests__/Header.test.js
import { render, screen } from '@testing-library/react';
import Header from '../Header';

describe('Header Component', () => {
  const mockStats = {
    total: 5,
    completed: 2,
    active: 3
  };

  test('renders app title', () => {
    render(<Header stats={mockStats} />);
    expect(screen.getByText('Todo List App')).toBeInTheDocument();
  });

  test('displays correct statistics', () => {
    render(<Header stats={mockStats} />);
    
    expect(screen.getByText('5')).toBeInTheDocument(); // total
    expect(screen.getByText('2')).toBeInTheDocument(); // completed
    expect(screen.getByText('3')).toBeInTheDocument(); // active
  });

  test('calculates completion percentage correctly', () => {
    render(<Header stats={mockStats} />);
    expect(screen.getByText('40%')).toBeInTheDocument(); // 2/5 = 40%
  });

  test('handles zero todos gracefully', () => {
    const emptyStats = { total: 0, completed: 0, active: 0 };
    render(<Header stats={emptyStats} />);
    expect(screen.getByText('0%')).toBeInTheDocument();
  });

  test('is accessible', () => {
    render(<Header stats={mockStats} />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
  });
});
```

**AddTodo Component Testing**:
```javascript
// src/components/__tests__/AddTodo.test.js
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AddTodo from '../AddTodo';

describe('AddTodo Component', () => {
  const mockOnAdd = jest.fn();
  
  beforeEach(() => {
    mockOnAdd.mockClear();
  });

  test('renders form elements', () => {
    render(<AddTodo onAdd={mockOnAdd} />);
    
    expect(screen.getByPlaceholderText('What needs to be done?')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add todo/i })).toBeInTheDocument();
  });

  test('handles input changes', async () => {
    const user = userEvent.setup();
    render(<AddTodo onAdd={mockOnAdd} />);
    
    const titleInput = screen.getByPlaceholderText('What needs to be done?');
    await user.type(titleInput, 'New todo item');
    
    expect(titleInput).toHaveValue('New todo item');
  });

  test('submits form with valid data', async () => {
    const user = userEvent.setup();
    render(<AddTodo onAdd={mockOnAdd} />);
    
    const titleInput = screen.getByPlaceholderText('What needs to be done?');
    const submitButton = screen.getByRole('button', { name: /add todo/i });
    
    await user.type(titleInput, 'Test todo');
    await user.click(submitButton);
    
    expect(mockOnAdd).toHaveBeenCalledWith({
      title: 'Test todo',
      description: '',
      completed: false
    });
  });

  test('validates required fields', async () => {
    const user = userEvent.setup();
    render(<AddTodo onAdd={mockOnAdd} />);
    
    const submitButton = screen.getByRole('button', { name: /add todo/i });
    await user.click(submitButton);
    
    expect(mockOnAdd).not.toHaveBeenCalled();
    expect(screen.getByText(/title is required/i)).toBeInTheDocument();
  });

  test('clears form after successful submission', async () => {
    const user = userEvent.setup();
    mockOnAdd.mockResolvedValueOnce({ id: 1, title: 'Test' });
    
    render(<AddTodo onAdd={mockOnAdd} />);
    
    const titleInput = screen.getByPlaceholderText('What needs to be done?');
    await user.type(titleInput, 'Test todo');
    await user.click(screen.getByRole('button', { name: /add todo/i }));
    
    await waitFor(() => {
      expect(titleInput).toHaveValue('');
    });
  });

  test('handles loading state', () => {
    render(<AddTodo onAdd={mockOnAdd} loading={true} />);
    
    const submitButton = screen.getByRole('button', { name: /add todo/i });
    expect(submitButton).toBeDisabled();
    expect(screen.getByRole('status')).toBeInTheDocument(); // Loading spinner
  });

  test('supports keyboard shortcuts', async () => {
    const user = userEvent.setup();
    render(<AddTodo onAdd={mockOnAdd} />);
    
    const titleInput = screen.getByPlaceholderText('What needs to be done?');
    await user.type(titleInput, 'Test todo');
    await user.keyboard('{Enter}');
    
    expect(mockOnAdd).toHaveBeenCalled();
  });
});
```

**TodoItem Component Testing**:
```javascript
// src/components/__tests__/TodoItem.test.js
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoItem from '../TodoItem';

describe('TodoItem Component', () => {
  const mockTodo = {
    id: 1,
    title: 'Test todo',
    description: 'Test description',
    completed: false,
    created_at: '2024-01-01T12:00:00.000Z',
    updated_at: '2024-01-01T12:00:00.000Z'
  };
  
  const mockHandlers = {
    onToggle: jest.fn(),
    onUpdate: jest.fn(),
    onDelete: jest.fn()
  };

  beforeEach(() => {
    Object.values(mockHandlers).forEach(mock => mock.mockClear());
  });

  test('renders todo content', () => {
    render(<TodoItem todo={mockTodo} {...mockHandlers} />);
    
    expect(screen.getByText('Test todo')).toBeInTheDocument();
    expect(screen.getByText('Test description')).toBeInTheDocument();
  });

  test('shows completed state visually', () => {
    const completedTodo = { ...mockTodo, completed: true };
    render(<TodoItem todo={completedTodo} {...mockHandlers} />);
    
    const titleElement = screen.getByText('Test todo');
    expect(titleElement).toHaveClass('line-through');
  });

  test('handles toggle completion', async () => {
    const user = userEvent.setup();
    render(<TodoItem todo={mockTodo} {...mockHandlers} />);
    
    const checkbox = screen.getByRole('checkbox');
    await user.click(checkbox);
    
    expect(mockHandlers.onToggle).toHaveBeenCalledWith(1);
  });

  test('enters edit mode on edit button click', async () => {
    const user = userEvent.setup();
    render(<TodoItem todo={mockTodo} {...mockHandlers} />);
    
    const editButton = screen.getByRole('button', { name: /edit/i });
    await user.click(editButton);
    
    expect(screen.getByDisplayValue('Test todo')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /save/i })).toBeInTheDocument();
  });

  test('saves changes in edit mode', async () => {
    const user = userEvent.setup();
    render(<TodoItem todo={mockTodo} {...mockHandlers} />);
    
    // Enter edit mode
    await user.click(screen.getByRole('button', { name: /edit/i }));
    
    // Modify title
    const titleInput = screen.getByDisplayValue('Test todo');
    await user.clear(titleInput);
    await user.type(titleInput, 'Updated todo');
    
    // Save changes
    await user.click(screen.getByRole('button', { name: /save/i }));
    
    expect(mockHandlers.onUpdate).toHaveBeenCalledWith(1, {
      title: 'Updated todo',
      description: 'Test description'
    });
  });

  test('cancels edit mode on escape key', async () => {
    const user = userEvent.setup();
    render(<TodoItem todo={mockTodo} {...mockHandlers} />);
    
    // Enter edit mode
    await user.click(screen.getByRole('button', { name: /edit/i }));
    
    // Press escape
    await user.keyboard('{Escape}');
    
    // Should be back in view mode
    expect(screen.getByText('Test todo')).toBeInTheDocument();
    expect(screen.queryByDisplayValue('Test todo')).not.toBeInTheDocument();
  });

  test('handles delete with confirmation', async () => {
    const user = userEvent.setup();
    window.confirm = jest.fn(() => true);
    
    render(<TodoItem todo={mockTodo} {...mockHandlers} />);
    
    const deleteButton = screen.getByRole('button', { name: /delete/i });
    await user.click(deleteButton);
    
    expect(window.confirm).toHaveBeenCalledWith('Are you sure you want to delete this todo?');
    expect(mockHandlers.onDelete).toHaveBeenCalledWith(1);
  });

  test('is accessible', () => {
    render(<TodoItem todo={mockTodo} {...mockHandlers} />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveAccessibleName('Mark as completed');
    
    const editButton = screen.getByRole('button', { name: /edit/i });
    expect(editButton).toBeInTheDocument();
    
    const deleteButton = screen.getByRole('button', { name: /delete/i });
    expect(deleteButton).toBeInTheDocument();
  });
});
```

**FilterTabs Component Testing**:
```javascript
// src/components/__tests__/FilterTabs.test.js
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FilterTabs from '../FilterTabs';

describe('FilterTabs Component', () => {
  const mockStats = { total: 10, active: 6, completed: 4 };
  const mockOnFilterChange = jest.fn();

  beforeEach(() => {
    mockOnFilterChange.mockClear();
  });

  test('renders all filter tabs', () => {
    render(
      <FilterTabs 
        currentFilter="all" 
        stats={mockStats} 
        onFilterChange={mockOnFilterChange} 
      />
    );
    
    expect(screen.getByRole('button', { name: /all/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /active/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /completed/i })).toBeInTheDocument();
  });

  test('displays correct badge counts', () => {
    render(
      <FilterTabs 
        currentFilter="all" 
        stats={mockStats} 
        onFilterChange={mockOnFilterChange} 
      />
    );
    
    expect(screen.getByText('10')).toBeInTheDocument(); // total
    expect(screen.getByText('6')).toBeInTheDocument();  // active
    expect(screen.getByText('4')).toBeInTheDocument();  // completed
  });

  test('highlights active tab', () => {
    render(
      <FilterTabs 
        currentFilter="active" 
        stats={mockStats} 
        onFilterChange={mockOnFilterChange} 
      />
    );
    
    const activeTab = screen.getByRole('button', { name: /active/i });
    expect(activeTab).toHaveClass('active');
  });

  test('handles filter changes', async () => {
    const user = userEvent.setup();
    render(
      <FilterTabs 
        currentFilter="all" 
        stats={mockStats} 
        onFilterChange={mockOnFilterChange} 
      />
    );
    
    const completedTab = screen.getByRole('button', { name: /completed/i });
    await user.click(completedTab);
    
    expect(mockOnFilterChange).toHaveBeenCalledWith('completed');
  });

  test('supports keyboard navigation', async () => {
    const user = userEvent.setup();
    render(
      <FilterTabs 
        currentFilter="all" 
        stats={mockStats} 
        onFilterChange={mockOnFilterChange} 
      />
    );
    
    const allTab = screen.getByRole('button', { name: /all/i });
    allTab.focus();
    
    // Navigate with arrow keys
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('button', { name: /active/i })).toHaveFocus();
    
    // Activate with Enter
    await user.keyboard('{Enter}');
    expect(mockOnFilterChange).toHaveBeenCalledWith('active');
  });
});
```

**Component Integration Testing**:
```javascript
// src/components/__tests__/App.integration.test.js
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import * as todoService from '../services/todoService';

// Mock the todoService
jest.mock('../services/todoService');

describe('App Integration', () => {
  beforeEach(() => {
    todoService.getAllTodos.mockResolvedValue([]);
    todoService.createTodo.mockImplementation((todo) => 
      Promise.resolve({ id: Date.now(), ...todo })
    );
  });

  test('loads todos on mount', async () => {
    render(<App />);
    
    await waitFor(() => {
      expect(todoService.getAllTodos).toHaveBeenCalled();
    });
  });

  test('adds new todo through form', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    // Wait for initial load
    await waitFor(() => expect(todoService.getAllTodos).toHaveBeenCalled());
    
    // Add new todo
    const titleInput = screen.getByPlaceholderText('What needs to be done?');
    await user.type(titleInput, 'New integration test todo');
    await user.click(screen.getByRole('button', { name: /add todo/i }));
    
    await waitFor(() => {
      expect(todoService.createTodo).toHaveBeenCalledWith({
        title: 'New integration test todo',
        description: '',
        completed: false
      });
    });
  });

  test('filters todos correctly', async () => {
    const mockTodos = [
      { id: 1, title: 'Active todo', completed: false },
      { id: 2, title: 'Completed todo', completed: true }
    ];
    todoService.getAllTodos.mockResolvedValue(mockTodos);
    
    const user = userEvent.setup();
    render(<App />);
    
    // Wait for todos to load
    await waitFor(() => {
      expect(screen.getByText('Active todo')).toBeInTheDocument();
      expect(screen.getByText('Completed todo')).toBeInTheDocument();
    });
    
    // Filter to active only
    await user.click(screen.getByRole('button', { name: /active/i }));
    
    expect(screen.getByText('Active todo')).toBeInTheDocument();
    expect(screen.queryByText('Completed todo')).not.toBeInTheDocument();
  });
});
```

---

## TESTING 004-010: [Continuing with remaining test scenarios]

**TESTING 004**: Integration testing - ทดสอบ full workflow จาก UI ถึง database พร้อมทดสอบ real API calls, data persistence, และ end-to-end user scenarios

**TESTING 005**: Error scenario testing - ทดสอบ network failures, server errors, timeout scenarios, และ recovery mechanisms

**TESTING 006**: Performance testing - ทดสอบ response times, memory usage, large datasets, และ optimization effectiveness

**TESTING 007**: Browser compatibility - ทดสอบใน Chrome, Firefox, Safari, Edge พร้อม cross-browser feature support

**TESTING 008**: Mobile responsiveness - ทดสอบ touch interactions, viewport sizes, และ mobile-specific behaviors

**TESTING 009**: User experience testing - ทดสอบ complete user workflows, accessibility compliance, และ usability scenarios

**TESTING 010**: Final system testing - ทดสอบ deployment readiness, production configuration, และ comprehensive system validation

---

## File Structure