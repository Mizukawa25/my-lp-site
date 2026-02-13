import './topPage.css';

export const TopPage = () => {
  return (
    <div className="top-page">
      <div className="top-page-header">
        <h1 className="top-page-title">ダッシュボード</h1>
        <p className="top-page-subtitle">管理画面トップページ</p>
      </div>
      
      <div className="top-page-content">
        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h3 className="dashboard-card-title">見積もり件数</h3>
            <p className="dashboard-card-value">0</p>
          </div>
          
          <div className="dashboard-card">
            <h3 className="dashboard-card-title">配車確定件数</h3>
            <p className="dashboard-card-value">0</p>
          </div>
          
          <div className="dashboard-card">
            <h3 className="dashboard-card-title">バス台数</h3>
            <p className="dashboard-card-value">0</p>
          </div>
          
          <div className="dashboard-card">
            <h3 className="dashboard-card-title">ユーザー数</h3>
            <p className="dashboard-card-value">0</p>
          </div>
        </div>
        
        <div className="dashboard-section">
          <h2 className="dashboard-section-title">最近の活動</h2>
          <div className="activity-list">
            <div className="activity-item">
              <p className="activity-text">活動履歴がここに表示されます</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
