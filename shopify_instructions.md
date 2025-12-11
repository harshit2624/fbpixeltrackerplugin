# Shopify Theme Script Installation

Follow these instructions to add the tracking script to your Shopify theme.

## 1. Critical: Update the Server URL

Before you paste the code into Shopify, you **MUST** update the server URL. The current URL is for a local development environment and will not work on a live website.

- **Find this line** in the script below:
  `const APP_URL = 'http://localhost:5000/api/events';`

- **Replace** `'http://localhost:5000/api/events'` with the public URL of your deployed backend server.

## 2. Add the Script to Your Theme

1.  **Go to your Shopify Admin** dashboard.
2.  Navigate to **Online Store > Themes**.
3.  Find your current theme, click the **"Actions"** button (with the three dots), and select **"Edit code"**.
4.  In the file explorer on the left, open the **Layout** folder and click on the `theme.liquid` file.
5.  Scroll to the very bottom of the `theme.liquid` file.
6.  **Copy the entire code block below** and paste it right before the closing `</body>` tag.

```html
<script>
  // PASTE THE MODIFIED SCRIPT HERE
  document.addEventListener('DOMContentLoaded', () => {
    // --- Configuration ---
    // IMPORTANT: Replace 'http://localhost:5000/api/events' with your actual server URL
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
</script>
```

7.  Click **"Save"**.

The script is now installed. You can monitor your server's logs to see if it's receiving events from your Shopify store.

**Note:** The effectiveness of the `AddToCart` and `InitiateCheckout` event tracking depends on your theme's HTML structure. If you find these events aren't firing, the selectors in the script may need to be adjusted to match your theme's specific buttons and forms.
