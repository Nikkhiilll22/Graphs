
import ReactECharts from 'echarts-for-react';

const Charts = () => {
  // ---------- Line Chart Data ----------
  const lineOption = {
    title: {
      text: 'Sales Over Time',
    },
    tooltip: {
      trigger: 'axis',
    },
    xAxis: {
      type: 'category',
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    yAxis: {
      type: 'value',
    },
    series: [
      {
        data: [120, 200, 150, 80, 70, 110, 130],
        type: 'line',
        smooth: true,
      },
    ],
  };

  // ---------- Heatmap Data ----------
  const heatData = [];
  const hours = 24;
  const days = 7;

  for (let day = 0; day < days; day++) {
    for (let hour = 0; hour < hours; hour++) {
      heatData.push([hour, day, Math.floor(Math.random() * 100)]);
    }
  }

  const heatmapOption = {
    title: {
      text: 'Weekly Heatmap',
    },
    tooltip: {
      position: 'top',
    },
    grid: {
      height: '50%',
      top: '20%',
    },
    xAxis: {
      type: 'category',
      data: Array.from({ length: hours }, (_, i) => i + ':00'),
      splitArea: { show: true },
    },
    yAxis: {
      type: 'category',
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      splitArea: { show: true },
    },
    visualMap: {
      min: 0,
      max: 100,
      calculable: true,
      orient: 'horizontal',
      left: 'center',
      bottom: '0%',
    },
    series: [
      {
        name: 'Heatmap',
        type: 'heatmap',
        data: heatData,
        emphasis: {
          itemStyle: {
            borderColor: '#333',
            borderWidth: 1,
          },
        },
        progressive: 1000,
      },
    ],
  };

  return (
    <div>
      <div style={{ height: '400px', marginBottom: '50px' }}>
        <ReactECharts option={lineOption} />
      </div>
      <div style={{ height: '400px' }}>
        <ReactECharts option={heatmapOption} />
      </div>
    </div>
  );
};

export default Charts;


