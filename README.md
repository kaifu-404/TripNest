# 🌍 TripNest – Travel Listing Website

TripNest is a full-stack travel listing web application where users can explore beautiful destinations, create travel listings, and share their reviews.

## 🚀 Features

- View all travel listings.
- Create new travel listings.
- View detailed information about destinations.
- Edit and delete listings.
- Add reviews to listings.
- Delete reviews.
- Image URL support.
- Responsive and user-friendly interface.
- Server-side validation using Joi.

## 🛠️ Tech Stack

**Frontend:**
- HTML
- CSS
- JavaScript
- Bootstrap
- EJS

**Backend:**
- Node.js
- Express.js

**Database:**
- MongoDB
- Mongoose

**Other Tools:**
- Git & GitHub
- EJS-Mate
- Method-Override
- Joi

## 📂 Project Structure

```text
TripNest/
│
├── models/
│   ├── listing.js
│   └── reviews.js
│
├── views/
│   ├── layouts/
│   ├── includes/
│   ├── homepage.ejs
│   ├── index.ejs
│   ├── new.ejs
│   ├── edit.ejs
│   └── show.ejs
│
├── public/
│   ├── css/
│   └── js/
│
├── utils/
│   ├── wrapAsync.js
│   └── ExpressError.js
│
├── app.js
├── schema.js
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kaifu-404/TripNest.git
```

### 2. Open Project Folder

```bash
cd TripNest
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start MongoDB

Make sure MongoDB is installed and running on your system.

Database name:

```text
wanderlust
```

### 5. Run the Application

```bash
nodemon app.js
```

Or:

```bash
node app.js
```

### 6. Open in Browser

```text
http://localhost:9999/homepage
```

## 🖼️ Screenshots

Add your project screenshots here.

## 👨‍💻 Developer

**Kaif Ansari**

GitHub: [@kaifu-404](https://github.com/kaifu-404)

## 📌 Future Improvements

- User authentication and authorization.
- Search and filter destinations.
- Map integration.
- Image upload functionality.
- Booking functionality.

## ⭐ Support

If you like this project, consider giving it a star on GitHub!

---

**Made with ❤️ by Kaif Ansari**
