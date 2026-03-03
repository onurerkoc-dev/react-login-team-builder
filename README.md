# React Login & Team Builder Project

Bu proje, **Workintech Gün Projesi** kapsamında geliştirilmiş bir React uygulamasıdır.  
Uygulama iki ana bölümden oluşur:

- Login doğrulama sistemi
- Takım üyesi ekleme ve listeleme sistemi

---

## 🚀 Proje Özellikleri

### 🔐 Login Sistemi
- Kullanıcı giriş bilgileri state ile yönetilir
- Form submit edildiğinde sayfa yenilenmesi engellenir
- Axios ile mock API üzerinden kullanıcı listesi çekilir
- Girilen email ve password bilgileri API’den gelen verilerle karşılaştırılır
- Bilgiler doğruysa `/main` sayfasına yönlendirilir
- Yanlışsa `/error` sayfasına yönlendirilir

Test kullanıcı bilgileri:
- **Email:** erdem.guntay@wit.com.tr  
- **Password:** 9fxIH0GXesEwH_I  

---

### 👥 Team Builder
- Tüm kullanıcılar App seviyesinde state ile tutulur
- Yeni kullanıcı eklemek için form kullanılır
- Form submit edildiğinde axios ile `https://reqres.in/api/users` adresine POST isteği atılır
- API’den gelen response başarılı ise:
  - Kullanıcı state’e eklenir
  - Form sıfırlanır
- Kullanıcı listesi SideBar içerisinde anlık olarak güncellenir

---

## 🧩 Kullanılan Teknolojiler

- React
- React Hooks (useState)
- React Router DOM
- Axios
- Reactstrap
- Bootstrap

---

## ⚙️ Kurulum ve Çalıştırma
npm install
npm run dev