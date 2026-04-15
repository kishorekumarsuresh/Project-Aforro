import {
  MdFileDownload,
  MdShoppingBag,
  MdInventory2,
  MdCheckCircle,
  MdPersonAdd,
} from 'react-icons/md';
import './TodaysSales.css';

const salesData = [
  {
    icon: MdShoppingBag,
    value: '$1k',
    label: 'Total Sales',
    change: '+8% from yesterday',
  },
  {
    icon: MdInventory2,
    value: '300',
    label: 'Total Order',
    change: '+5% from yesterday',
  },
  {
    icon: MdCheckCircle,
    value: '5',
    label: 'Product Sold',
    change: '+12% from yesterday',
  },
  {
    icon: MdPersonAdd,
    value: '8',
    label: 'New Customers',
    change: '0.5% from yesterday',
  },
];

export default function TodaysSales() {
  return (
    <div className="todays-sales">
      <div className="todays-sales-header">
        <div>
          <h2>Today&apos;s Sales</h2>
          <p>Sales Summary</p>
        </div>
        <button className="export-btn">
          <MdFileDownload className="text-lg" />
          Export
        </button>
      </div>

      <div className="sales-cards">
        {salesData.map((item, index) => (
          <div className="sale-card" key={index}>
            <div className="sale-card-icon">
              <item.icon />
            </div>
            <h3>{item.value}</h3>
            <p className="label">{item.label}</p>
            <span className="change">{item.change}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
