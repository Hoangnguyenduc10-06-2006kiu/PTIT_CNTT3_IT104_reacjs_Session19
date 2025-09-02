import React, { useMemo } from 'react';

const ShoppingCart = () => {
  const cartItems = [
    { id: 1, name: 'Sản phẩm A', price: 100000, quantity: 2 },
    { id: 2, name: 'Sản phẩm B', price: 200000, quantity: 1 },
  ];

  const totalAmount = useMemo(() => {
    let total = 0;
    for (let i = 0; i < cartItems.length; i++) {
      total += cartItems[i].price * cartItems[i].quantity;
    }
    return total;
  }, [cartItems]);

  return (
    <div>
      <h1>Giỏ hàng</h1>
      <ul>
        {cartItems.map(item => (
          <li key={item.id}>
            {item.name} - {item.quantity} x {item.price.toLocaleString()} VND
          </li>
        ))}
      </ul>
      <h3>Tổng giá trị đơn hàng: {totalAmount.toLocaleString()} VND</h3>
    </div>
  );
};

export default ShoppingCart;
