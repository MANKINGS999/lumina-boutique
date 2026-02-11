import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, Save, X, ArrowLeft, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';
import ImageUpload from '../components/ImageUpload';
import Login from './Login';
import { useAuth } from '../useAuth';
import productsData from '../products.json';

const Admin = () => {
    const { isAuthenticated, isLoading, login, logout } = useAuth();
    const [products, setProducts] = useState(productsData);
    const [editingProduct, setEditingProduct] = useState(null);
    const [isAdding, setIsAdding] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category: 'Outerwear',
        style: 'Classic',
        description: '',
        image: '',
        imageFile: null
    });

    const categories = ['Outerwear', 'Dresses', 'Accessories', 'Essentials'];
    const styles = ['Classic', 'Evening', 'Luxury', 'Casual', 'Professional'];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleImageSelect = (file, preview) => {
        setFormData(prev => ({
            ...prev,
            imageFile: file,
            image: preview || prev.image
        }));
    };

    const startAdding = () => {
        setIsAdding(true);
        setEditingProduct(null);
        setFormData({
            name: '',
            price: '',
            category: 'Outerwear',
            style: 'Classic',
            description: '',
            image: '',
            imageFile: null
        });
    };

    const startEditing = (product) => {
        setEditingProduct(product.id);
        setIsAdding(false);
        setFormData({
            name: product.name,
            price: product.price.toString(),
            category: product.category,
            style: product.style,
            description: product.description,
            image: product.image,
            imageFile: null
        });
    };

    const cancelEdit = () => {
        setEditingProduct(null);
        setIsAdding(false);
        setFormData({
            name: '',
            price: '',
            category: 'Outerwear',
            style: 'Classic',
            description: '',
            image: '',
            imageFile: null
        });
    };

    const saveProduct = () => {
        if (!formData.name || !formData.price || !formData.image) {
            alert('Please fill in all required fields and upload an image');
            return;
        }

        if (isAdding) {
            // Add new product
            const newProduct = {
                id: Math.max(...products.map(p => p.id)) + 1,
                name: formData.name,
                price: parseFloat(formData.price),
                category: formData.category,
                style: formData.style,
                description: formData.description,
                image: formData.image
            };
            setProducts([...products, newProduct]);

            // Save to localStorage
            localStorage.setItem('products', JSON.stringify([...products, newProduct]));
        } else if (editingProduct) {
            // Update existing product
            const updatedProducts = products.map(p =>
                p.id === editingProduct
                    ? {
                        ...p,
                        name: formData.name,
                        price: parseFloat(formData.price),
                        category: formData.category,
                        style: formData.style,
                        description: formData.description,
                        image: formData.image
                    }
                    : p
            );
            setProducts(updatedProducts);

            // Save to localStorage
            localStorage.setItem('products', JSON.stringify(updatedProducts));
        }

        cancelEdit();
    };

    const deleteProduct = (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            const updatedProducts = products.filter(p => p.id !== id);
            setProducts(updatedProducts);

            // Save to localStorage
            localStorage.setItem('products', JSON.stringify(updatedProducts));
        }
    };

    // Load products from localStorage on mount
    useEffect(() => {
        const savedProducts = localStorage.getItem('products');
        if (savedProducts) {
            setProducts(JSON.parse(savedProducts));
        }
    }, []);

    // Show loading state
    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-cream to-white flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-espresso mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    // Show login screen if not authenticated
    if (!isAuthenticated) {
        return <Login onLogin={login} />;
    }

    // Show admin dashboard if authenticated
    return (
        <div className="min-h-screen bg-gradient-to-b from-cream to-white py-24">
            <div className="container mx-auto px-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-12">
                    <div>
                        <Link to="/" className="inline-flex items-center gap-2 text-espresso/60 hover:text-espresso mb-4 transition-colors">
                            <ArrowLeft size={20} />
                            Back to Home
                        </Link>
                        <h1 className="font-playfair text-5xl md:text-6xl text-espresso">Product Admin</h1>
                        <p className="text-gray-600 mt-2">Manage your product catalog</p>
                    </div>

                    <div className="flex items-center gap-4">
                        {!isAdding && !editingProduct && (
                            <button
                                onClick={startAdding}
                                className="flex items-center gap-2 bg-espresso text-white px-6 py-3 hover:bg-gold transition-colors uppercase tracking-wider text-sm"
                            >
                                <Plus size={20} />
                                Add Product
                            </button>
                        )}
                        <button
                            onClick={logout}
                            className="flex items-center gap-2 px-4 py-3 border border-espresso/30 text-espresso hover:bg-espresso/10 transition-colors uppercase tracking-wider text-sm"
                        >
                            <LogOut size={18} />
                            Logout
                        </button>
                    </div>
                </div>

                {/* Add/Edit Form */}
                <AnimatePresence>
                    {(isAdding || editingProduct) && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="bg-white border border-espresso/10 p-8 mb-12 shadow-lg"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="font-playfair text-3xl text-espresso">
                                    {isAdding ? 'Add New Product' : 'Edit Product'}
                                </h2>
                                <button
                                    onClick={cancelEdit}
                                    className="text-gray-400 hover:text-espresso transition-colors"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="grid md:grid-cols-2 gap-8">
                                {/* Left Column - Image Upload */}
                                <div>
                                    <label className="block text-sm uppercase tracking-wider text-espresso mb-3">
                                        Product Image *
                                    </label>
                                    <ImageUpload
                                        onImageSelect={handleImageSelect}
                                        currentImage={formData.image}
                                    />
                                </div>

                                {/* Right Column - Form Fields */}
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm uppercase tracking-wider text-espresso mb-2">
                                            Product Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border border-espresso/20 focus:border-gold focus:outline-none"
                                            placeholder="e.g., Classic Trench Coat"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm uppercase tracking-wider text-espresso mb-2">
                                            Price (USD) *
                                        </label>
                                        <input
                                            type="number"
                                            name="price"
                                            value={formData.price}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border border-espresso/20 focus:border-gold focus:outline-none"
                                            placeholder="895"
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm uppercase tracking-wider text-espresso mb-2">
                                                Category *
                                            </label>
                                            <select
                                                name="category"
                                                value={formData.category}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 border border-espresso/20 focus:border-gold focus:outline-none"
                                            >
                                                {categories.map(cat => (
                                                    <option key={cat} value={cat}>{cat}</option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-sm uppercase tracking-wider text-espresso mb-2">
                                                Style *
                                            </label>
                                            <select
                                                name="style"
                                                value={formData.style}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 border border-espresso/20 focus:border-gold focus:outline-none"
                                            >
                                                {styles.map(style => (
                                                    <option key={style} value={style}>{style}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm uppercase tracking-wider text-espresso mb-2">
                                            Description
                                        </label>
                                        <textarea
                                            name="description"
                                            value={formData.description}
                                            onChange={handleInputChange}
                                            rows="4"
                                            className="w-full px-4 py-3 border border-espresso/20 focus:border-gold focus:outline-none resize-none"
                                            placeholder="Describe the product..."
                                        />
                                    </div>

                                    <div className="flex gap-4 pt-4">
                                        <button
                                            onClick={saveProduct}
                                            className="flex-1 flex items-center justify-center gap-2 bg-espresso text-white px-6 py-3 hover:bg-gold transition-colors uppercase tracking-wider text-sm"
                                        >
                                            <Save size={20} />
                                            Save Product
                                        </button>
                                        <button
                                            onClick={cancelEdit}
                                            className="px-6 py-3 border border-espresso/30 text-espresso hover:bg-espresso/10 transition-colors uppercase tracking-wider text-sm"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Product List */}
                <div>
                    <h2 className="font-playfair text-3xl text-espresso mb-6">
                        All Products ({products.length})
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <motion.div
                                key={product.id}
                                layout
                                className="bg-white border border-espresso/10 overflow-hidden shadow-md hover:shadow-xl transition-shadow"
                            >
                                <div className="aspect-[3/4] overflow-hidden">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="p-4">
                                    <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">
                                        {product.category}
                                    </p>
                                    <h3 className="font-playfair text-lg text-espresso mb-2">
                                        {product.name}
                                    </h3>
                                    <p className="text-gold font-semibold mb-4">
                                        ${product.price}
                                    </p>

                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => startEditing(product)}
                                            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border border-espresso/30 text-espresso hover:bg-espresso/10 transition-colors text-sm"
                                        >
                                            <Edit2 size={16} />
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => deleteProduct(product.id)}
                                            className="flex items-center justify-center px-3 py-2 border border-red-300 text-red-600 hover:bg-red-50 transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Instructions */}
                <div className="mt-12 bg-espresso/5 border border-espresso/10 p-6">
                    <h3 className="font-playfair text-2xl text-espresso mb-4">How to Use</h3>
                    <ul className="space-y-2 text-gray-700">
                        <li className="flex items-start gap-2">
                            <span className="text-gold mt-1">•</span>
                            <span><strong>Add Product:</strong> Click "Add Product" button, fill in details, upload image, and save</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-gold mt-1">•</span>
                            <span><strong>Edit Product:</strong> Click "Edit" on any product card to modify its details</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-gold mt-1">•</span>
                            <span><strong>Delete Product:</strong> Click the trash icon to remove a product (requires confirmation)</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-gold mt-1">•</span>
                            <span><strong>Images:</strong> Upload your own product images (PNG, JPG, WEBP up to 5MB)</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-gold mt-1">•</span>
                            <span><strong>Storage:</strong> Products are saved in browser localStorage and will persist across sessions</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Admin;
