import { useState } from 'react';
import { products } from './data/products';

import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import SortOptions from './components/SortOptions';
import ProductCard from './components/ProductCard';

import './App.css';

function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('');

  let filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  if (category !== 'All') {
    filteredProducts = filteredProducts.filter(
      (p) => p.category === category
    );
  }

  if (sort === 'priceLow') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === 'priceHigh') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sort === 'rating') {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  return (
    <>
      <Navbar />

      <div className="controls">
        <SearchBar search={search} setSearch={setSearch} />
        <CategoryFilter category={category} setCategory={setCategory} />
        <SortOptions setSort={setSort} />
      </div>

      <div className="grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}

export default App;

