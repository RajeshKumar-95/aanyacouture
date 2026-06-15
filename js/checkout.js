function processCheckout(event) {
  event.preventDefault();
  
  if (getCartItems().length === 0) {
    alert("Your cart is empty!");
    return;
  }

  // Simulate Razorpay Overlay 
  const overlay = document.createElement('div');
  overlay.id = 'razorpay-mock-overlay';
  overlay.style.position = 'fixed';
  overlay.style.top = '0';
  overlay.style.left = '0';
  overlay.style.width = '100vw';
  overlay.style.height = '100vh';
  overlay.style.backgroundColor = 'rgba(0,0,0,0.8)';
  overlay.style.zIndex = '9999';
  overlay.style.display = 'flex';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';

  const modal = document.createElement('div');
  modal.style.backgroundColor = 'white';
  modal.style.padding = '30px';
  modal.style.borderRadius = '8px';
  modal.style.width = '400px';
  modal.style.textAlign = 'center';
  modal.style.boxShadow = '0 10px 25px rgba(0,0,0,0.5)';
  
  const total = getCartTotal();

  modal.innerHTML = `
    <h2 style="color: #0b1a51; margin-bottom: 20px;">Secure Checkout (Mock)</h2>
    <p style="margin-bottom: 10px;">Merchant: Aanya Couture</p>
    <h3 style="margin-bottom: 20px;">Amount: ₹${total.toLocaleString('en-IN')}</h3>
    
    <div style="text-align: left; margin-bottom: 20px;">
      <label>Card Details</label>
      <input type="text" placeholder="Card Number" style="width:100%; padding: 10px; margin-top:5px; border: 1px solid #ccc; border-radius: 4px;">
      <div style="display: flex; gap: 10px; margin-top: 10px;">
        <input type="text" placeholder="MM/YY" style="width:50%; padding: 10px; border: 1px solid #ccc; border-radius: 4px;">
        <input type="text" placeholder="CVV" style="width:50%; padding: 10px; border: 1px solid #ccc; border-radius: 4px;">
      </div>
    </div>
    
    <button id="pay-btn" style="background-color: #528FF0; color: white; width: 100%; padding: 12px; border: none; border-radius: 4px; font-weight: bold; cursor: pointer;">Pay ₹${total.toLocaleString('en-IN')}</button>
    <button id="cancel-btn" style="background-color: transparent; color: #888; width: 100%; padding: 12px; border: none; font-weight: bold; cursor: pointer; margin-top: 10px;">Cancel</button>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  document.getElementById('pay-btn').addEventListener('click', () => {
    document.getElementById('pay-btn').innerText = "Processing...";
    document.getElementById('pay-btn').disabled = true;
    setTimeout(() => {
      document.body.removeChild(overlay);
      alert("Payment Successful! Your order has been placed.");
      clearCart();
      window.location.href = "index.html";
    }, 1500);
  });

  document.getElementById('cancel-btn').addEventListener('click', () => {
    document.body.removeChild(overlay);
  });
}
