import React, { useState } from 'react';
import './Menu.css';
import imgAppetizer from '../img/menu/appetizer/1.jpeg';
import imgAppetizer2 from '../img/menu/appetizer/3.jpeg';
import imgMainCourse2 from '../img/menu/main-course/5.jpeg';
import imgMainCourse from '../img/menu/main-course/4.jpeg';
import imgDessert from '../img/menu/dessert/6.jpeg';

const menuItems = [
    { id: 1, name: 'Truffle Fries', category: 'Appetizers', price: '12$', image: imgAppetizer, description: 'Crispy, seasoned with sea salt and truffle oil.' },
    { id: 2, name: 'Signature Steak', category: 'Main Courses', price: '45$', image: imgMainCourse, description: 'Aged ribeye, perfectly grilled, with rosemary.' },
    { id: 3, name: 'Molten Cake', category: 'Desserts', price: '15$', image: imgDessert, description: 'Warm chocolate cake with a molten center.' },
    { id: 4, name: 'Seafood Ceviche', category: 'Appetizers', price: '18$', image: imgAppetizer2, description: 'Fresh marinated scallops and shrimp.' },
    { id: 5, name: 'Vegetrian pasta', category: 'Main Courses', price: '48$', image: imgMainCourse2, description: 'fresh vegetables and herbs tossed with al dente pasts in a light sauce.' },
];

const categories = ['All', 'Appetizers', 'Main Courses', 'Desserts'];

function Menu() {
    const [activeTab, setActiveTab] = useState('All');

    const filteredItems = activeTab === 'All' 
        ? menuItems 
        : menuItems.filter(item => item.category === activeTab);

    return (
        <section id="menu" className="menu-section">
            <h2 className="section-title">Our Culinary Menu</h2>
            
            <div className="menu-tabs">
                {categories.map(tab => (
                    <button
                        key={tab}
                        className={`menu-tab ${activeTab === tab ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="menu-items-grid">
                {filteredItems.map(item => (
                    <div key={item.id} className="menu-item-card">
                        <div className="item-image-container">
                            <img src={item.image} alt={item.name} className="menu-item-image"/>
                        </div>
                        <div className="item-info">
                            <h3>{item.name}</h3>
                            <p className="item-description">{item.description}</p>
                            <p className="item-price">{item.price}</p>
                            <button className="order-btn">Order Now</button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Menu;
