import React, { useState } from "react";
import Header from "./components/Header/Header";
import UserCard from "./components/UserCard/UserCard";
import ProductList from "./components/ProductList/ProductList";
import Button from "./components/Button/Button";
import "./App.css";

// Data Dummy
const DUMMY_USERS = [
  {
    id: 1,
    name: "Ahmad Rizki",
    email: "ahmad.rizki@example.com",
    role: "Admin",
    avatar: "/user1.png",
    isActive: true,
  },
  {
    id: 2,
    name: "Sari Dewi",
    email: "sari.dewi@example.com",
    role: "User",
    avatar: "/user1.png",
    isActive: true,
  },
  {
    id: 3,
    name: "Budi Santoso",
    email: "budi.santoso@example.com",
    role: "Moderator",
    avatar: "/user1.png",
    isActive: false,
  },
];

const DUMMY_PRODUCTS = [
  {
    id: 101,
    name: "Laptop ASUS VivoBook",
    price: 8500000,
    category: "Elektronik",
    image: "/asus.jpeg",
    stock: 5,
  },
  {
    id: 102,
    name: "Smartphone Samsung A54",
    price: 4300000,
    category: "Elektronik",
    image: "/samsung.jpeg",
    stock: 0,
  },
  {
    id: 103,
    name: "Buku Pemrograman React",
    price: 190000,
    category: "Buku",
    image: "/bukureact.jpeg",
    stock: 12,
  },
  {
    id: 104,
    name: "Mouse Wireless Logitech",
    price: 350000,
    category: "Aksesoris",
    image: "/mouse.jpeg",
    stock: 8,
  },
];

// Data untuk Header
const APP_HEADER_DATA = {
  title: "Demo Komponen React dengan Props",
  subtitle: "Penerapan Props untuk Reusabilitas Komponen",
  user: {
    name: "Admin YUDA",
    avatar: "/admin.png",
  },
};

const App = () => {
  const [users, setUsers] = useState(DUMMY_USERS);
  const [products, setProducts] = useState(DUMMY_PRODUCTS);

  const handleEditUser = (id) => {
    alert(`Mengedit user dengan ID: ${id}`);
    // Logika edit user (placeholder)
  };

  const handleDeleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
    alert(`User dengan ID: ${id} telah dihapus.`);
  };

  const handleAddToCart = (product) => {
    alert(`Menambahkan ${product.name} ke keranjang!`);
    // Logika menambah ke keranjang (placeholder)
  };

  return (
    <div className="App">
      <Header
        title={APP_HEADER_DATA.title}
        subtitle={APP_HEADER_DATA.subtitle}
        user={APP_HEADER_DATA.user}
      />

      <main className="App-main">
        {/* Section Manajemen Pengguna */}
        <section className="user-management">
          <div className="section-header">
            <h2>Manajemen Pengguna ({users.length} users)</h2>
            <Button variant="success">Tambah User</Button>
          </div>
          <div className="users-grid">
            {users.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onEdit={handleEditUser}
                onDelete={handleDeleteUser}
              />
            ))}
          </div>
        </section>

        {/* Section Katalog Produk */}
        <section className="product-catalog">
          <div className="section-header">
            <h2>Katalog Produk</h2>
            <Button variant="primary">Tambah Produk</Button>
          </div>
          <ProductList products={products} onAddToCart={handleAddToCart} />
        </section>
      </main>
    </div>
  );
};

export default App;
