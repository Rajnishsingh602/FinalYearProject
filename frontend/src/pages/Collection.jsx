import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';

const Collection = () => {
    // ---- MODIFIED: Get new states and function from context ----
    const { products, search, showSearch, statesList, getProductsData } = useContext(ShopContext);

    const [showFilter, setShowFilter] = useState(false);
    
    // ---- MODIFIED: Simplified category state and added state for state filter ----
    const [category, setCategory] = useState("All");
    const [selectedState, setSelectedState] = useState(""); // Empty string means no state is selected

    // ---- REMOVED: Old frontend filtering logic is no longer needed ----
    // const [filterProducts,setFilterProducts] = useState([]);
    // const applyFilter = () => { ... }
    // const sortProduct = () => { ... }

    // ---- NEW: useEffect to fetch products when filters change ----
    useEffect(() => {
        const filters = {};
        if (category !== "All") {
            filters.category = category;
        }
        if (selectedState) {
            filters.state = selectedState;
        }
        // Tell the context to fetch products with the selected filters
        getProductsData(filters);

    }, [category, selectedState]);

    // Handle category change. When "Ethnic Wear" is chosen, state filter is active.
    const handleCategoryChange = (e) => {
        const newCategory = e.target.value;
        setCategory(newCategory);
        // If the new category is not Ethnic Wear, reset the state filter
        if (newCategory !== "Ethnic Wear") {
            setSelectedState("");
        }
    };

    return (
        <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
            {/* Filter Options */}
            <div className='min-w-60'>
                <p onClick={() => setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>
                    FILTERS
                    <img className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt="" />
                </p>
                {/* Category Filter - MODIFIED to radio buttons for single selection */}
                <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
                    <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
                    <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
                        <p className='flex gap-2'><input name='category' type="radio" value={'All'} onChange={handleCategoryChange} checked={category === 'All'} /> All</p>
                        <p className='flex gap-2'><input name='category' type="radio" value={'Men'} onChange={handleCategoryChange} checked={category === 'Men'} /> Men</p>
                        <p className='flex gap-2'><input name='category' type="radio" value={'Women'} onChange={handleCategoryChange} checked={category === 'Women'} /> Women</p>
                        <p className='flex gap-2'><input name='category' type="radio" value={'Kids'} onChange={handleCategoryChange} checked={category === 'Kids'} /> Kids</p>
                        <p className='flex gap-2'><input name='category' type="radio" value={'Ethnic Wear'} onChange={handleCategoryChange} checked={category === 'Ethnic Wear'} /> Ethnic Wear</p>
                    </div>
                </div>

                {/* ---- NEW: State Filter Dropdown ---- */}
                {/* This dropdown only appears when "Ethnic Wear" is selected */}
                {category === 'Ethnic Wear' && (
                    <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? '' : 'hidden'} sm:block`}>
                        <p className='mb-3 text-sm font-medium'>STATE</p>
                        <select onChange={(e) => setSelectedState(e.target.value)} value={selectedState} className='w-full text-sm font-light text-gray-700'>
                            <option value="">All States</option>
                            {statesList.map(state => (
                                <option key={state._id} value={state.name}>{state.name}</option>
                            ))}
                        </select>
                    </div>
                )}
            </div>

            {/* Right Side */}
            <div className='flex-1'>
                <div className='flex justify-between text-base sm:text-2xl mb-4'>
                    <Title text1={'ALL'} text2={'COLLECTIONS'} />
                </div>

                {/* Map Products */}
                {/* MODIFIED: Mapping directly from `products` in context */}
                <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
                    {products.map((item, index) => (
                        <ProductItem key={index} name={item.name} id={item._id} price={item.price} image={item.image} />
                    ))}
                </div>
                {products.length === 0 && <p className="text-center col-span-full">No products found for this selection.</p>}
            </div>
        </div>
    );
};

export default Collection;