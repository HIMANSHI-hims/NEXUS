
import './Orders.css';

function Orders() {
  const orders = [
    {
      order_id: 101,
      user_id: 1,
      product: 'Laptop',
      amount: 55000,
      status: 'Processing'
    },
    {
      order_id: 102,
      user_id: 2,
      product: 'Headphones',
      amount: 2500,
      status: 'Delivered'
    }
  ];

  return (
    <div className="orders-page">

      {/* Page Heading */}
      <div className="orders-heading">
        <h1>Order Management</h1>
        <p>View and manage customer orders across NEXUS.</p>
      </div>

      {/* Order Summary */}
      <div className="order-summary">

        <div className="order-summary-card">
          <span>Total Orders</span>
          <h2>{orders.length}</h2>
        </div>

        <div className="order-summary-card">
          <span>Total Revenue</span>
          <h2>
            ₹{orders.reduce((total, order) => total + order.amount, 0).toLocaleString('en-IN')}
          </h2>
        </div>

        <div className="order-summary-card">
          <span>Delivered Orders</span>
          <h2>
            {orders.filter(order => order.status === 'Delivered').length}
          </h2>
        </div>

      </div>

      {/* Orders Table */}
      <section className="orders-section">

        <div className="orders-section-heading">
          <h2>Recent Orders</h2>
          <p>Order records and transaction details</p>
        </div>

        <div className="orders-table-wrapper">

          <table className="orders-table">

            <thead>
              <tr>
                <th>Order ID</th>
                <th>User ID</th>
                <th>Product</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map(order => (
                <tr key={order.order_id}>
                  <td>#{order.order_id}</td>
                  <td>{order.user_id}</td>
                  <td>{order.product}</td>
                  <td>₹{order.amount.toLocaleString('en-IN')}</td>
                  <td>
                    <span className={`order-status ${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>

      </section>

    </div>
  );
}

export default Orders;
