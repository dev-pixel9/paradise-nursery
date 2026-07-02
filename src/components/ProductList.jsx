import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/CartSlice';
import '../styles/ProductList.css';

const ProductList = () => {
  const dispatch = useDispatch();
  const [addedItems, setAddedItems] = useState({});

  const products = {
    'Low Light': [
      {
        id: 1,
        name: 'Pothos',
        price: 15.99,
        image: 'https://images.unsplash.com/photo-1585428774223-79f2a9e56fe2?w=300&h=300&fit=crop',
        description: 'Perfect for beginners, grows in low light',
      },
      {
        id: 2,
        name: 'Snake Plant',
        price: 22.99,
        image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64e90?w=300&h=300&fit=crop',
        description: 'Extremely hardy and air-purifying',
      },
      {
        id: 3,
        name: 'ZZ Plant',
        price: 24.99,
        image: 'https://images.unsplash.com/photo-1611080626919-bc8985bc931c?w=300&h=300&fit=crop',
        description: 'Glossy leaves, very low maintenance',
      },
      {
        id: 4,
        name: 'Peace Lily',
        price: 18.99,
        image: 'https://images.unsplash.com/photo-1605471437281-3c71982f2b8f?w=300&h=300&fit=crop',
        description: 'Elegant white flowers, air-purifying',
      },
      {
        id: 5,
        name: 'Dracaena',
        price: 19.99,
        image: 'https://images.unsplash.com/photo-1608605467603-e84b9d95c8f3?w=300&h=300&fit=crop',
        description: 'Colorful varieties, adapts well indoors',
      },
      {
        id: 6,
        name: 'Cast Iron Plant',
        price: 21.99,
        image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad576?w=300&h=300&fit=crop',
        description: 'Nearly indestructible, very forgiving',
      },
    ],
    'Succulents': [
      {
        id: 7,
        name: 'Aloe Vera',
        price: 12.99,
        image: 'https://images.unsplash.com/photo-1570572933382-e122a6cafef0?w=300&h=300&fit=crop',
        description: 'Medicinal properties, drought-tolerant',
      },
      {
        id: 8,
        name: 'Jade Plant',
        price: 16.99,
        image: 'https://images.unsplash.com/photo-1532532541832-a5d7adee5e63?w=300&h=300&fit=crop',
        description: 'Thick fleshy leaves, symbol of prosperity',
      },
      {
        id: 9,
        name: 'Echeveria',
        price: 14.99,
        image: 'https://images.unsplash.com/photo-1606470873696-ab4e453c0a7d?w=300&h=300&fit=crop',
        description: 'Rosette shape, vibrant colors',
      },
      {
        id: 10,
        name: 'Sedum',
        price: 11.99,
        image: 'https://images.unsplash.com/photo-1598548637817-6c89d9b80979?w=300&h=300&fit=crop',
        description: 'Hardy, perfect for collection starters',
      },
      {
        id: 11,
        name: 'Sempervivum',
        price: 13.99,
        image: 'https://images.unsplash.com/photo-1614615692292-7ac56d7f7f1e?w=300&h=300&fit=crop',
        description: 'Striking rosettes, outdoor friendly',
      },
      {
        id: 12,
        name: 'String of Pearls',
        price: 17.99,
        image: 'https://images.unsplash.com/photo-1597848212624-e27c9c37aab2?w=300&h=300&fit=crop',
        description: 'Unique appearance, trailing growth habit',
      },
    ],
    'Flowering': [
      {
        id: 13,
        name: 'Orchid',
        price: 28.99,
        image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64e90?w=300&h=300&fit=crop',
        description: 'Exotic blooms, long lasting flowers',
      },
      {
        id: 14,
        name: 'Anthurium',
        price: 25.99,
        image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64e90?w=300&h=300&fit=crop',
        description: 'Heart-shaped flowers, tropical look',
      },
      {
        id: 15,
        name: 'Bromeliad',
        price: 23.99,
        image: 'https://images.unsplash.com/photo-1585945900259-b3e83a77db4f?w=300&h=300&fit=crop',
        description: 'Vibrant tropical flowers, unique structure',
      },
      {
        id: 16,
        name: 'African Violet',
        price: 14.99,
        image: 'https://images.unsplash.com/photo-1612204733413-05105a4b320c?w=300&h=300&fit=crop',
        description: 'Delicate flowers, variety of colors',
      },
      {
        id: 17,
        name: 'Begonia',
        price: 16.99,
        image: 'https://images.unsplash.com/photo-1609122152065-8ba02c56e9b9?w=300&h=300&fit=crop',
        description: 'Colorful blooms and foliage',
      },
      {
        id: 18,
        name: 'Geranium',
        price: 19.99,
        image: 'https://images.unsplash.com/photo-1633248715618-cb41d56f5b0f?w=300&h=300&fit=crop',
        description: 'Classic beauty, abundant blooms',
      },
    ],
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: Object.keys(products).find(cat => products[cat].includes(product)),
    }));
    
    // Mark item as added
    setAddedItems({ ...addedItems, [product.id]: true });
    
    // Reset after 2 seconds for demo purposes (optional)
    setTimeout(() => {
      setAddedItems({ ...addedItems, [product.id]: false });
    }, 2000);
  };

  return (
    <div className="product-list-container">
      <h1 className="page-title">🌱 Browse Our Collection</h1>
      
      {Object.entries(products).map((category) => (
        <section key={category[0]} className="category-section">
          <h2 className="category-title">{category[0]} Plants</h2>
          <div className="products-grid">
            {category[1].map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image-container">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="product-image"
                  />
                </div>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-footer">
                    <span className="product-price">${product.price.toFixed(2)}</span>
                    <button
                      className={`add-to-cart-btn ${addedItems[product.id] ? 'added' : ''}`}
                      onClick={() => handleAddToCart(product)}
                      disabled={addedItems[product.id]}
                    >
                      {addedItems[product.id] ? '✓ Added' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default ProductList;