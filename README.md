# Paradise Nursery Shopping Application

## Project Description

Paradise Nursery is a dynamic e-commerce web application for an online plant shop. This project showcases a fully functional shopping cart application that allows users to browse houseplants, view detailed product information, and manage their shopping experience.

## Features

- **Product Browsing**: Browse plants organized by categories with thumbnails, names, and prices
- **Shopping Cart**: Add/remove items, adjust quantities, and view real-time total costs
- **Navigation**: Intuitive navbar with links to Home, Plants, and Cart pages
- **Dynamic Cart Counter**: Real-time cart icon showing total number of items
- **Responsive Design**: Beautiful landing page with company branding and "Get Started" button
- **User-Friendly Interface**: Seamless navigation between product listing and cart pages

## Technologies Used

- React
- Redux (for state management)
- CSS3 (for styling and responsive design)
- JavaScript (ES6+)

## Project Structure

```
src/
├── components/
│   ├── AboutUs.jsx
│   ├── ProductList.jsx
│   ├── CartItem.jsx
│   └── Navbar.jsx
├── redux/
│   └── CartSlice.jsx
├── App.jsx
├── App.css
└── index.js
```

## How to Use

1. **Home Page**: Start at the landing page and click "Get Started" to browse plants
2. **Browse Products**: View plants categorized by type, each with price and "Add to Cart" button
3. **Add to Cart**: Click "Add to Cart" to add items (button disables after adding)
4. **View Cart**: Click the cart icon to view your shopping cart
5. **Manage Cart**: Increase/decrease quantities or remove items as needed
6. **Checkout**: Proceed to checkout (Coming Soon)

## Getting Started

### Installation

```bash
npm install
```

### Running the Application

```bash
npm start
```

The application will open at `http://localhost:3000`

## Assignment Grading Criteria

- ✅ README.md with project name and details
- ✅ AboutUs.jsx with company information
- ✅ App.css with landing page background image
- ✅ App.jsx with landing page and "Get Started" button
- ✅ CartSlice.jsx with Redux shopping cart implementation
- ✅ ProductList.jsx with product display and cart functionality
- ✅ CartItem.jsx with shopping cart management features

## Author

dev-pixel9

## License

MIT
