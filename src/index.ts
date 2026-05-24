import express from 'express';
import userRoutes from './routers/userRoutes'; 
import roleRoutes from './routers/roleRoutes'; 
import permissionRoutes from './routers/permissionRoutes'; 
import path from 'path';

const app = express();

// Konfigurasi EJS View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views')); 

// Middleware parser data form & static files
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Daftarkan modular routing
app.use('/users', userRoutes);
app.use('/roles', roleRoutes);
app.use('/permissions', permissionRoutes);

// === TAMBAHKAN KODE INI DI SINI ===
// Mengarahkan halaman utama (/) langsung ke halaman manajemen user (/users)
app.get('/', (req, res) => {
  res.redirect('/users');
});
// ==================================

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});