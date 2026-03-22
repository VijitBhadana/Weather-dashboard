import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { formatTime } from '../../utils/helpers';

interface HourlyChartProps {
  data: Array<{ time: string; [key: string]: number | string }>;
  dataKeys: Array<{ key: string; name: string; color: string }>;
  title: string;
  yAxisLabel: string;
}

export default function HourlyChart({ data, dataKeys, title, yAxisLabel }: HourlyChartProps) {
  const formattedData = data.map(item => ({
    ...item,
    timeLabel: formatTime(item.time as string),
  }));

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">{title}</h3>
      <div className="w-full overflow-x-auto">
        <div style={{ minWidth: '800px' }}>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={formattedData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="timeLabel"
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
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
