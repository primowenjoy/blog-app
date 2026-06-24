import { useMemo, useState } from 'react';
import './App.css';
import NavBar from './components/Navbar';
import BlogCard from './components/BlogCard';
import CategoryFilter from './components/CategoryFilter';
import { Outlet } from 'react-router-dom';

function App() {
  return (
    <div className='app'>
      <NavBar />

      <main className='container'>
        <Outlet />
      </main>

      <footer className='footer'>
        <p>© 2024 RUNOOB Blog. Powered by React.</p>
      </footer>
    </div>
  )
}
export default App;
