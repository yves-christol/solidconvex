import { Component } from 'solid-js';
import { A } from '@solidjs/router';
import { useUser } from '../auth';
import { AuthButton } from './';

/**
 * Another protected route demo to test multiple protected routes
 */
const ProfileDemo: Component = () => {
  const user = useUser();

  return (
    <div class="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-purple-50 to-pink-100 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl mx-auto">
        <div class="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8">
          <div class="text-center mb-8">
            <div class="flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-500 mx-auto mb-4 shadow-lg">
              <svg class="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
            </div>
            <h1 class="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-2">
              User Profile
            </h1>
            <p class="text-gray-600">Manage your account and preferences</p>
          </div>
          
          <div class="space-y-6">
            <div class="p-6 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl shadow-sm">
              <div class="flex items-center space-x-3">
                <div class="flex items-center justify-center h-10 w-10 rounded-xl bg-purple-100">
                  <svg class="h-6 w-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="text-lg font-bold text-purple-900">Protected Profile Access! 👤</h3>
                  <p class="text-sm text-purple-800">This is another secured route</p>
                </div>
              </div>
            </div>
            
            <div class="bg-gradient-to-br from-gray-50 to-slate-50 rounded-2xl p-6 border border-gray-200">
              <h3 class="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <svg class="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"></path>
                </svg>
                Profile Information
              </h3>
              <div class="grid grid-cols-1 gap-4">
                <div class="p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                  <div class="flex items-center space-x-3">
                    <div class="flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600">
                      <span class="text-lg font-bold text-white">
                        {user()?.email?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div class="flex-1">
                      <p class="font-semibold text-gray-900">{user()?.name || user()?.email?.split('@')[0]}</p>
                      <p class="text-sm text-gray-600">{user()?.email}</p>
                    </div>
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div class="p-3 bg-white rounded-xl border border-gray-100">
                    <p class="text-xs font-medium text-gray-500 uppercase tracking-wide">User ID</p>
                    <p class="text-sm font-mono text-gray-900 mt-1">{user()?._id}</p>
                  </div>
                  <div class="p-3 bg-white rounded-xl border border-gray-100">
                    <p class="text-xs font-medium text-gray-500 uppercase tracking-wide">Member Since</p>
                    <p class="text-sm font-semibold text-gray-900 mt-1">
                      {user()?._creationTime 
                        ? new Date(user()!._creationTime).toLocaleDateString()
                        : 'Unknown'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div class="pt-6 border-t border-gray-200 space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <A 
                  href="/dashboard" 
                  class="flex items-center justify-center py-3 px-4 border border-gray-200 rounded-xl shadow-lg text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 transform hover:scale-105"
                >
                  <svg class="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                  </svg>
                  Dashboard
                </A>
                
                <A 
                  href="/" 
                  class="flex items-center justify-center py-3 px-4 border border-transparent rounded-xl shadow-lg text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all duration-200 transform hover:scale-105"
                >
                  <svg class="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                  </svg>
                  Back to Home
                </A>
              </div>
              
              <div class="pt-4">
                <AuthButton className="w-full justify-center" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDemo;