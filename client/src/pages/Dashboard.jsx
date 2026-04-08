import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { getDashboardStatsApi } from '../api/taskApi';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
  });

  const fetchStats = async () => {
    try {
      const res = await getDashboardStatsApi();
      setStats(res.data);
    } catch (error) {
      console.error(error);
      alert('Failed to fetch dashboard stats');
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <>
      <Navbar />
      <div className="layout">
        <Sidebar />
        <div className="page-content">
          <h2>Dashboard</h2>

          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Students</h3>
              <p>{stats.totalStudents}</p>
            </div>
            <div className="stat-card">
              <h3>Total Tasks</h3>
              <p>{stats.totalTasks}</p>
            </div>
            <div className="stat-card">
              <h3>Completed Tasks</h3>
              <p>{stats.completedTasks}</p>
            </div>
            <div className="stat-card">
              <h3>Pending Tasks</h3>
              <p>{stats.pendingTasks}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;