import React, { useState, useEffect, useContext } from 'react'
import Nav from '../component/Nav'
import Sidebar from '../component/Sidebar'
import { authDataContext } from '../context/AuthContext'
import axios from 'axios'
import { Line, Doughnut, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function Home() {
  const [totalProducts, setTotalProducts] = useState(0)
  const [totalOrders, setTotalOrders] = useState(0)
  const [totalRevenue, setTotalRevenue] = useState(0)
  const [loading, setLoading] = useState(true)

  // Chart datasets states
  const [salesTrendData, setSalesTrendData] = useState({ labels: [], datasets: [] })
  const [orderStatusData, setOrderStatusData] = useState({ labels: [], datasets: [] })
  const [categoryPopularityData, setCategoryPopularityData] = useState({ labels: [], datasets: [] })
  
  const { serverUrl } = useContext(authDataContext)

  const fetchAnalytics = async () => {
    try {
      setLoading(true)
      const productsRes = await axios.get(`${serverUrl}/api/product/list`, { withCredentials: true })
      setTotalProducts(productsRes.data.length)

      const ordersRes = await axios.post(`${serverUrl}/api/order/list`, {}, { withCredentials: true })
      const orders = ordersRes.data
      setTotalOrders(orders.length)

      // Calculate Total Revenue
      const revenue = orders.reduce((sum, order) => sum + (order.amount || 0), 0)
      setTotalRevenue(revenue)

      // 1. Sales Trend (Line Chart - Last 15 unique days of orders)
      const dailyRevenue = {};
      const sortedOrders = [...orders].sort((a, b) => a.date - b.date);
      sortedOrders.forEach(order => {
        const dateKey = new Date(order.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        dailyRevenue[dateKey] = (dailyRevenue[dateKey] || 0) + order.amount;
      });

      const trendLabels = Object.keys(dailyRevenue).slice(-15);
      const trendValues = Object.values(dailyRevenue).slice(-15);

      setSalesTrendData({
        labels: trendLabels,
        datasets: [
          {
            label: 'Daily Revenue (₹)',
            data: trendValues,
            borderColor: '#0f62fe',
            backgroundColor: 'rgba(15, 98, 254, 0.1)',
            borderWidth: 2,
            tension: 0.3,
            fill: true,
            pointBackgroundColor: '#0f62fe',
            pointRadius: 4,
          }
        ]
      });

      // 2. Order Status Distribution (Doughnut Chart)
      const statuses = {};
      orders.forEach(order => {
        const status = order.status || 'Order Placed';
        statuses[status] = (statuses[status] || 0) + 1;
      });

      setOrderStatusData({
        labels: Object.keys(statuses),
        datasets: [
          {
            data: Object.values(statuses),
            backgroundColor: [
              '#0f62fe', // blue
              '#f5a623', // orange
              '#28a745', // green
              '#e0182c', // red
              '#6f42c1', // purple
              '#20c997', // teal
            ],
            borderWidth: 1,
          }
        ]
      });

      // 3. Category Popularity (Bar Chart)
      const categories = {};
      orders.forEach(order => {
        if (order.items && Array.isArray(order.items)) {
          order.items.forEach(item => {
            const cat = item.category || 'Apparel';
            const qty = item.quantity || 1;
            categories[cat] = (categories[cat] || 0) + qty;
          });
        }
      });

      setCategoryPopularityData({
        labels: Object.keys(categories),
        datasets: [
          {
            label: 'Units Sold',
            data: Object.values(categories),
            backgroundColor: 'rgba(111, 66, 193, 0.7)',
            borderColor: '#6f42c1',
            borderWidth: 1,
            hoverBackgroundColor: '#6f42c1',
          }
        ]
      });

      setLoading(false)
    } catch (err) {
      console.error("Failed to fetch analytics", err)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAnalytics()
  }, [])

  // Common chart configuration options
  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => ` ₹${context.raw.toLocaleString()}`,
        }
      }
    },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: 'rgba(150, 150, 150, 0.1)' } }
    }
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: { grid: { display: false } },
      y: { beginAtZero: true, grid: { color: 'rgba(150, 150, 150, 0.1)' } }
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: { boxWidth: 12, font: { size: 11 } }
      }
    }
  };

  return (
    <div className='w-[100vw] min-h-[100vh] bg-[#f7f8fa] dark:bg-[#0c0d0e] text-gray-800 dark:text-gray-200 transition-colors duration-300 relative pb-12'>
      <Nav />
      <Sidebar />

      <div className='w-[78vw] absolute left-[20%] flex flex-col gap-[30px] pt-[110px] pr-[4%]'>
        <div className='flex items-center justify-between w-full'>
          <h1 className='text-[28px] font-extrabold text-gray-900 dark:text-white tracking-wide'>Analytics Dashboard</h1>
          <button 
            onClick={fetchAnalytics}
            className='px-4 py-2 text-[12px] font-bold bg-[#0f62fe] hover:bg-[#004ee6] text-white rounded-xl shadow-sm transition-colors duration-250 cursor-pointer'
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <div className='w-full h-[400px] flex items-center justify-center font-bold text-gray-400'>
            Loading Analytics...
          </div>
        ) : (
          <>
            {/* Stats Cards */}
            <div className='grid grid-cols-1 md:grid-cols-3 gap-[24px] w-full'>
              <div className='bg-white dark:bg-[#151719] flex items-center justify-center flex-col gap-[12px] rounded-2xl shadow-sm border border-gray-200/60 dark:border-gray-800/80 p-6 transition-all duration-300'>
                <span className='font-bold text-[13px] text-gray-400 uppercase tracking-wider'>Total Products</span>
                <span className='px-[20px] py-[6px] bg-[#0f62fe]/10 text-[#0f62fe] dark:bg-[#0f62fe]/15 dark:text-[#4589ff] rounded-xl font-extrabold text-[24px]'>{totalProducts}</span>
              </div>
              <div className='bg-white dark:bg-[#151719] flex items-center justify-center flex-col gap-[12px] rounded-2xl shadow-sm border border-gray-200/60 dark:border-gray-800/80 p-6 transition-all duration-300'>
                <span className='font-bold text-[13px] text-gray-400 uppercase tracking-wider'>Total Orders</span>
                <span className='px-[20px] py-[6px] bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400 rounded-xl font-extrabold text-[24px]'>{totalOrders}</span>
              </div>
              <div className='bg-white dark:bg-[#151719] flex items-center justify-center flex-col gap-[12px] rounded-2xl shadow-sm border border-gray-200/60 dark:border-gray-800/80 p-6 transition-all duration-300'>
                <span className='font-bold text-[13px] text-gray-400 uppercase tracking-wider'>Total Sales</span>
                <span className='px-[20px] py-[6px] bg-[#6f42c1]/10 text-[#6f42c1] dark:bg-[#6f42c1]/15 dark:text-[#a78bfa] rounded-xl font-extrabold text-[24px]'>₹{totalRevenue.toLocaleString()}</span>
              </div>
            </div>

            {/* Charts Grid */}
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-[24px] w-full'>
              {/* Sales Trend Chart */}
              <div className='bg-white dark:bg-[#151719] border border-gray-200/60 dark:border-gray-800/80 rounded-2xl p-6 shadow-sm transition-all duration-300 flex flex-col gap-4'>
                <h3 className='font-bold text-[15px] uppercase tracking-wider text-gray-500 dark:text-gray-400'>Sales Trend (₹)</h3>
                <div className='h-[250px] relative w-full'>
                  {salesTrendData.labels.length > 0 ? (
                    <Line data={salesTrendData} options={lineOptions} />
                  ) : (
                    <div className='w-full h-full flex items-center justify-center text-gray-400 text-[13px]'>No Sales Data</div>
                  )}
                </div>
              </div>

              {/* Order Status Distribution */}
              <div className='bg-white dark:bg-[#151719] border border-gray-200/60 dark:border-gray-800/80 rounded-2xl p-6 shadow-sm transition-all duration-300 flex flex-col gap-4'>
                <h3 className='font-bold text-[15px] uppercase tracking-wider text-gray-500 dark:text-gray-400'>Order Statuses</h3>
                <div className='h-[250px] relative w-full flex items-center justify-center'>
                  {orderStatusData.labels.length > 0 ? (
                    <Doughnut data={orderStatusData} options={doughnutOptions} />
                  ) : (
                    <div className='w-full h-full flex items-center justify-center text-gray-400 text-[13px]'>No Order Status Data</div>
                  )}
                </div>
              </div>

              {/* Category Popularity */}
              <div className='bg-white dark:bg-[#151719] border border-gray-200/60 dark:border-gray-800/80 rounded-2xl p-6 shadow-sm transition-all duration-300 flex flex-col gap-4 lg:col-span-2'>
                <h3 className='font-bold text-[15px] uppercase tracking-wider text-gray-500 dark:text-gray-400'>Category Sales Popularity (Units Sold)</h3>
                <div className='h-[250px] relative w-full'>
                  {categoryPopularityData.labels.length > 0 ? (
                    <Bar data={categoryPopularityData} options={barOptions} />
                  ) : (
                    <div className='w-full h-full flex items-center justify-center text-gray-400 text-[13px]'>No Category Sales Data</div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Home;
