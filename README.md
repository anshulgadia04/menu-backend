# Menu Management Backend

A comprehensive Node.js backend API for managing a hierarchical menu system with Categories, Sub-Categories, and Items.

## 🚀 Features

- **Complete CRUD Operations** for Categories, Sub-Categories, and Items
- **Hierarchical Structure**: Category → Sub-Category → Items
- **Automatic Calculations**: Total amount (base - discount) and tax inheritance
- **Flexible Search**: Search items by name with partial matching
- **MongoDB Atlas Integration**: Cloud-ready database
- **RESTful API Design**: Clean and intuitive endpoints
- **Error Handling**: Comprehensive validation and error responses
- **CORS Enabled**: Ready for frontend integration

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account
- npm or yarn package manager
- Postman (for API testing)

## 🛠️ Installation

1. **Clone or navigate to the project directory**
```bash
cd menu-backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
   - Copy `.env.example` to `.env`
   - Update with your MongoDB Atlas credentials:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

4. **Start the server**
```bash
npm start
```

Server will run on `http://localhost:5000`

## 📁 Project Structure

```
menu-backend/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
│   ├── categoryController.js
│   ├── subCategoryController.js
│   └── itemController.js
├── models/
│   ├── Category.js
│   ├── SubCategory.js
│   └── Item.js
├── routes/
│   ├── categoryRoutes.js
│   ├── subCategoryRoutes.js
│   └── itemRoutes.js
├── .env                      # Environment variables (create this)
├── .env.example              # Environment variables template
├── .gitignore
├── index.js                  # Main server file
├── package.json
├── API_DOCUMENTATION.md      # Detailed API documentation
└── README.md
```

## 🔗 API Endpoints

### Categories
- `POST /api/categories` - Create a category
- `GET /api/categories` - Get all categories
- `GET /api/categories/:identifier` - Get category by ID or name
- `PUT /api/categories/:id` - Update category

### Sub-Categories
- `POST /api/subcategories` - Create a sub-category
- `GET /api/subcategories` - Get all sub-categories
- `GET /api/subcategories/category/:categoryId` - Get sub-categories by category
- `GET /api/subcategories/:identifier` - Get sub-category by ID or name
- `PUT /api/subcategories/:id` - Update sub-category

### Items
- `POST /api/items` - Create an item
- `GET /api/items` - Get all items
- `GET /api/items/search?name=query` - Search items by name
- `GET /api/items/category/:categoryId` - Get items by category
- `GET /api/items/subcategory/:subCategoryId` - Get items by sub-category
- `GET /api/items/:identifier` - Get item by ID or name
- `PUT /api/items/:id` - Update item

## 📝 Quick Start Example

### 1. Create a Category
```bash
POST http://localhost:5000/api/categories
Content-Type: application/json

{
  "name": "Beverages",
  "image": "https://example.com/beverages.jpg",
  "description": "Hot and cold drinks",
  "taxApplicability": true,
  "tax": 5,
  "taxType": "percentage"
}
```

### 2. Create a Sub-Category
```bash
POST http://localhost:5000/api/subcategories
Content-Type: application/json

{
  "name": "Coffee",
  "image": "https://example.com/coffee.jpg",
  "description": "Various coffee types",
  "category": "YOUR_CATEGORY_ID_HERE"
}
```

### 3. Create an Item
```bash
POST http://localhost:5000/api/items
Content-Type: application/json

{
  "name": "Cappuccino",
  "image": "https://example.com/cappuccino.jpg",
  "description": "Espresso with steamed milk",
  "taxApplicability": true,
  "tax": 5,
  "baseAmount": 150,
  "discount": 10,
  "category": "YOUR_CATEGORY_ID_HERE",
  "subCategory": "YOUR_SUBCATEGORY_ID_HERE"
}
```

### 4. Search Items
```bash
GET http://localhost:5000/api/items/search?name=cappuccino
```

## 📖 Documentation

For comprehensive API documentation with detailed examples, request/response formats, and Postman testing guide, see [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

## 🗄️ Database Schema

### Category
- name (String, required, unique)
- image (String, required)
- description (String, required)
- taxApplicability (Boolean)
- tax (Number)
- taxType (String: 'percentage' | 'fixed' | null)

### SubCategory
- name (String, required)
- image (String, required)
- description (String, required)
- category (ObjectId, ref: Category)
- taxApplicability (Boolean, inherits from category)
- tax (Number, inherits from category)

### Item
- name (String, required)
- image (String, required)
- description (String, required)
- taxApplicability (Boolean)
- tax (Number)
- baseAmount (Number, required)
- discount (Number)
- totalAmount (Number, auto-calculated)
- category (ObjectId, ref: Category)
- subCategory (ObjectId, ref: SubCategory, optional)

## 🧪 Testing with Postman

1. Import the API endpoints into Postman
2. Set environment variable: `base_url = http://localhost:5000/api`
3. Test the endpoints in order:
   - Create Category
   - Create Sub-Category (use category ID)
   - Create Item (use category and sub-category IDs)
   - Test search and get operations

For detailed testing instructions, refer to the [API Documentation](./API_DOCUMENTATION.md#postman-testing-guide)

## 🌐 MongoDB Atlas Setup

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a database user with read/write permissions
3. Whitelist your IP address (Network Access)
4. Get your connection string from "Connect" → "Connect your application"
5. Replace `<username>`, `<password>`, and cluster URL in `.env`

## 🚀 Deployment

This backend is ready to be deployed on:
- **Heroku**
- **Railway**
- **Render**
- **AWS/Azure/GCP**
- **DigitalOcean**

Remember to:
1. Set environment variables on your hosting platform
2. Update `NODE_ENV` to `production`
3. Ensure MongoDB Atlas allows connections from your host

## 🛡️ Error Handling

The API includes comprehensive error handling for:
- Missing required fields
- Invalid ObjectIds
- Duplicate entries
- Non-existent resources
- Database connection issues

All errors return JSON responses with appropriate HTTP status codes.

## 📦 Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **dotenv**: Environment variable management
- **cors**: Cross-origin resource sharing

## 👨‍💻 Development

```bash
# Start development server
npm run dev

# Start production server
npm start
```

## 📄 License

ISC

## 👤 Author

Anshul

---

**Need Help?** Check the [API Documentation](./API_DOCUMENTATION.md) or create an issue in the repository.
