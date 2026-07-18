import React, { useContext, useEffect, useState } from 'react'
import Title from '../component/Title'
import { shopDataContext } from '../context/ShopContext'
import { authDataContext } from '../context/AuthContext'
import axios from 'axios'
import { IoCloseOutline, IoCheckmarkSharp } from 'react-icons/io5'

function Order() {
    let [orderData,setOrderData] = useState([])
    let [selectedTrackOrder, setSelectedTrackOrder] = useState(null)
    let {currency} = useContext(shopDataContext)
    let {serverUrl} = useContext(authDataContext)

    const loadOrderData = async () => {
       try {
      const result = await axios.post(serverUrl + '/api/order/userorder',{},{withCredentials:true})
      if(result.data){
        let allOrdersItem = []
        result.data.map((order)=>{
          order.items.map((item)=>{
            item['status'] = order.status
            item['payment'] = order.payment
            item['paymentMethod'] = order.paymentMethod
            item['date'] = order.date
            item['address'] = order.address
            item['orderId'] = order._id
            allOrdersItem.push(item)
          })
        })
        setOrderData(allOrdersItem.reverse())
        
        // Sync selected tracking order if it's currently open (using functional updater to avoid stale closure)
        setSelectedTrackOrder(prev => {
          if (!prev) return null;
          const updatedTrackOrder = allOrdersItem.find(item => 
            item.orderId === prev.orderId && 
            item._id === prev._id && 
            item.size === prev.size
          );
          return updatedTrackOrder || prev;
        });
      }
    } catch (error) {
      console.log(error)
    }
    }

    const getStageDate = (orderDate, daysToAdd) => {
      const date = new Date(orderDate);
      date.setDate(date.getDate() + daysToAdd);
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    const handleDownloadInvoice = (currentItem) => {
      const transactionItems = orderData.filter(item => item.orderId === currentItem.orderId);
      const subtotal = transactionItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
      const finalAmount = currentItem.amount;
      const discountAmount = Math.max(0, (subtotal + 40) - finalAmount);

      const printWindow = window.open("", "_blank");
      if (!printWindow) {
        alert("Please allow popups to download/print the invoice");
        return;
      }
      
      const addr = currentItem.address || {};
      const street = addr.street || "";
      const city = addr.city || "";
      const state = addr.state || "";
      const pincode = addr.pincode || "";
      const country = addr.country || "";
      const phone = addr.phone || "";
      const name = `${addr.firstName || ""} ${addr.lastName || ""}`;

      const invoiceHtml = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>Invoice - ${currentItem.orderId}</title>
          <style>
            body {
              font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
              color: #333;
              margin: 0;
              padding: 40px;
              font-size: 14px;
              line-height: 1.6;
            }
            .invoice-box {
              max-width: 800px;
              margin: auto;
              border: 1px solid #eee;
              box-shadow: 0 0 10px rgba(0, 0, 0, 0.05);
              padding: 40px;
              border-radius: 12px;
              background: #fff;
            }
            .header {
              display: flex;
              justify-content: space-between;
              align-items: center;
              border-bottom: 2px solid #0f62fe;
              padding-bottom: 20px;
              margin-bottom: 30px;
            }
            .logo {
              font-size: 28px;
              font-weight: 800;
              color: #0f62fe;
              letter-spacing: 1px;
            }
            .title {
              font-size: 20px;
              font-weight: 700;
              text-align: right;
              color: #555;
            }
            .details-grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 40px;
              margin-bottom: 40px;
            }
            .details-block h3 {
              font-size: 13px;
              font-weight: 800;
              text-transform: uppercase;
              letter-spacing: 0.5px;
              color: #888;
              margin-top: 0;
              margin-bottom: 10px;
              border-bottom: 1px solid #eee;
              padding-bottom: 6px;
            }
            .details-block p {
              margin: 4px 0;
              color: #555;
              font-weight: 500;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              text-align: left;
              margin-bottom: 30px;
            }
            th {
              background: #f8f9fa;
              border-bottom: 2px solid #dee2e6;
              color: #555;
              font-weight: 700;
              padding: 12px;
              font-size: 13px;
            }
            td {
              padding: 12px;
              border-bottom: 1px solid #eee;
              color: #666;
              font-weight: 500;
            }
            .total-box {
              float: right;
              width: 300px;
              margin-top: 20px;
            }
            .total-row {
              display: flex;
              justify-content: space-between;
              padding: 8px 0;
              font-size: 13px;
              font-weight: 600;
              color: #666;
            }
            .total-row.grand-total {
              border-top: 2px solid #dee2e6;
              font-size: 16px;
              font-weight: 800;
              color: #000;
              padding-top: 12px;
            }
            .footer {
              clear: both;
              text-align: center;
              padding-top: 50px;
              color: #aaa;
              font-size: 11px;
              font-weight: bold;
            }
            @media print {
              body {
                padding: 0;
              }
              .invoice-box {
                border: none;
                box-shadow: none;
                padding: 0;
              }
            }
          </style>
        </head>
        <body>
          <div class="invoice-box">
            <div class="header">
              <div class="logo">OneCart</div>
              <div class="title">INVOICE RECEIPT</div>
            </div>
            
            <div class="details-grid">
              <div class="details-block">
                <h3>Order Details</h3>
                <p><strong>Order ID:</strong> ${currentItem.orderId}</p>
                <p><strong>Date:</strong> ${new Date(currentItem.date).toLocaleDateString()}</p>
                <p><strong>Payment Mode:</strong> ${currentItem.paymentMethod.toUpperCase()}</p>
                <p><strong>Payment Status:</strong> Paid</p>
              </div>
              <div class="details-block">
                <h3>Shipping Address</h3>
                <p><strong>${name}</strong></p>
                <p>${street}</p>
                <p>${city}, ${state} - ${pincode}</p>
                <p>${country}</p>
                <p><strong>Phone:</strong> ${phone}</p>
              </div>
            </div>
            
            <table>
              <thead>
                <tr>
                  <th>Product Description</th>
                  <th style="text-align: center;">Size</th>
                  <th style="text-align: center;">Quantity</th>
                  <th style="text-align: right;">Unit Price</th>
                  <th style="text-align: right;">Total</th>
                </tr>
              </thead>
              <tbody>
                ${transactionItems.map(item => `
                  <tr>
                    <td>${item.name}</td>
                    <td style="text-align: center;">${item.size}</td>
                    <td style="text-align: center;">${item.quantity}</td>
                    <td style="text-align: right;">${currency}${item.price}.00</td>
                    <td style="text-align: right;">${currency}${item.price * item.quantity}.00</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
            
          <div class="total-box">
            <div class="total-row">
              <span>Subtotal:</span>
              <span>${currency}${subtotal}.00</span>
            </div>
            <div class="total-row">
              <span>Shipping Fee:</span>
              <span>${currency}40.00</span>
            </div>
            ${discountAmount > 0 ? `
              <div class="total-row" style="color: #28a745;">
                <span>Applied Discount:</span>
                <span>-${currency}${discountAmount}.00</span>
              </div>
            ` : ""}
            <div class="total-row grand-total">
              <span>Grand Total:</span>
              <span>${currency}${finalAmount}.00</span>
            </div>
          </div>
            
            <div class="footer">
              Thank you for shopping with OneCart!<br>
              If you have any questions, please contact support at support@onecart.com
            </div>
          </div>
          <script>
            window.onload = function() {
              window.print();
            }
          </script>
        </body>
        </html>
      `;

      printWindow.document.write(invoiceHtml);
      printWindow.document.close();
    };

    useEffect(()=>{
     loadOrderData()
    },[])

    useEffect(() => {
      let interval;
      if (selectedTrackOrder) {
        // Poll every 4 seconds to get real-time updates when tracking modal is open
        interval = setInterval(() => {
          loadOrderData();
        }, 4000);
      }
      return () => {
        if (interval) clearInterval(interval);
      };
    }, [selectedTrackOrder]);

  return (
    <div className='w-[99vw] min-h-[100vh] p-[20px] pb-[150px] overflow-hidden bg-[#f7f8fa] dark:bg-[#0c0d0e] text-gray-800 dark:text-gray-200 transition-colors duration-300'>
      <div className='h-[8%] w-[100%] text-center mt-[90px]'>
        <Title text1={'MY'} text2={'ORDERS'} />
      </div>
      <div className='w-[100%] h-[92%] flex flex-col gap-[20px] max-w-[1000px] mx-auto mt-6'>
        {
         orderData.map((item,index)=>(
            <div key={index} className='w-[100%] border-b border-gray-200/50 dark:border-gray-800/40 pb-4'>
                <div className='w-[100%] flex items-start gap-6 bg-white dark:bg-[#151719] py-[15px] px-[20px] rounded-2xl relative border border-gray-200/60 dark:border-gray-800/80 shadow-sm'>
                    <img src={item.image1} alt="" className='w-[100px] h-[100px] rounded-xl object-cover border border-gray-100 dark:border-gray-800'/>
                    <div className='flex items-start justify-center flex-col gap-[5px] flex-1 pr-[100px] md:pr-[200px]'>
                      <p className='md:text-[20px] text-[16px] font-bold text-gray-800 dark:text-gray-100'>{item.name}</p>
                      <div className='flex items-center gap-[8px] md:gap-[20px] flex-wrap'>
                        <p className='text-[14px] font-extrabold text-gray-900 dark:text-white'>{currency} {item.price}</p>
                        <p className='text-[13px] text-gray-500 dark:text-gray-400 font-semibold'>Quantity: {item.quantity}</p>
                        <p className='text-[13px] text-gray-500 dark:text-gray-400 font-semibold'>Size: <span className='bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded border border-gray-300 dark:border-gray-800 font-bold text-[12px] text-gray-700 dark:text-gray-300'>{item.size}</span></p>
                      </div>
                      <div className='flex items-center mt-0.5'>
                        <p className='text-[13px] text-gray-500 dark:text-gray-400 font-semibold'>Date: <span className='text-gray-700 dark:text-gray-300 pl-[5px]'>{new Date(item.date).toDateString()}</span></p>
                      </div>
                      <div className='flex items-center'>
                        <p className='text-[13px] text-gray-500 dark:text-gray-400 font-semibold'>Payment: <span className='text-gray-700 dark:text-gray-300 pl-[5px] font-bold'>{item.paymentMethod.toUpperCase()}</span></p>
                      </div>
 
                      <div className='absolute md:left-[60%] md:top-[40%] right-6 top-4'>
                        <div className='flex items-center gap-[6px]'>
                          <p className='w-2.5 h-2.5 rounded-full bg-green-500'></p> 
                          <p className='md:text-[15px] text-[12px] font-bold text-gray-700 dark:text-gray-300'>{item.status}</p>
                        </div>
                      </div>
                      <div className='absolute md:right-6 right-6 md:top-[35%] bottom-4 flex items-center gap-2 flex-wrap'> 
                        <button 
                          className='px-[14px] py-[8px] rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 text-[13px] font-bold cursor-pointer transition-colors duration-200 border border-gray-300/40 dark:border-gray-700/40 shadow-sm' 
                          onClick={() => handleDownloadInvoice(item)}
                        >
                          Invoice 📄
                        </button>
                        <button 
                          className='px-[20px] py-[8px] rounded-xl bg-[#0f62fe] hover:bg-[#004ee6] text-white text-[13px] font-bold cursor-pointer transition-colors duration-200 shadow-sm' 
                          onClick={() => setSelectedTrackOrder(item)} 
                        >
                          Track Order
                        </button>
                      </div>
                    </div>
                </div>
            </div>
         ))
        }
      </div>

      {/* Order Tracking Modal */}
      {selectedTrackOrder && (
        <div className='fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all duration-300'>
          <div className='w-full max-w-[500px] bg-white dark:bg-[#151719] border border-gray-200/50 dark:border-gray-800/85 rounded-[24px] shadow-2xl p-6 md:p-8 flex flex-col relative max-h-[90vh] overflow-y-auto'>
            {/* Close button */}
            <button 
              onClick={() => setSelectedTrackOrder(null)} 
              className='absolute top-5 right-5 p-1.5 rounded-full bg-gray-100 hover:bg-red-500 dark:bg-gray-800 dark:hover:bg-red-500 text-gray-500 hover:text-white transition-all cursor-pointer border border-gray-200/30 dark:border-gray-800/30'
              aria-label="Close tracking"
            >
              <IoCloseOutline className='w-5 h-5' />
            </button>

            {/* Header */}
            <h2 className='text-[20px] font-extrabold text-gray-900 dark:text-white mb-1 tracking-wide'>
              Track Order Status
            </h2>
            <p className='text-[11px] text-gray-400 dark:text-gray-500 font-bold mb-6 uppercase tracking-wider'>
              Order ID: <span className='text-gray-700 dark:text-gray-300'>{selectedTrackOrder.orderId}</span>
            </p>

            {/* Stepper Timeline */}
            <div className='flex flex-col mb-6'>
              {(() => {
                const statuses = ["Order Placed", "Packing", "Shipped", "Out for delivery", "Delivered"];
                const currentIdx = statuses.indexOf(selectedTrackOrder.status);
                
                const trackingStages = [
                  { title: "Order Placed", desc: "We have received and confirmed your order." },
                  { title: "Packing", desc: "Your products are packed and prepared for transit." },
                  { title: "Shipped", desc: "Your parcel is handed over to our shipment carrier." },
                  { title: "Out for delivery", desc: "Our delivery agent has picked up the package." },
                  { title: "Delivered", desc: "The item has been successfully delivered!" },
                ];

                return trackingStages.map((stage, idx) => {
                  const isCompleted = idx <= currentIdx;
                  const isActive = idx === currentIdx;
                  
                  return (
                    <div key={idx} className='flex items-start gap-4'>
                      {/* Left line and dot */}
                      <div className='flex flex-col items-center min-w-[32px]'>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300
                          ${isCompleted 
                            ? "bg-green-500 border-green-500 text-white shadow-sm shadow-green-500/20" 
                            : "bg-white dark:bg-[#151719] border-gray-300 dark:border-gray-800 text-gray-400 dark:text-gray-650"
                          } ${isActive ? "ring-4 ring-green-500/20 scale-110" : ""}`}
                        >
                          {isCompleted ? (
                            <IoCheckmarkSharp className='w-4 h-4 font-extrabold' />
                          ) : (
                            <span className='text-[12px] font-bold'>{idx + 1}</span>
                          )}
                        </div>
                        {idx < trackingStages.length - 1 && (
                          <div className={`w-[2px] h-[45px] my-1 transition-colors duration-300
                            ${idx < currentIdx ? 'bg-green-500' : 'bg-gray-200 dark:bg-gray-800'}`} 
                          />
                        )}
                      </div>

                      {/* Right text info */}
                      <div className='flex-1 pb-4'>
                        <p className={`text-[14px] font-bold transition-colors duration-200 
                          ${isCompleted ? 'text-gray-800 dark:text-gray-200' : 'text-gray-450 dark:text-gray-600'}`}
                        >
                          {stage.title}
                        </p>
                        <p className={`text-[12px] mt-0.5 leading-relaxed 
                          ${isCompleted ? 'text-gray-500 dark:text-gray-400' : 'text-gray-400 dark:text-gray-650'}`}
                        >
                          {stage.desc}
                        </p>
                        {isCompleted && (
                          <p className='text-[10px] font-bold text-green-600 dark:text-green-400 mt-1'>
                            {getStageDate(selectedTrackOrder.date, idx)}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                });
              })()}
            </div>

            {/* Shipping details */}
            {selectedTrackOrder.address && (
              <div className='border-t border-gray-200/50 dark:border-gray-800/80 pt-5 mt-2'>
                <h4 className='text-[13px] font-bold text-gray-800 dark:text-gray-200 mb-2 uppercase tracking-wide'>
                  Shipping Address
                </h4>
                <p className='text-[13px] font-bold text-gray-700 dark:text-gray-300'>
                  {selectedTrackOrder.address.firstName} {selectedTrackOrder.address.lastName}
                </p>
                <p className='text-[12px] text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed'>
                  {selectedTrackOrder.address.street}, {selectedTrackOrder.address.city}, {selectedTrackOrder.address.state} - {selectedTrackOrder.address.pinCode}
                </p>
                <p className='text-[11px] font-bold text-gray-400 dark:text-gray-500 mt-1.5'>
                  Phone: {selectedTrackOrder.address.phone}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Order
