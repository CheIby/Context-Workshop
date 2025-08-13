// Test script for todoService
import { getAllTodos, createTodo, getTodoStats } from './src/services/todoService.js';

async function testTodoService() {
  try {
    console.log('🧪 Testing Todo Service...');
    
    // Test get all todos
    console.log('\n1. Testing getAllTodos...');
    const todos = await getAllTodos();
    console.log(`✅ Found ${todos.length} todos`);
    
    // Test get todo stats
    console.log('\n2. Testing getTodoStats...');
    const stats = await getTodoStats();
    console.log('✅ Stats:', stats);
    
    // Test create todo
    console.log('\n3. Testing createTodo...');
    const newTodo = await createTodo({
      title: 'Test Todo from Frontend',
      description: 'This todo was created by testing the service'
    });
    console.log('✅ Created todo:', newTodo.title);
    
    console.log('\n🎉 All tests passed!');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Run test if this file is executed directly
if (typeof window === 'undefined') {
  // Node.js environment
  testTodoService();
} else {
  // Browser environment
  window.testTodoService = testTodoService;
}
