const OrderConfirmation = ({ order, onReset }) => {
  if (!order) {
    return null;
  }

  const { id, items, totalAmount, customerInfo, createdAt } = order;

  const formattedDate = new Date(createdAt).toLocaleString(undefined, {
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="order-confirmation">
      <h3>Order Confirmed 🎉</h3>
      <p className="order-id">Order #{id.slice(-6)}</p>
      <p className="order-timestamp">Placed {formattedDate}</p>

      <div className="order-items">
        {items.map((item) => (
          <div key={item.id} className="order-item">
            <div>
              <strong>{item.name}</strong>
              <p className="order-item-qty">
                {item.quantity} × PHP {item.price.toFixed(2)}
              </p>
            </div>
            <span className="order-item-total">PHP {(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div className="order-total">
        <span>Total Paid</span>
        <strong>PHP {totalAmount.toFixed(2)}</strong>
      </div>

      <div className="customer-card">
        <p className="customer-label">Deliver to</p>
        <strong>{customerInfo?.name}</strong>
        <p>{customerInfo?.phone}</p>
        <p>{customerInfo?.address}</p>
        {customerInfo?.instructions && (
          <p className="instructions">Note: {customerInfo.instructions}</p>
        )}
      </div>

      <button type="button" className="ghost-btn full-width" onClick={onReset}>
        Start a new order
      </button>
    </div>
  );
};

export default OrderConfirmation;

