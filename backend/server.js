const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Veritabanı Bağlantısı (MongoDB)
// Not: Çalıştırmak için yerel MongoDB'nizin açık olduğundan emin olun veya connection string'i güncelleyin.
mongoose.connect('mongodb://127.0.0.1:27017/project-manager', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB Bağlandı'))
.catch(err => console.error('MongoDB Hatası:', err));

// Route'lar
app.use('/api', apiRoutes);

app.listen(PORT, () => {
  console.log(`Server ${PORT} portunda çalışıyor`);
});