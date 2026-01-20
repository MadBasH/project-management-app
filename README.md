# Proje / Görev Yönetim Sistemi

Bu proje, **React** ve **Node.js** (Express & MongoDB) kullanılarak geliştirilmiş tam kapsamlı bir görev yönetim uygulamasıdır. Kullanıcılar projeler oluşturabilir, bu projelere görevler ekleyebilir, görev durumlarını yönetebilir ve projeler arasında arama yapabilir.

Proje, **Clean Code** prensiplerine ve **RESTful API** standartlarına uygun olarak geliştirilmiştir.

## 🚀 Özellikler

Uygulama temel gereksinimlerin yanı sıra gelişmiş özellikler de barındırır:

- **Proje Yönetimi:** Yeni proje oluşturma, mevcut projeleri listeleme ve detaylarını görüntüleme.
- **Görev Yönetimi:** Projelere görev ekleme, silme ve durum güncelleme (*Beklemede, Devam Ediyor, Tamamlandı*).
- **🔎 Arama & Filtreleme:** Proje ismine göre anlık (real-time) filtreleme özelliği.
- **🔐 Auth Simülasyonu:** Basit giriş sistemi ve `LocalStorage` ile kullanıcının oturumunu hatırlama.
- **⏳ Loading & Error Yönetimi:** Veri yüklenirken veya sunucu hatası durumunda kullanıcıya anlamlı geri bildirimler verme.
- **📱 Responsive Tasarım:** Mobil ve masaüstü cihazlarla tam uyumlu arayüz.

## 🛠️ Kullanılan Teknolojiler

### Backend
- **Node.js & Express.js:** RESTful API mimarisi ve sunucu yapılandırması.
- **MongoDB & Mongoose:** NoSQL veritabanı modelleme ve veri yönetimi.
- **Cors:** Cross-Origin Resource Sharing yönetimi.

### Frontend
- **React (Functional Components & Hooks):** `useState`, `useEffect` gibi hook'lar ile modern state yönetimi.
- **React Router DOM:** Sayfa yönlendirmeleri (Routing).
- **CSS3:** Flexbox yapısı ile responsive tasarım.

## ⚙️ Kurulum ve Çalıştırma Adımları

Projeyi yerel makinenizde çalıştırmak için aşağıdaki adımları sırasıyla uygulayın.

### Ön Hazırlık
* Bilgisayarınızda **Node.js** yüklü olmalıdır.
* Yerel veya bulut tabanlı bir **MongoDB** bağlantınızın hazır olması gerekir (Varsayılan: `mongodb://127.0.0.1:27017/project-manager`).

### 1. Projeyi Bilgisayara İndirme (Clone)
Terminali açın ve projeyi indirin:

    git clone https://github.com/MadBasH/project-management-app.git
    cd project-management-app

### 2. Backend Kurulumu
Projenin kök dizinindeyken `backend` klasörüne gidin, paketleri yükleyin ve sunucuyu başlatın:

    cd backend
    npm install
    npm start

*Terminalde **"Server 5000 portunda çalışıyor"** ve **"MongoDB Bağlandı"** mesajlarını görmelisiniz.*

### 3. Frontend Kurulumu
Yeni bir terminal penceresi açın, proje ana dizinine dönün ve `frontend` klasörüne girip uygulamayı başlatın:

    cd ../frontend
    npm install
    npm start

*Uygulama tarayıcınızda otomatik olarak `http://localhost:3000` adresinde açılacaktır.*

## 📂 Proje Yapısı

Proje, sürdürülebilirlik ve okunabilirlik için **Backend** ve **Frontend** olmak üzere iki ana modüle ayrılmıştır.