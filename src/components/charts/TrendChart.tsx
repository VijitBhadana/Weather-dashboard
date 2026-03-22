import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { formatDate } from '../../utils/helpers';

interface TrendChartProps {
  data: Array<{ date: string; [key: string]: number | string }>;
  dataKeys: Array<{ key: string; name: string; color: string }>;
  title: string;
  yAxisLabel: string;
  chartType?: 'line' | 'bar';
}

export default function TrendChart({ data, dataKeys, title, yAxisLabel, chartType = 'line' }: TrendChartProps) {
  const formattedData = data.map(item => ({
    ...item,
    dateLabel: formatDate(item.date as string),
  }));

  const Chart = chartType === 'bar' ? BarChart : LineChart;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">{title}</h3>
      <div className="w-full overflow-x-auto">
        <div style={{ minWidth: Math.max(800, data.length * 40) + 'px' }}>
          <ResponsiveContainer width="100%" height={300}>
            <Chart data={formattedData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="dateLabel"
                stroke="#6b7280"
                tick={{ fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis stroke="#6b7280" label={{ value: yAxisLabel, angle: -90, position: 'insideLeft', style: { fill: '#6b7280' } }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                labelStyle={{ color: '#374151', fontWeight: 'bold' }}
              />
              <Legend wrapperStyle={{ paddingTop: '10px' }} />
              {dataKeys.map(({ key, name, color }) => (
                chartType === 'bar' ? (
                  <Bar key={key} dataKey={key} fill={color} name={name} />
                ) : (
                  <Line
                    key={key}
                    type="monotone"
                    dataKey={key}
                    stroke={color}
                    strokeWidth={2}
                    name={name}
                    dot={false}
                    activeDot={{ r: 6 }}
                  />
                )
              ))}
            </Chart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
