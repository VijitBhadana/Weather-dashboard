import { Video as LucideIcon } from 'lucide-react';

interface MetricCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  unit?: string;
  bgColor?: string;
}

export default function MetricCard({ icon: Icon, label, value, unit, bgColor = 'bg-white' }: MetricCardProps) {
  return (
    <div className={`${bgColor} rounded-lg shadow-md p-4 flex items-center space-x-4 hover:shadow-lg transition-shadow`}>
      <div className="flex-shrink-0">
        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
          <Icon className="w-6 h-6 text-blue-600" />
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-600 font-medium">{label}</p>
        <p className="text-2xl font-bold text-gray-900">
          {value}
          {unit && <span className="text-lg text-gray-600 ml-1">{unit}</span>}
        </p>
      </div>
    </div>
  );
}
