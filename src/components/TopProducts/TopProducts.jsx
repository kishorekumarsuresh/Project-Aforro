import './TopProducts.css';

const products = [
  { rank: '01', name: 'Home Decor Range', popularity: 45, sales: '45%', color: '#3b82f6' },
  { rank: '02', name: 'Disney Princess Pink Bag 18\'', popularity: 29, sales: '29%', color: '#22c55e' },
  { rank: '03', name: 'Bathroom Essentials', popularity: 18, sales: '18%', color: '#a78bfa' },
  { rank: '04', name: 'Apple Smartwatches', popularity: 25, sales: '25%', color: '#f59e0b' },
];

export default function TopProducts() {
  return (
    <div className="top-products">
      <h2>Top Products</h2>
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Popularity</th>
            <th>Sales</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.rank}>
              <td className="product-rank">{product.rank}</td>
              <td className="product-name">{product.name}</td>
              <td>
                <div className="popularity-bar">
                  <div
                    className="popularity-fill"
                    style={{
                      width: `${product.popularity}%`,
                      background: product.color,
                    }}
                  />
                </div>
              </td>
              <td>
                <span
                  className="sales-badge"
                  style={{
                    background: `${product.color}18`,
                    color: product.color,
                  }}
                >
                  {product.sales}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
