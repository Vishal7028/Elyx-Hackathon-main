import { User, MapPin, TrendingUp } from 'lucide-react';
import { MetricCharts } from '../components/MetricCharts';
import { TimelineMessage } from '../components/TimelineMessage';
import { useHealthData } from '../hooks/useHealthData';
import { useHealthStore } from '../store/healthStore';
import { calculateAge } from '../utils/dateUtils';

export function Dashboard() {
  const { memberProfile, healthMetrics, messages, isLoading } = useHealthData();
  const { latestAdherence } = useHealthStore();
  
  if (isLoading) {
    return (
      <div className="space-y-8" data-testid="dashboard-loading">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="animate-pulse">
                <div className="w-12 h-12 bg-gray-200 rounded-full mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  if (!memberProfile) {
    return (
      <div className="space-y-8" data-testid="dashboard-no-data">
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">No Data Available</h2>
          <p className="text-gray-600">Unable to load member profile data.</p>
        </div>
      </div>
    );
  }
  
  const age = calculateAge(memberProfile.dob);
  const adherencePercent = Math.round(latestAdherence);
  const recentMessages = messages.slice(-5);
  
  return (
    <div className="space-y-8" data-testid="dashboard-page">
      {/* Profile Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Info Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6" data-testid="profile-card">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-health-primary to-health-secondary rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900" data-testid="member-name">
                {memberProfile.name}
              </h3>
              <p className="text-sm text-gray-500" data-testid="member-age">
                Age {age}
              </p>
            </div>
          </div>
        </div>

        {/* Residence Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6" data-testid="residence-card">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-health-secondary to-health-accent rounded-full flex items-center justify-center">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900" data-testid="member-residence">
                {memberProfile.residence}
              </h3>
              <p className="text-sm text-gray-500">Residence</p>
            </div>
          </div>
        </div>

        {/* Adherence Card with Ring */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6" data-testid="adherence-card">
          <div className="flex items-center space-x-4">
            <div className="relative w-12 h-12">
              <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 36 36">
                <path 
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                  fill="none" 
                  stroke="#E5E7EB" 
                  strokeWidth="3"
                />
                <path 
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                  fill="none" 
                  stroke="var(--health-secondary)" 
                  strokeWidth="3" 
                  strokeDasharray={`${adherencePercent}, 100`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-semibold text-health-secondary" data-testid="adherence-percent">
                  {adherencePercent}%
                </span>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Latest Adherence</h3>
              <p className="text-sm text-gray-500">This month</p>
            </div>
          </div>
        </div>
      </div>

      {/* Health Metrics Charts */}
      <MetricCharts metrics={healthMetrics} />

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6" data-testid="recent-activity">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
        
        {recentMessages.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">No recent messages available.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {recentMessages.map((message) => (
              <div key={message.id} className="hover:bg-gray-50 rounded-lg transition-colors">
                <TimelineMessage message={message} />
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Health Goals */}
      {memberProfile.goals.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6" data-testid="health-goals">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Health Goals</h2>
          <div className="space-y-3">
            {memberProfile.goals.map((goal, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg" data-testid={`goal-${index}`}>
                <TrendingUp className="w-5 h-5 text-health-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-medium text-gray-900" data-testid={`goal-title-${index}`}>
                    {goal.goal}
                  </h3>
                  {goal.target_date && (
                    <p className="text-sm text-gray-600" data-testid={`goal-target-${index}`}>
                      Target: {goal.target_date}
                    </p>
                  )}
                  {goal.start && (
                    <p className="text-sm text-gray-600" data-testid={`goal-start-${index}`}>
                      Starts: {goal.start}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
