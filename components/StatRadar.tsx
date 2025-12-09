import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';
import { AbilityScores } from '../types';

interface StatRadarProps {
  stats: AbilityScores;
  animate?: boolean;
}

const StatRadar: React.FC<StatRadarProps> = ({ stats }) => {
  const data = [
    { subject: 'STR', A: stats.STR, fullMark: 20 },
    { subject: 'DEX', A: stats.DEX, fullMark: 20 },
    { subject: 'CON', A: stats.CON, fullMark: 20 },
    { subject: 'INT', A: stats.INT, fullMark: 20 },
    { subject: 'WIS', A: stats.WIS, fullMark: 20 },
    { subject: 'CHA', A: stats.CHA, fullMark: 20 },
  ];

  return (
    <div className="w-full h-full min-h-[200px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
          <PolarGrid stroke="#374151" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 10, fontFamily: 'Inter', fontWeight: 600 }} />
          <PolarRadiusAxis angle={30} domain={[0, 20]} tick={false} axisLine={false} />
          <Radar
            name="Stats"
            dataKey="A"
            stroke="#a855f7"
            strokeWidth={2}
            fill="#a855f7"
            fillOpacity={0.3}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0f0f12', borderColor: '#374151', color: '#e2e8f0', borderRadius: '8px', fontSize: '12px' }}
            itemStyle={{ color: '#d8b4fe' }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StatRadar;