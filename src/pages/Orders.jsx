import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { backendUrl, currency } from '../App';
import { toast } from 'react-toastify';
import { assets } from '../assets/assets';

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    if (!token) return;
    try {
      const response = await axios.post(backendUrl + '/api/order/list', {}, { headers: { token } });
      if (response.data.success) {
        setOrders(response.data.orders.reverse());
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(
        backendUrl + '/api/order/status',
        { orderId, status: event.target.value },
        { headers: { token } }
      );
      if (response.data.success) {
        await fetchAllOrders();
      }
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, [token]);

  return (
    <div className="px-4 md:px-10 py-6">
      <h2 className="text-xl font-semibold mb-6 text-gray-800">All Orders</h2>

      <div className="space-y-5">
        {orders.map((order, index) => (
          <div
            key={index}
            className="grid grid-cols-1 sm:grid-cols-[40px_1.8fr_1.2fr_0.8fr_1fr] gap-4 bg-white shadow rounded-lg border border-gray-200 p-5 text-sm text-gray-800"
          >
            {/* Icon */}
            <div className="flex items-start">
              <img className="w-6 mt-1" src={assets.parcel_icon} alt="parcel" />
            </div>

            {/* Items + Customer Info */}
            <div>
              <div className="mb-2">
                {order.items.map((item, i) => (
                  <p key={i} className="text-gray-700 leading-snug">
                    {item.name} x {item.quantity} <span className="text-gray-500">({item.size})</span>
                    {i < order.items.length - 1 ? ',' : ''}
                  </p>
                ))}
              </div>
              <p className="font-medium text-gray-900 mt-2">
                {order.address.firstName} {order.address.lastName}
              </p>
              <p>{order.address.street}</p>
              <p>
                {order.address.city}, {order.address.state}, {order.address.country},{' '}
                {order.address.zipcode}
              </p>
              <p className="text-gray-600">{order.address.phone}</p>
            </div>

            {/* Meta Info */}
            <div>
              <p>Items: {order.items.length}</p>
              <p className="mt-2">Method: {order.paymentMethod}</p>
              <p>Payment: <span className={order.payment ? 'text-green-600 font-medium' : 'text-red-500 font-medium'}>
                {order.payment ? 'Done' : 'Pending'}
              </span></p>
              <p>Date: {new Date(order.date).toLocaleDateString()}</p>
            </div>

            {/* Total */}
            <div className="font-semibold text-lg text-gray-900">{currency}{order.amount}</div>

            {/* Status Dropdown */}
            <div>
              <select
                onChange={(e) => statusHandler(e, order._id)}
                value={order.status}
                className="w-full bg-gray-100 p-2 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Order Placed">Order Placed</option>
                <option value="Packing">Packing</option>
                <option value="Shipped">Shipped</option>
                <option value="Out for delivery">Out for delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
