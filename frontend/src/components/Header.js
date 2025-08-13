import React from 'react';
import { BarChart3, CheckCircle, Clock, TrendingUp, Sparkles, Target, Zap, Plus } from 'lucide-react';

const Header = ({ stats, title = "Todo List App" }) => {
  // Calculate completion percentage safely
  const completionPercentage = stats.total > 0 
    ? Math.round((stats.completed / stats.total) * 100) 
    : 0;

  // Get achievement level
  const getAchievementLevel = () => {
    if (completionPercentage === 0) return { level: 'Beginner', icon: Sparkles, color: 'blue' };
    if (completionPercentage < 25) return { level: 'Getting Started', icon: Target, color: 'yellow' };
    if (completionPercentage < 50) return { level: 'Making Progress', icon: TrendingUp, color: 'orange' };
    if (completionPercentage < 75) return { level: 'Almost There', icon: Zap, color: 'purple' };
    if (completionPercentage < 100) return { level: 'Nearly Perfect', icon: CheckCircle, color: 'green' };
    return { level: 'Perfect!', icon: Sparkles, color: 'emerald' };
  };

  const achievement = getAchievementLevel();
  const AchievementIcon = achievement.icon;

  // Enhanced stat card component with better colors
  const StatCard = ({ icon: Icon, label, value, color, subtitle }) => {
    const colorClasses = {
      blue: {
        bg: 'from-blue-50 to-blue-100',
        iconBg: 'from-blue-500 to-blue-600',
        progress: 'from-blue-400 to-blue-600',
        text: 'text-blue-600'
      },
      green: {
        bg: 'from-green-50 to-green-100',
        iconBg: 'from-green-500 to-green-600',
        progress: 'from-green-400 to-green-600',
        text: 'text-green-600'
      },
      orange: {
        bg: 'from-orange-50 to-orange-100',
        iconBg: 'from-orange-500 to-orange-600',
        progress: 'from-orange-400 to-orange-600',
        text: 'text-orange-600'
      },
      purple: {
        bg: 'from-purple-50 to-purple-100',
        iconBg: 'from-purple-500 to-purple-600',
        progress: 'from-purple-400 to-purple-600',
        text: 'text-purple-600'
      }
    };

    const colors = colorClasses[color] || colorClasses.blue;

    return (
      <div className="group relative overflow-hidden bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
        {/* Background gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${colors.bg} opacity-60 group-hover:opacity-80 transition-opacity duration-500`}></div>
        
        {/* Content */}
        <div className="relative p-3 sm:p-4 md:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 sm:mb-4 space-y-2 sm:space-y-0">
            <div className="flex-1">
              <p className="text-xs sm:text-sm font-bold text-gray-700 uppercase tracking-wider mb-1 sm:mb-2">{label}</p>
              <p className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-1">{value}</p>
              {subtitle && (
                <p className="text-xs sm:text-sm text-gray-600 font-medium">{subtitle}</p>
              )}
            </div>
            <div className={`p-3 sm:p-4 rounded-2xl bg-gradient-to-br ${colors.iconBg} shadow-xl group-hover:scale-110 transition-transform duration-300 self-start sm:self-auto`}>
              <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
            </div>
          </div>
          
          {/* Enhanced progress indicator */}
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden shadow-inner">
            <div 
              className={`h-3 bg-gradient-to-r ${colors.progress} rounded-full transition-all duration-1000 ease-out relative overflow-hidden`}
              style={{ width: `${Math.min(100, (value / Math.max(stats.total, 1)) * 100)}%` }}
            >
              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full opacity-20 -translate-y-48 translate-x-48"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-br from-pink-200 to-red-200 rounded-full opacity-20 translate-y-32 -translate-x-32"></div>
      
      <header className="relative bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl p-4 sm:p-6 md:p-8 lg:p-10 mb-4 sm:mb-6 md:mb-8 border border-white/30">
        {/* App Title Section */}
        <div className="text-center mb-6 sm:mb-8 md:mb-10">
          <div className="inline-flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 mb-4 sm:mb-6">
            <div className="p-3 sm:p-4 bg-gradient-to-br from-blue-500 via-purple-600 to-pink-600 rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent drop-shadow-lg">
              {title}
            </h1>
          </div>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-700 font-semibold mb-4 sm:mb-6 leading-relaxed px-4">
            Organize your tasks efficiently and achieve your goals
          </p>
          
          {/* Enhanced Achievement Badge */}
          {stats.total > 0 && (
            <div className="inline-flex items-center space-x-3 mt-6 px-6 py-3 bg-gradient-to-r from-white to-gray-50 rounded-2xl border-2 border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className={`p-2 bg-gradient-to-br from-${achievement.color}-500 to-${achievement.color}-600 rounded-xl`}>
                <AchievementIcon className="w-6 h-6 text-white" />
              </div>
              <span className={`text-lg font-bold text-${achievement.color}-700 uppercase tracking-wide`}>
                {achievement.level}
              </span>
            </div>
          )}
        </div>
        
        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={BarChart3}
            label="Total Tasks"
            value={stats.total}
            color="blue"
            subtitle="All todos"
          />
          
          <StatCard
            icon={CheckCircle}
            label="Completed"
            value={stats.completed}
            color="green"
            subtitle="Done tasks"
          />
          
          <StatCard
            icon={Clock}
            label="Active"
            value={stats.active}
            color="orange"
            subtitle="Pending tasks"
          />
          
          <StatCard
            icon={TrendingUp}
            label="Progress"
            value={`${completionPercentage}%`}
            color="purple"
            subtitle="Completion rate"
          />
        </div>

        {/* Enhanced Progress Section */}
        {stats.total > 0 && (
          <div className="bg-gradient-to-br from-white via-gray-50 to-gray-100 rounded-3xl p-8 border-2 border-gray-200 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl shadow-lg">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">Overall Progress</h3>
                  <p className="text-gray-600">Track your completion journey</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                  {completionPercentage}%
                </span>
                <p className="text-lg text-gray-600 font-semibold">Complete</p>
              </div>
            </div>
            
            {/* Enhanced Progress Bar */}
            <div className="relative mb-8">
              <div className="w-full bg-gray-200 rounded-full h-6 overflow-hidden shadow-inner border border-gray-300">
                <div 
                  className="h-6 bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 rounded-full transition-all duration-1500 ease-out relative overflow-hidden"
                  style={{ width: `${completionPercentage}%` }}
                >
                  {/* Animated shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-pulse"></div>
                  {/* Progress glow */}
                  <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 via-blue-500/20 to-purple-600/20 blur-sm"></div>
                </div>
              </div>
              
              {/* Progress markers */}
              <div className="flex justify-between text-sm text-gray-600 mt-3 font-semibold">
                <span className="px-2 py-1 bg-gray-100 rounded">0%</span>
                <span className="px-2 py-1 bg-gray-100 rounded">25%</span>
                <span className="px-2 py-1 bg-gray-100 rounded">50%</span>
                <span className="px-2 py-1 bg-gray-100 rounded">75%</span>
                <span className="px-2 py-1 bg-gray-100 rounded">100%</span>
              </div>
            </div>
            
            {/* Enhanced Progress insights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <div className="text-center p-4 sm:p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl border-2 border-green-200 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-2 sm:mb-3 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <p className="text-2xl sm:text-3xl font-black text-green-700 mb-1">{stats.completed}</p>
                <p className="text-sm sm:text-lg text-green-600 font-semibold">Tasks Done</p>
              </div>
              <div className="text-center p-4 sm:p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl border-2 border-orange-200 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-2 sm:mb-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <p className="text-2xl sm:text-3xl font-black text-orange-700 mb-1">{stats.active}</p>
                <p className="text-sm sm:text-lg text-orange-600 font-semibold">Still Pending</p>
              </div>
              <div className="text-center p-4 sm:p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl border-2 border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-2 sm:mb-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <BarChart3 className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <p className="text-2xl sm:text-3xl font-black text-blue-700 mb-1">{stats.total - stats.completed}</p>
                <p className="text-sm sm:text-lg text-blue-600 font-semibold">Remaining</p>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Empty State */}
        {stats.total === 0 && (
          <div className="text-center py-16">
            <div className="relative mb-8">
              <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 rounded-full flex items-center justify-center shadow-2xl border-4 border-white">
                <BarChart3 className="w-16 h-16 text-gray-400" />
              </div>
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 rounded-full flex items-center justify-center shadow-xl animate-bounce">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                <Target className="w-4 h-4 text-white" />
              </div>
            </div>
            <h3 className="text-3xl font-black text-gray-800 mb-4">Ready to Get Started?</h3>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto">
              Create your first todo and begin your productivity journey. Every great achievement starts with a single step.
            </p>
            <div className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-600 text-white rounded-2xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105">
              <Plus className="w-6 h-6" />
              <span>Add Your First Todo</span>
            </div>
          </div>
        )}
      </header>
    </div>
  );
};

export default Header;
