const formatDate = (date) => {
  return date.toISOString().split("T")[0];
};

const generateDailyData = () => {
  const data = [];
  const today = new Date();
  const startDate = new Date();
  startDate.setMonth(today.getMonth() - 3);

  for (let d = new Date(startDate); d <= today; d.setDate(d.getDate() + 1)) {
    data.push({
      date: formatDate(new Date(d)),
      users_active: Math.floor(Math.random() * 200) + 100,
      page_views: Math.floor(Math.random() * 2000) + 1000,
      revenue: parseFloat((Math.random() * 500 + 100).toFixed(2))
    });
  }

  return data;
};

const generateHourlyData = () => {
  const data = [];
  const today = new Date();
  const startDate = new Date();
  startDate.setMonth(today.getMonth() - 3);

  for (let d = new Date(startDate); d <= today; d.setDate(d.getDate() + 1)) {
    for (let hour = 0; hour < 24; hour++) {
      data.push({
        date: formatDate(new Date(d)),
        hour,
        users_active: Math.floor(Math.random() * 50) + 10,
        page_views: Math.floor(Math.random() * 300) + 100,
        revenue: parseFloat((Math.random() * 50 + 10).toFixed(2))
      });
    }
  }

  return data;
};

const dailyMetrics = generateDailyData();
const hourlyMetrics = generateHourlyData();

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

exports.getDailyMetrics = async (startDate, endDate) => {
  await delay(500); 

  return dailyMetrics.filter(item =>
    item.date >= startDate && item.date <= endDate
  );
};

exports.getHourlyMetrics = async (startDate, endDate) => {
  await delay(500); 

  return hourlyMetrics.filter(item =>
    item.date >= startDate && item.date <= endDate
  );
};
async function getDailyMetrics(start_date, end_date) {
  return [
    { date: start_date, users: 10 },
    { date: end_date, users: 20 }
  ];
}

async function getHourlyMetrics(start_date, end_date) {
  return [
    { hour: "10:00", users: 5 },
    { hour: "11:00", users: 8 }
  ];
}
async function getSummaryMetrics() {
  return {
    totalUsers: 100,
    totalSales: 200
  };
}

module.exports = {
  getDailyMetrics,
  getHourlyMetrics,
  getSummaryMetrics
};