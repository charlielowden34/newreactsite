import React, { useState, useEffect } from 'react';
import axios from 'axios';
import OAuth from 'oauth-1.0a';
import CryptoJS from 'crypto-js';
import { cartApiUrl, consumerKey, consumerSecret } from '../components/WooApi';
import { SkeletonLoading } from '../App';

export const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch Cart Items
    const fetchCartItems = async () => {
        const oauth = OAuth({
            consumer: {
                key: consumerKey,
                secret: consumerSecret,
            },
            signature_method: 'HMAC-SHA1',
            hash_function(base_string, key) {
                return CryptoJS.enc.Base64.stringify(CryptoJS.HmacSHA1(base_string, key));
            },
        });
    
        const requestData = {
            url: `${cartApiUrl}`,
            method: 'GET',
        };
    
        const headers = oauth.toHeader(oauth.authorize(requestData));
    
        try {
            const response = await axios.get(requestData.url, {
                headers,
                withCredentials: true, // Maintain session
            });
    
            if (response.status === 200) {
                setCartItems(response.data.items);
            } else {
                console.error('Failed to fetch cart items:', response);
            }
        } catch (error) {
            console.error('Error fetching cart items:', error);
        } finally {
            setLoading(false);
        }
    };    

    // Remove Item from Cart
    const handleRemoveItem = async (key) => {
        try {
            const response = await axios.post(
                `${cartApiUrl}/remove-item`,
                { key },
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    withCredentials: true,
                }
            );

            if (response.status === 200) {
                alert('Item removed from cart!');
                fetchCartItems(); // Refresh cart after removal
            } else {
                console.error('Failed to remove item:', response);
            }
        } catch (error) {
            console.error('Error removing item from cart:', error);
        }
    };

    // Fetch cart data when the component mounts
    useEffect(() => {
        fetchCartItems();
    }, []);

    return (
        <div className='container'>
            <h1 className='font-bold text-3xl mb-4'>Your Cart</h1>
            {loading ? (
                <SkeletonLoading/>
            ) : cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div className='cart-items'>
                    {cartItems.map((item) => (
                        <div
                            key={item.key}
                            className='cart-item flex justify-between items-center border p-4 mb-2'
                        >
                            <div className='cart-item-info flex items-center'>
                                <img
                                    src={item.images[0]?.src}
                                    alt={item.name}
                                    className='w-20 h-20 object-cover mr-4'
                                />
                                <div>
                                    <h2 className='text-lg font-medium'>{item.name}</h2>
                                    <p className='text-sm text-gray-600'>
                                        Quantity: {item.quantity}
                                    </p>
                                    <p className='text-sm text-gray-600'>
                                        Total: ${item.totals.line_total}
                                    </p>
                                </div>
                            </div>
                            <button
                                className='bg-red-500 text-white px-4 py-2 rounded'
                                onClick={() => handleRemoveItem(item.key)}
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                    <div className='cart-summary mt-4'>
                        <button
                            className='bg-green-500 text-white px-6 py-3 rounded text-lg w-full'
                            onClick={() => alert('Proceed to checkout coming soon!')}
                        >
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};