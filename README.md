# ✈️ Airbnb Clone (Major Project)

![License](https://img.shields.io/badge/License-ISC-blue.svg)
![Node.js](https://img.shields.io/badge/Node.js-v14+-green.svg)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas%20%7C%20Local-green.svg)
![Bootstrap](https://img.shields.io/badge/Style-Bootstrap%205-purple.svg)

A fully functional, full-stack web application inspired by Airbnb. This project allows users to view, create, edit, and delete property listings, interact with dynamic maps, and leave reviews. It features secure user authentication, image uploading, and a responsive design.

---

## 📸 Project Demo

Take a tour of the application:

<p align="center">
  <img src="https://github.com/user-attachments/assets/4fbe03dc-58b5-4579-8868-19fe1acdfb42" alt="Home Page View" width="100%">
</p>
<p align="center">
  <img src="https://github.com/user-attachments/assets/dad8fe3f-6027-4863-ae4a-167edbc1b28f" alt="Listing Details" width="100%">
</p>
<p align="center">
  <img src="https://github.com/user-attachments/assets/0ed0956a-7d6c-4492-8eaf-fb60e8250216" alt="Map View" width="100%">
</p>
<p align="center">
  <img src="https://github.com/user-attachments/assets/23f99d1e-a3bf-4186-9f87-0d6b2577c6b3" alt="Review Section" width="100%">
</p>
<p align="center">
  <img src="https://github.com/user-attachments/assets/7131eecd-24c3-4c4b-8a48-8914e73213ab" alt="Add New Listing" width="100%">
</p>
<p align="center">
  <img src="https://github.com/user-attachments/assets/96901fbd-02cc-4c5b-b25d-c2ae2ccd2de4" alt="Edit Listing" width="100%">
</p>
<p align="center">
  <img src="https://github.com/user-attachments/assets/5e34834a-5486-48ca-8243-ba13c0f6f47d" alt="Login Screen" width="100%">
</p>
<p align="center">
  <img src="https://github.com/user-attachments/assets/664f30c7-3c2a-4044-8614-f16021c2f057" alt="Signup Screen" width="100%">
</p>
<p align="center">
  <img src="https://github.com/user-attachments/assets/89690bd6-4b15-46e2-8658-020a94a6cae3" alt="Footer" width="100%">
</p>

---

## 🌟 Features

* **🔐 User Authentication & Authorization:**
    * Secure **Signup** and **Login** functionality using `Passport.js`.
    * **Authorization checks**: Only the owner of a listing can edit or delete it.
    * **Review authorization**: Users can only delete their own reviews.
* **🏠 Listings Management (CRUD):**
    * Create new property listings with title, description, price, location, country, and category.
    * Upload images directly to **Cloudinary**.
    * View detailed information for each listing.
    * Edit and update existing listings.
    * Delete listings (automatically removes associated reviews).
* **⭐ Reviews & Ratings:**
    * Users can leave star ratings (1-5) and written comments.
    * Calculates and displays average ratings for listings.
    * Delete functionality for authors.
* **🗺️ Map Integration:**
    * Interactive maps using **Mapbox GL JS** to show exact property locations.
    * **Geocoding**: Automatically converts location names into map coordinates.
* **🔍 Search & Filters:**
    * **Category-based filtering** (e.g., Trending, Mountains, Castles, Camping).
    * Search functionality for destinations.
* **📱 Responsive Design:**
    * Built with **Bootstrap 5** and custom CSS for a seamless mobile and desktop experience.

---

## 🛠️ Tech Stack

| Component | Technologies |
| :--- | :--- |
| **Backend** | ![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=flat&logo=node.js&logoColor=white) ![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=flat&logo=express&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=flat&logo=mongodb&logoColor=white) ![Passport](https://img.shields.io/badge/Passport.js-34E27A?style=flat&logo=passport&logoColor=white) |
| **Frontend** | ![EJS](https://img.shields.io/badge/EJS-B4CA65?style=flat&logo=ejs&logoColor=white) ![Bootstrap](https://img.shields.io/badge/bootstrap-%23563D7C.svg?style=flat&logo=bootstrap&logoColor=white) ![Mapbox](https://img.shields.io/badge/Mapbox-4264fb?style=flat&logo=mapbox&logoColor=white) |
| **Services** | ![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?style=flat&logo=cloudinary&logoColor=white) |

---

## ⚙️ Prerequisites

Before running this project, ensure you have the following installed:

* [Node.js](https://nodejs.org/) (v14 or higher)
* [MongoDB](https://www.mongodb.com/) (Local or Atlas account)
* [Cloudinary Account](https://cloudinary.com/) (for image storage)
* [Mapbox Account](https://www.mapbox.com/) (for maps and geocoding)

---

## 🚀 Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd majorproject
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    Create a `.env` file in the root directory and add your credentials:
    ```env
    CLOUD_NAME=your_cloudinary_cloud_name
    CLOUD_API_KEY=your_cloudinary_api_key
    CLOUD_API_SECRET=your_cloudinary_api_secret
    MAP_TOKEN=your_mapbox_public_token
    ATLAS_DB=your_mongodb_connection_string
    SECRET=your_session_secret_key
    ```

4.  **Initialize the Database (Optional):**
    If you want to seed the database with sample listings:
    ```bash
    node init/index.js
    ```
    > *Note: This script initializes the database with sample data found in `init/data.js`.*

5.  **Run the application:**
    ```bash
    node app.js
    ```
    *Or with nodemon:*
    ```bash
    nodemon app.js
    ```

6.  **Access the app:**
    Open your browser and navigate to `http://localhost:8080`.

---

## 📂 Project Structure

```bash
├── controllers/      # Logic for Listings, Reviews, and Users
├── init/             # Database initialization scripts and sample data
├── models/           # Mongoose schemas (Listing, Review, User)
├── public/           # Static assets (CSS, JS, Images)
├── routes/           # Express routes
├── utils/            # Utility functions (Error handling, Async wrappers)
├── views/            # EJS Templates
│   ├── includes/     # Partials (Navbar, Footer, Flash messages)
│   ├── layouts/      # Boilerplate layout
│   ├── listings/     # Listing views (Index, Show, New, Edit)
│   └── users/        # Auth views (Login, Signup)
├── app.js            # Main application entry point
├── cloudConfig.js    # Cloudinary configuration
├── middleware.js     # Authentication and validation middleware
├── schema.js         # Joi validation schemas
└── package.json      # Project dependencies and scripts
```

## 🤝 Contributing

Contributions are welcome! Please fork the repository and create a pull request.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

This project is licensed under the **ISC License**.

## 👤 Author

**Krishna Vishwakarma**
