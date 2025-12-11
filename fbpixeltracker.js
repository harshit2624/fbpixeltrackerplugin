document.addEventListener('DOMContentLoaded', () => {
  // --- Configuration ---
  const APP_URL = 'http://localhost:5000/api/events'; 

  // --- Helper Function ---
  async function trackEvent(eventData) {
    try {
      await fetch(APP_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(eventData),
      });
    } catch (error) {
      console.error('Error tracking event:', error);
    }
  }

  // --- Event Listeners ---

  /**
   * 'ViewContent' event
   */
  if (window.location.pathname.includes('/products/')) {
    setTimeout(() => {
        const productHandle = window.location.pathname.split('/products/')[1];
        if(productHandle) {
            fetch(`/products/${productHandle}.js`)
            .then(response => response.json())
            .then(product => {
                trackEvent({
                    eventName: 'ViewContent',
                    storeUrl: window.location.hostname,
                    product: {
                      name: product.title,
                      title: product.title,
                      image: product.featured_image,
                    }
                });
            });
        }
    }, 500);
  }

  /**
   * 'AddToCart' event
   */
  const addToCartButtons = document.querySelectorAll('form[action*="/cart/add"] button[type="submit"], .add-to-cart-button');

  addToCartButtons.forEach(button => {
    button.addEventListener('click', async () => {
      const form = button.closest('form[action*="/cart/add"]');
      if (!form) return;

      const variantIdInput = form.querySelector('[name="id"]');
      if (!variantIdInput) return;
      
      const productHandle = window.location.pathname.split('/products/')[1];
        if(productHandle) {
            fetch(`/products/${productHandle}.js`)
            .then(response => response.json())
            .then(product => {
                trackEvent({
                    eventName: 'AddToCart',
                    storeUrl: window.location.hostname,
                    product: {
                      name: product.title,
                      title: product.title,
                      image: product.featured_image,
                    }
                });
            });
        }
    });
  });

  /**
   * 'InitiateCheckout' event
   */
  const checkoutButtons = document.querySelectorAll('[name="checkout"], .checkout-button, [href*="/checkout"]');
  checkoutButtons.forEach(button => {
    button.addEventListener('click', () => {
      trackEvent({
        eventName: 'InitiateCheckout',
        storeUrl: window.location.hostname,
      });
    });
  });


  /**
   * 'Purchase' event
   */
  if (window.location.pathname.includes('/checkouts/') || window.location.pathname.includes('/orders/')) {
    if (typeof Shopify !== 'undefined' && Shopify.checkout) {
      trackEvent({
        eventName: 'Purchase',
        storeUrl: window.location.hostname,
      });
    }
  }
});