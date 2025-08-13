#!/usr/bin/env node

/**
 * Todo API Test Script
 * ทดสอบ API endpoints ทั้งหมด
 */

const http = require('http');

const BASE_URL = 'http://localhost:5001';
const API_BASE = `${BASE_URL}/api`;

// Test results storage
const testResults = {
  passed: 0,
  failed: 0,
  total: 0,
  details: []
};

// Helper function to make HTTP requests
function makeRequest(method, url, data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 5001,
      path: url,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => {
        try {
          const response = JSON.parse(body);
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: response
          });
        } catch (error) {
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: body
          });
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
}

// Test function
function runTest(testName, testFunction) {
  return new Promise(async (resolve) => {
    testResults.total++;
    console.log(`\n🧪 Testing: ${testName}`);
    
    try {
      const startTime = Date.now();
      await testFunction();
      const duration = Date.now() - startTime;
      
      testResults.passed++;
      console.log(`✅ PASSED: ${testName} (${duration}ms)`);
      resolve(true);
    } catch (error) {
      testResults.failed++;
      console.log(`❌ FAILED: ${testName}`);
      console.log(`   Error: ${error.message}`);
      resolve(false);
    }
  });
}

// Test cases
async function testHealthCheck() {
  const response = await makeRequest('GET', '/api/health');
  
  if (response.statusCode !== 200) {
    throw new Error(`Expected status 200, got ${response.statusCode}`);
  }
  
  if (!response.body.success) {
    throw new Error('Expected success: true');
  }
  
  if (!response.body.message.includes('Todo API is running')) {
    throw new Error('Invalid health message');
  }
}

async function testGetAllTodos() {
  const response = await makeRequest('GET', '/api/todos');
  
  if (response.statusCode !== 200) {
    throw new Error(`Expected status 200, got ${response.statusCode}`);
  }
  
  if (!response.body.success) {
    throw new Error('Expected success: true');
  }
  
  if (!Array.isArray(response.body.data.todos)) {
    throw new Error('Expected todos array');
  }
  
  if (response.body.data.total < 1) {
    throw new Error('Expected at least 1 todo');
  }
}

async function testGetTodosWithFilter() {
  const response = await makeRequest('GET', '/api/todos?completed=false&limit=2');
  
  if (response.statusCode !== 200) {
    throw new Error(`Expected status 200, got ${response.statusCode}`);
  }
  
  if (!response.body.success) {
    throw new Error('Expected success: true');
  }
  
  if (response.body.data.todos.length > 2) {
    throw new Error('Expected max 2 todos');
  }
  
  // Check if all returned todos are not completed
  const hasCompleted = response.body.data.todos.some(todo => todo.completed);
  if (hasCompleted) {
    throw new Error('Expected only uncompleted todos');
  }
}

async function testCreateTodo() {
  const todoData = {
    title: 'Test Todo for API Testing',
    description: 'This todo is created during API testing'
  };
  
  const response = await makeRequest('POST', '/api/todos', todoData);
  
  if (response.statusCode !== 201) {
    throw new Error(`Expected status 201, got ${response.statusCode}`);
  }
  
  if (!response.body.success) {
    throw new Error('Expected success: true');
  }
  
  if (!response.body.data.todo) {
    throw new Error('Expected todo data in response');
  }
  
  if (response.body.data.todo.title !== todoData.title) {
    throw new Error('Title mismatch');
  }
  
  // Store todo ID for later tests
  global.testTodoId = response.body.data.todo.id;
}

async function testUpdateTodo() {
  if (!global.testTodoId) {
    throw new Error('No test todo ID available');
  }
  
  const updateData = {
    title: 'Updated Test Todo',
    completed: true
  };
  
  const response = await makeRequest('PUT', `/api/todos/${global.testTodoId}`, updateData);
  
  if (response.statusCode !== 200) {
    throw new Error(`Expected status 200, got ${response.statusCode}`);
  }
  
  if (!response.body.success) {
    throw new Error('Expected success: true');
  }
  
  if (response.body.data.todo.title !== updateData.title) {
    throw new Error('Title not updated');
  }
  
  if (response.body.data.todo.completed !== 1) {
    throw new Error('Completed status not updated');
  }
}

async function testDeleteTodo() {
  if (!global.testTodoId) {
    throw new Error('No test todo ID available');
  }
  
  const response = await makeRequest('DELETE', `/api/todos/${global.testTodoId}`);
  
  if (response.statusCode !== 200) {
    throw new Error(`Expected status 200, got ${response.statusCode}`);
  }
  
  if (!response.body.success) {
    throw new Error('Expected success: true');
  }
  
  if (response.body.data.deletedId !== global.testTodoId) {
    throw new Error('Deleted ID mismatch');
  }
}

async function testValidationErrors() {
  // Test missing title
  const response1 = await makeRequest('POST', '/api/todos', { description: 'No title' });
  
  if (response1.statusCode !== 400) {
    throw new Error(`Expected status 400, got ${response1.statusCode}`);
  }
  
  if (response1.body.success) {
    throw new Error('Expected success: false');
  }
  
  if (response1.body.error !== 'Title is required') {
    throw new Error('Expected title required error');
  }
  
  // Test invalid ID format
  const response2 = await makeRequest('PUT', '/api/todos/invalid-id', { title: 'Test' });
  
  if (response2.statusCode !== 400) {
    throw new Error(`Expected status 400, got ${response2.statusCode}`);
  }
  
  if (response2.body.success) {
    throw new Error('Expected success: false');
  }
}

async function testNotFoundErrors() {
  const response = await makeRequest('GET', '/api/todos/999999');
  
  if (response.statusCode !== 404) {
    throw new Error(`Expected status 404, got ${response.statusCode}`);
  }
  
  if (response.body.success) {
    throw new Error('Expected success: false');
  }
}

async function test404Handler() {
  const response = await makeRequest('GET', '/nonexistent-route');
  
  if (response.statusCode !== 404) {
    throw new Error(`Expected status 404, got ${response.statusCode}`);
  }
  
  if (response.body.success) {
    throw new Error('Expected success: false');
  }
  
  if (!response.body.error.includes('Cannot GET')) {
    throw new Error('Expected 404 error message');
  }
}

// Main test runner
async function runAllTests() {
  console.log('🚀 Starting Todo API Tests...\n');
  
  const tests = [
    { name: 'Health Check', fn: testHealthCheck },
    { name: 'Get All Todos', fn: testGetAllTodos },
    { name: 'Get Todos with Filter', fn: testGetTodosWithFilter },
    { name: 'Create Todo', fn: testCreateTodo },
    { name: 'Update Todo', fn: testUpdateTodo },
    { name: 'Delete Todo', fn: testDeleteTodo },
    { name: 'Validation Errors', fn: testValidationErrors },
    { name: 'Not Found Errors', fn: testNotFoundErrors },
    { name: '404 Handler', fn: test404Handler }
  ];
  
  for (const test of tests) {
    await runTest(test.name, test.fn);
  }
  
  // Print summary
  console.log('\n📊 Test Results Summary');
  console.log('========================');
  console.log(`✅ Passed: ${testResults.passed}`);
  console.log(`❌ Failed: ${testResults.failed}`);
  console.log(`📊 Total: ${testResults.total}`);
  console.log(`📈 Success Rate: ${((testResults.passed / testResults.total) * 100).toFixed(1)}%`);
  
  if (testResults.failed === 0) {
    console.log('\n🎉 All tests passed! Todo API is working correctly.');
  } else {
    console.log('\n⚠️  Some tests failed. Please check the errors above.');
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  runAllTests().catch(console.error);
}

module.exports = {
  runAllTests,
  makeRequest,
  testResults
};
