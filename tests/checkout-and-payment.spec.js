import { test } from "@playwright/test"
import { LoginPage } from "../pages/LoginPage";
import { TopMenuPage } from "../pages/TopMenuPage";
import { ShoppingCartPage } from "../pages/ShoppingCartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { OrderConfirmationPage } from "../pages/OrderConfirmationPage";
import { writeDataToFile } from "../utils/fileUtils";


test('@smoke Checkout and payment', { tag: ['@basic'] }, async ({ page }) => {
    const loginPage = new LoginPage(page);
    const topMenuPage = new TopMenuPage(page);
    const shoppingCartPage = new ShoppingCartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const orderConfirmationPage = new OrderConfirmationPage(page);

    // User has at least one product in cart
    await loginPage.openTestApp('http://localhost:3000/store/login');
    await loginPage.login('test@mail.com', 'AutomationCourse');

    // Go to cart - Cart page displays selected items
    await topMenuPage.openCart();

    // Click "Proceed to Checkout" - Checkout page opens
    await shoppingCartPage.clickCheckoutButton();

    // Enter shipping details - Shipping details accepted
    // await checkoutPage.fillShippingAddress('123456789','Test address','London','TST','12345', 'GB');
    await checkoutPage.fillPhoneNumber('123456789');
    await checkoutPage.fillAddress1('Test address');
    await checkoutPage.fillCity('London');
    await checkoutPage.fillState('TST');
    await checkoutPage.fillZipCode('12345');
    await checkoutPage.selectCountry('GB');

    // Select payment method and enter payment details - Payment method selected
    await checkoutPage.fillNameOnCard('Testas Testauskas');
    await checkoutPage.fillCardNumber('1234567890123456');
    await checkoutPage.fillExpiryDate('1227')
    await checkoutPage.fillCvv('123');

    // Click on “Place Order” button - Order confirmation page with order ID displayed  
    await checkoutPage.clickPlaceOrderButton();

    await orderConfirmationPage.checkIfOrderPlacedSuccessfully('Order Placed Successfully!');
    const orderid = await orderConfirmationPage.getOrderId();
    await writeDataToFile('orders.txt', orderid);


    // Click on “Continue Shopping” button - User redirected to home page
    await orderConfirmationPage.clickContinueShoppingButton();

    // Logout from portal - User should get logged out
    await topMenuPage.logoutFromApp();
})