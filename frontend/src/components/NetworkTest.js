import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff, Server, Database, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { healthCheck, todoAPI } from '../services/api';

const NetworkTest = () => {
  const [tests, setTests] = useState({
    network: { status: 'pending', message: 'Testing network connectivity...' },
    backend: { status: 'pending', message: 'Testing backend server...' },
    database: { status: 'pending', message: 'Testing database connection...' },
    api: { status: 'pending', message: 'Testing API endpoints...' }
  });
  const [isRunning, setIsRunning] = useState(false);
  const [overallStatus, setOverallStatus] = useState('pending');

  const runNetworkTest = async () => {
    setIsRunning(true);
    setTests({
      network: { status: 'pending', message: 'Testing network connectivity...' },
      backend: { status: 'pending', message: 'Testing backend server...' },
      database: { status: 'pending', message: 'Testing database connection...' },
      api: { status: 'pending', message: 'Testing API endpoints...' }
    });

    // Test 1: Network connectivity (ping backend)
    try {
      const startTime = Date.now();
      const response = await fetch('/api/health', { 
        method: 'GET',
        mode: 'cors'
      });
      const duration = Date.now() - startTime;
      
      if (response.ok) {
        setTests(prev => ({
          ...prev,
          network: { 
            status: 'success', 
            message: `Network OK (${duration}ms)` 
          }
        }));
      } else {
        setTests(prev => ({
          ...prev,
          network: { 
            status: 'error', 
            message: `Network Error: ${response.status}` 
          }
        }));
      }
    } catch (error) {
      setTests(prev => ({
        ...prev,
        network: { 
          status: 'error', 
          message: `Network Error: ${error.message}` 
        }
      }));
    }

    // Test 2: Backend health check
    try {
      const health = await healthCheck();
      setTests(prev => ({
        ...prev,
        backend: { 
          status: 'success', 
          message: `Backend OK: ${health.message}` 
        }
      }));
    } catch (error) {
      setTests(prev => ({
        ...prev,
        backend: { 
          status: 'error', 
          message: `Backend Error: ${error.message}` 
        }
      }));
    }

    // Test 3: Database connection (via backend)
    try {
      const response = await fetch('/api/todos');
      if (response.ok) {
        setTests(prev => ({
          ...prev,
          database: { 
            status: 'success', 
            message: 'Database OK: Connection established' 
          }
        }));
      } else {
        setTests(prev => ({
          ...prev,
          database: { 
            status: 'error', 
            message: `Database Error: ${response.status}` 
          }
        }));
      }
    } catch (error) {
      setTests(prev => ({
        ...prev,
        database: { 
          status: 'error', 
          message: `Database Error: ${error.message}` 
        }
      }));
    }

    // Test 4: API endpoints
    try {
      const todos = await todoAPI.getAll();
      setTests(prev => ({
        ...prev,
        api: { 
          status: 'success', 
          message: `API OK: ${todos.data?.length || 0} todos retrieved` 
        }
      }));
    } catch (error) {
      setTests(prev => ({
        ...prev,
        api: { 
          status: 'error', 
          message: `API Error: ${error.message}` 
        }
      }));
    }

    setIsRunning(false);
  };

  useEffect(() => {
    // Auto-run test on component mount
    runNetworkTest();
  }, []);

  useEffect(() => {
    // Calculate overall status
    const allTests = Object.values(tests);
    const successCount = allTests.filter(test => test.status === 'success').length;
    const errorCount = allTests.filter(test => test.status === 'error').length;
    
    if (errorCount === 0 && successCount === allTests.length) {
      setOverallStatus('success');
    } else if (errorCount > 0) {
      setOverallStatus('error');
    } else {
      setOverallStatus('pending');
    }
  }, [tests]);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'pending':
        return <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />;
      default:
        return <Loader2 className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'success':
        return 'border-green-200 bg-green-50';
      case 'error':
        return 'border-red-200 bg-red-50';
      case 'pending':
        return 'border-blue-200 bg-blue-50';
      default:
        return 'border-gray-200 bg-gray-50';
    }
  };

  const getOverallStatusIcon = () => {
    switch (overallStatus) {
      case 'success':
        return <CheckCircle className="w-8 h-8 text-green-500" />;
      case 'error':
        return <XCircle className="w-8 h-8 text-red-500" />;
      case 'pending':
        return <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />;
      default:
        return <Loader2 className="w-8 h-8 text-gray-500" />;
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm shadow-xl rounded-3xl p-6 border border-white/30">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          {overallStatus === 'success' ? (
            <Wifi className="w-8 h-8 text-green-500" />
          ) : overallStatus === 'error' ? (
            <WifiOff className="w-8 h-8 text-red-500" />
          ) : (
            <Server className="w-8 h-8 text-blue-500" />
          )}
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Network Test</h2>
            <p className="text-gray-600">Test connectivity and API endpoints</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          {getOverallStatusIcon()}
          <button
            onClick={runNetworkTest}
            disabled={isRunning}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white rounded-xl font-semibold transition-all duration-200 flex items-center space-x-2"
          >
            {isRunning ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Testing...</span>
              </>
            ) : (
              <>
                <Server className="w-4 h-4" />
                <span>Run Test</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.entries(tests).map(([key, test]) => (
          <div
            key={key}
            className={`p-4 rounded-2xl border-2 ${getStatusColor(test.status)} transition-all duration-300`}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-800 capitalize">
                {key === 'network' && <Wifi className="w-4 h-4 inline mr-2" />}
                {key === 'backend' && <Server className="w-4 h-4 inline mr-2" />}
                {key === 'database' && <Database className="w-4 h-4 inline mr-2" />}
                {key === 'api' && <Server className="w-4 h-4 inline mr-2" />}
                {key}
              </h3>
              {getStatusIcon(test.status)}
            </div>
            <p className="text-sm text-gray-600">{test.message}</p>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 p-4 bg-gray-50 rounded-2xl">
        <h3 className="font-semibold text-gray-800 mb-2">Test Summary</h3>
        <div className="flex items-center space-x-4 text-sm">
          <span className="flex items-center space-x-2">
            <CheckCircle className="w-4 h-4 text-green-500" />
            <span>
              {Object.values(tests).filter(t => t.status === 'success').length} Passed
            </span>
          </span>
          <span className="flex items-center space-x-2">
            <XCircle className="w-4 h-4 text-red-500" />
            <span>
              {Object.values(tests).filter(t => t.status === 'error').length} Failed
            </span>
          </span>
          <span className="flex items-center space-x-2">
            <Loader2 className="w-4 h-4 text-blue-500" />
            <span>
              {Object.values(tests).filter(t => t.status === 'pending').length} Pending
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default NetworkTest;
