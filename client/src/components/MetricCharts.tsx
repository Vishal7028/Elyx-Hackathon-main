import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { HealthMetrics } from '../types/health';

interface MetricChartsProps {
  metrics: HealthMetrics;
}

export function MetricCharts({ metrics }: MetricChartsProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6" data-testid="metric-charts">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900" data-testid="charts-title">
          Health Metrics Trends
        </h2>
        <div className="flex space-x-2">
          <button className="px-3 py-1 text-xs font-medium text-health-primary bg-health-primary/10 rounded-full" data-testid="period-3m">
            3M
          </button>
          <button className="px-3 py-1 text-xs font-medium text-gray-500 hover:text-gray-700 rounded-full" data-testid="period-6m">
            6M
          </button>
          <button className="px-3 py-1 text-xs font-medium text-gray-500 hover:text-gray-700 rounded-full" data-testid="period-1y">
            1Y
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* HRV Chart */}
        <div className="space-y-3" data-testid="hrv-chart">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-700">HRV (ms)</h3>
            <span className="text-sm text-health-secondary font-semibold" data-testid="hrv-current">
              {metrics.hrv.current}
            </span>
          </div>
          <div className="h-24">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics.hrv.data}>
                <XAxis dataKey="date" hide />
                <YAxis hide />
                <Tooltip 
                  formatter={(value) => [`${value} ms`, 'HRV']}
                  labelFormatter={(label) => `Date: ${label}`}
                />
                <Bar dataKey="value" fill="var(--health-primary)" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center space-x-1">
            <TrendingUp className="w-3 h-3 text-green-500" />
            <p className="text-xs text-gray-500" data-testid="hrv-trend">
              Trending up {metrics.hrv.trend}%
            </p>
          </div>
        </div>

        {/* Sleep Score Chart */}
        <div className="space-y-3" data-testid="sleep-chart">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-700">Sleep Score</h3>
            <span className="text-sm text-health-secondary font-semibold" data-testid="sleep-current">
              {metrics.sleep.current}
            </span>
          </div>
          <div className="h-24">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics.sleep.data}>
                <XAxis dataKey="date" hide />
                <YAxis hide />
                <Tooltip 
                  formatter={(value) => [value, 'Sleep Score']}
                  labelFormatter={(label) => `Date: ${label}`}
                />
                <Bar dataKey="value" fill="var(--health-secondary)" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center space-x-1">
            <TrendingUp className="w-3 h-3 text-green-500" />
            <p className="text-xs text-gray-500" data-testid="sleep-trend">
              Trending up {metrics.sleep.trend}%
            </p>
          </div>
        </div>

        {/* ApoB Chart */}
        <div className="space-y-3" data-testid="apob-chart">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-700">ApoB (mg/dL)</h3>
            <span className="text-sm text-health-accent font-semibold" data-testid="apob-current">
              {metrics.apoB.current}
            </span>
          </div>
          <div className="h-24">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics.apoB.data}>
                <XAxis dataKey="date" hide />
                <YAxis hide />
                <Tooltip 
                  formatter={(value) => [`${value} mg/dL`, 'ApoB']}
                  labelFormatter={(label) => `Date: ${label}`}
                />
                <Bar dataKey="value" fill="var(--health-accent)" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center space-x-1">
            <TrendingDown className="w-3 h-3 text-green-500" />
            <p className="text-xs text-gray-500" data-testid="apob-trend">
              Trending down {Math.abs(metrics.apoB.trend)}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
