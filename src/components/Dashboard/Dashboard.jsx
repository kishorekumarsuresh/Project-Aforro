import TodaysSales from '../TodaysSales/TodaysSales';
import VisitorInsights from '../VisitorInsights/VisitorInsights';
import TotalRevenue from '../TotalRevenue/TotalRevenue';
import CustomerSatisfaction from '../CustomerSatisfaction/CustomerSatisfaction';
import TargetVsReality from '../TargetVsReality/TargetVsReality';
import TopProducts from '../TopProducts/TopProducts';
import SalesMapping from '../SalesMapping/SalesMapping';
import VolumeVsService from '../VolumeVsService/VolumeVsService';

export default function Dashboard() {
  return (
    <div className="dashboard-grid">
      {/* Row 1: Today's Sales + Visitor Insights */}
      <div className="top-row">
        <TodaysSales />
        <VisitorInsights />
      </div>

      {/* Row 2: Total Revenue + Customer Satisfaction + Target vs Reality */}
      <div className="middle-row">
        <TotalRevenue />
        <CustomerSatisfaction />
        <TargetVsReality />
      </div>

      {/* Row 3: Top Products + Sales Mapping + Volume vs Service */}
      <div className="bottom-row">
        <TopProducts />
        <SalesMapping />
        <VolumeVsService />
      </div>
    </div>
  );
}
