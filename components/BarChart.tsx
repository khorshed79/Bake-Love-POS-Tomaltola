import React from 'react';

interface ChartData {
  label: string;
  value: number;
}

interface BarChartProps {
  data: ChartData[];
}

const BarChart: React.FC<BarChartProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400">No data available for this period.</div>;
  }

  const maxValue = Math.max(...data.map(d => d.value), 1); // Use 1 to avoid division by zero with all-zero data
  const chartHeight = 250;
  const yAxisOffset = 25; // Space for x-axis labels
  const xAxisOffset = 0;  // Space for y-axis labels (not used here)
  const chartDrawableHeight = chartHeight - yAxisOffset - 20; // -20 for top padding for value labels

  const slotWidth = (100 - xAxisOffset) / data.length;
  const barWidth = slotWidth * 0.6; // Bar takes 60% of its slot
  const barMargin = slotWidth * 0.2; // 20% margin on each side

  // Determine which labels to show to prevent overlap
  const showLabelInterval = data.length > 15 ? 3 : (data.length > 7 ? 2 : 1);

  return (
    <div className="w-full h-full" role="figure" aria-label="Bar chart showing sales data">
      <svg width="100%" height="100%" viewBox={`0 0 100 ${chartHeight}`} preserveAspectRatio="xMidYMax meet">
        {data.map((d, i) => {
          const barHeight = (d.value / maxValue) * chartDrawableHeight;
          const x = xAxisOffset + i * slotWidth + barMargin;
          const y = chartHeight - yAxisOffset - barHeight;

          return (
            <g key={d.label}>
              <title>{`${d.label}: Tk. ${d.value.toFixed(2)}`}</title>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight > 0 ? barHeight : 0} // Ensure height is not negative
                className="fill-current text-pink-500 hover:text-pink-400 transition-colors"
                rx="2"
                ry="2"
              />
              {/* Value label above the bar */}
              {d.value > 0 && barHeight > 10 && (
                  <text
                      x={x + barWidth / 2}
                      y={y - 4} // Position above the bar
                      textAnchor="middle"
                      className="fill-current text-gray-600 dark:text-gray-300 font-semibold text-[8px]"
                  >
                      {Math.round(d.value)}
                  </text>
              )}
              {/* X-Axis Labels, conditionally rendered */}
              {i % showLabelInterval === 0 && (
                  <text
                      x={x + barWidth / 2}
                      y={chartHeight - 5}
                      textAnchor="middle"
                      className="fill-current text-gray-500 dark:text-gray-400 font-medium text-[10px]"
                  >
                      {d.label}
                  </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default BarChart;
