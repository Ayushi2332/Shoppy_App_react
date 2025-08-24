E-Commerce Store - React Redux Shopping Cart
A modern, responsive e-commerce application built with React, Redux Toolkit, and Tailwind CSS. This project features a complete shopping experience with product listings, cart management, and a checkout process.

🚀 Features
Product Catalog: Browse products with categories, ratings, and discounts

Shopping Cart: Add/remove items with persistent cart state

Product Search & Filter: Find products quickly with search functionality

Responsive Design: Optimized for desktop, tablet, and mobile devices

Modern UI: Clean design with Tailwind CSS and emerald color theme

State Management: Efficient state handling with Redux Toolkit

🛠️ Tech Stack
Frontend Framework: React ^19.1.0

State Management: Redux Toolkit ^2.8.2, React-Redux ^9.2.0

Routing: React Router DOM ^7.6.3

Styling: Tailwind CSS ^4.1.11, @tailwindcss/vite ^4.1.11

Icons: React Icons ^5.5.0, Lucide React ^0.525.0

HTTP Client: Axios ^1.10.0

📦 Installation
Clone the repository:

bash
git clone 
cd ecommerce-store
Install dependencies:

bash
npm install
Start the development server:

bash
npm run dev
🏗️ Project Structure
text
src/
├── components/          # Reusable UI components
│   ├── cartItem/       # Cart item component
│   ├── productItem/    # Product display component
│   └── ...             # Other components
├── pages/              # Page components
│   ├── Cart/           # Shopping cart page
│   ├── Product/        # Product listing page
│   ├── Payment/        # Checkout page
│   └── ...             # Other pages
├── store/              # Redux store configuration
│   ├── cartSlice.js    # Cart state management
│   └── index.js        # Store setup
├── App.js              # Main application component
└── main.jsx            # Application entry point
🎨 Design System
This project uses a consistent emerald color theme:

Primary Color: Emerald (500-700 gradient)

Secondary Colors: Gray scale for text and backgrounds

Accent Colors: Red for discounts, yellow for ratings

Components: Rounded corners (rounded-xl), shadows, and smooth transitions

📱 Key Components
ProductItem
Displays individual products with:

Product image with hover effect

Discount badges

Star ratings

Add to cart functionality

Stock status indicators

Cart
Shopping cart features:

Item list with quantity controls

Price calculation (subtotal, tax, shipping)

Clear cart functionality

Proceed to checkout option

Payment
Checkout process with:

Credit card/PayPal payment options

Form validation

Order summary

Billing address form

🗃️ State Management
The application uses Redux Toolkit for state management with the following slices:

cartSlice: Manages shopping cart items, quantities, and totals

productsSlice: Handles product data fetching and filtering

🌐 API Integration
The app uses Axios to fetch product data from DummyJSON API or a similar mock API.

Example API call:

javascript
axios.get('https://dummyjson.com/products')
  .then(response => {
    // Process product data
  });


🎯 Functionality
Add products to cart

Remove products from cart

Adjust product quantities

Calculate totals including tax and shipping

Apply discount codes

Filter and search products

Responsive navigation

🔧 Customization
Colors
Modify the Tailwind config to change the color scheme:


Components
All components are built with Tailwind CSS classes, making them easy to customize by modifying the class names.

📄 Scripts
npm run dev - Start development server

npm run build - Build for production

npm run preview - Preview production build

npm run lint - Run ESLint

🙏 Acknowledgments
Tailwind CSS for the utility-first CSS framework

Redux Toolkit for simplified state management

React Icons for beautiful icons

DummyJSON for mock product data

