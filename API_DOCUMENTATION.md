# Menu Management API Documentation

## Overview
A comprehensive Node.js backend API for managing a hierarchical menu system with Categories, Sub-Categories, and Items. Built with Express.js and MongoDB.

## Base URL
```
http://localhost:5000/api
```

## Project Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- Postman (for testing)

### Installation Steps

1. **Install Dependencies**
```bash
npm install
```

2. **Configure Environment Variables**
- Copy `.env.example` to `.env`
- Update the MongoDB Atlas connection string:
```
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

3. **Start the Server**
```bash
npm start
```

The server will run on `http://localhost:5000`

---

## API Endpoints

### Root Endpoint
**GET** `/`
- Returns API information and available endpoints

**Response:**
```json
{
  "success": true,
  "message": "Menu Management API is running",
  "version": "1.0.0",
  "endpoints": {
    "categories": "/api/categories",
    "subCategories": "/api/subcategories",
    "items": "/api/items"
  }
}
```

---

## Category Endpoints

### 1. Create Category
**POST** `/api/categories`

**Request Body:**
```json
{
  "name": "Beverages",
  "image": "https://example.com/images/beverages.jpg",
  "description": "Hot and cold beverages",
  "taxApplicability": true,
  "tax": 5,
  "taxType": "percentage"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Category created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Beverages",
    "image": "https://example.com/images/beverages.jpg",
    "description": "Hot and cold beverages",
    "taxApplicability": true,
    "tax": 5,
    "taxType": "percentage",
    "createdAt": "2025-11-04T10:00:00.000Z",
    "updatedAt": "2025-11-04T10:00:00.000Z"
  }
}
```

### 2. Get All Categories
**GET** `/api/categories`

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Beverages",
      "image": "https://example.com/images/beverages.jpg",
      "description": "Hot and cold beverages",
      "taxApplicability": true,
      "tax": 5,
      "taxType": "percentage",
      "createdAt": "2025-11-04T10:00:00.000Z",
      "updatedAt": "2025-11-04T10:00:00.000Z"
    }
  ]
}
```

### 3. Get Category by ID or Name
**GET** `/api/categories/:identifier`

**Examples:**
- By ID: `/api/categories/507f1f77bcf86cd799439011`
- By Name: `/api/categories/Beverages`

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Beverages",
    "image": "https://example.com/images/beverages.jpg",
    "description": "Hot and cold beverages",
    "taxApplicability": true,
    "tax": 5,
    "taxType": "percentage"
  }
}
```

### 4. Update Category
**PUT** `/api/categories/:id`

**Request Body:**
```json
{
  "name": "Hot & Cold Beverages",
  "tax": 8
}
```

**Response:**
```json
{
  "success": true,
  "message": "Category updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Hot & Cold Beverages",
    "image": "https://example.com/images/beverages.jpg",
    "description": "Hot and cold beverages",
    "taxApplicability": true,
    "tax": 8,
    "taxType": "percentage"
  }
}
```

---

## Sub-Category Endpoints

### 1. Create Sub-Category
**POST** `/api/subcategories`

**Request Body:**
```json
{
  "name": "Coffee",
  "image": "https://example.com/images/coffee.jpg",
  "description": "Various types of coffee",
  "category": "507f1f77bcf86cd799439011",
  "taxApplicability": true,
  "tax": 5
}
```

**Note:** If `taxApplicability` and `tax` are not provided, they will be inherited from the parent category.

**Response:**
```json
{
  "success": true,
  "message": "Sub-category created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Coffee",
    "image": "https://example.com/images/coffee.jpg",
    "description": "Various types of coffee",
    "category": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Beverages"
    },
    "taxApplicability": true,
    "tax": 5,
    "createdAt": "2025-11-04T10:05:00.000Z",
    "updatedAt": "2025-11-04T10:05:00.000Z"
  }
}
```

### 2. Get All Sub-Categories
**GET** `/api/subcategories`

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Coffee",
      "image": "https://example.com/images/coffee.jpg",
      "description": "Various types of coffee",
      "category": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Beverages"
      },
      "taxApplicability": true,
      "tax": 5
    }
  ]
}
```

### 3. Get Sub-Categories by Category
**GET** `/api/subcategories/category/:categoryId`

**Example:** `/api/subcategories/category/507f1f77bcf86cd799439011`

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Coffee",
      "category": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Beverages"
      }
    }
  ]
}
```

### 4. Get Sub-Category by ID or Name
**GET** `/api/subcategories/:identifier`

**Examples:**
- By ID: `/api/subcategories/507f1f77bcf86cd799439012`
- By Name: `/api/subcategories/Coffee`

### 5. Update Sub-Category
**PUT** `/api/subcategories/:id`

**Request Body:**
```json
{
  "name": "Premium Coffee",
  "tax": 7
}
```

---

## Item Endpoints

### 1. Create Item
**POST** `/api/items`

**Request Body:**
```json
{
  "name": "Cappuccino",
  "image": "https://example.com/images/cappuccino.jpg",
  "description": "Espresso with steamed milk foam",
  "taxApplicability": true,
  "tax": 5,
  "baseAmount": 150,
  "discount": 10,
  "category": "507f1f77bcf86cd799439011",
  "subCategory": "507f1f77bcf86cd799439012"
}
```

**Note:** 
- `subCategory` is optional
- `totalAmount` is automatically calculated as `baseAmount - discount`

**Response:**
```json
{
  "success": true,
  "message": "Item created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "name": "Cappuccino",
    "image": "https://example.com/images/cappuccino.jpg",
    "description": "Espresso with steamed milk foam",
    "taxApplicability": true,
    "tax": 5,
    "baseAmount": 150,
    "discount": 10,
    "totalAmount": 140,
    "category": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Beverages"
    },
    "subCategory": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Coffee"
    },
    "createdAt": "2025-11-04T10:10:00.000Z",
    "updatedAt": "2025-11-04T10:10:00.000Z"
  }
}
```

### 2. Get All Items
**GET** `/api/items`

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "name": "Cappuccino",
      "image": "https://example.com/images/cappuccino.jpg",
      "description": "Espresso with steamed milk foam",
      "taxApplicability": true,
      "tax": 5,
      "baseAmount": 150,
      "discount": 10,
      "totalAmount": 140,
      "category": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Beverages"
      },
      "subCategory": {
        "_id": "507f1f77bcf86cd799439012",
        "name": "Coffee"
      }
    }
  ]
}
```

### 3. Get Items by Category
**GET** `/api/items/category/:categoryId`

**Example:** `/api/items/category/507f1f77bcf86cd799439011`

### 4. Get Items by Sub-Category
**GET** `/api/items/subcategory/:subCategoryId`

**Example:** `/api/items/subcategory/507f1f77bcf86cd799439012`

### 5. Get Item by ID or Name
**GET** `/api/items/:identifier`

**Examples:**
- By ID: `/api/items/507f1f77bcf86cd799439013`
- By Name: `/api/items/Cappuccino`

### 6. Search Items by Name
**GET** `/api/items/search?name=cappuccino`

**Query Parameters:**
- `name` (required): Search term (partial match, case-insensitive)

**Example:** `/api/items/search?name=cap`

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "name": "Cappuccino",
      "totalAmount": 140,
      "category": {
        "name": "Beverages"
      }
    },
    {
      "_id": "507f1f77bcf86cd799439014",
      "name": "Iced Cappuccino",
      "totalAmount": 160,
      "category": {
        "name": "Beverages"
      }
    }
  ]
}
```

### 7. Update Item
**PUT** `/api/items/:id`

**Request Body:**
```json
{
  "name": "Premium Cappuccino",
  "baseAmount": 180,
  "discount": 15
}
```

**Response:**
```json
{
  "success": true,
  "message": "Item updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "name": "Premium Cappuccino",
    "baseAmount": 180,
    "discount": 15,
    "totalAmount": 165
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Name, image, and description are required"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Category not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Error creating category",
  "error": "Detailed error message"
}
```

---

## Postman Testing Guide

### Setup

1. **Create a new Collection** in Postman named "Menu Management API"

2. **Set Environment Variables:**
   - Variable: `base_url`
   - Value: `http://localhost:5000/api`

### Testing Workflow

1. **Create a Category**
   - Method: POST
   - URL: `{{base_url}}/categories`
   - Body: Raw JSON (see examples above)
   - Save the `_id` from response

2. **Create a Sub-Category**
   - Method: POST
   - URL: `{{base_url}}/subcategories`
   - Body: Use category `_id` from step 1

3. **Create Items**
   - Method: POST
   - URL: `{{base_url}}/items`
   - Body: Use category and subcategory `_id`

4. **Test Search**
   - Method: GET
   - URL: `{{base_url}}/items/search?name=your_search_term`

5. **Test Updates**
   - Method: PUT
   - URL: `{{base_url}}/categories/:id`
   - Body: Fields to update

### Sample Test Data

**Category:**
```json
{
  "name": "Indian Cuisine",
  "image": "https://example.com/indian.jpg",
  "description": "Authentic Indian dishes",
  "taxApplicability": true,
  "tax": 5,
  "taxType": "percentage"
}
```

**Sub-Category:**
```json
{
  "name": "Starters",
  "image": "https://example.com/starters.jpg",
  "description": "Appetizers and starters",
  "category": "YOUR_CATEGORY_ID_HERE"
}
```

**Item:**
```json
{
  "name": "Paneer Tikka",
  "image": "https://example.com/paneer-tikka.jpg",
  "description": "Grilled cottage cheese with spices",
  "taxApplicability": true,
  "tax": 5,
  "baseAmount": 250,
  "discount": 20,
  "category": "YOUR_CATEGORY_ID_HERE",
  "subCategory": "YOUR_SUBCATEGORY_ID_HERE"
}
```

---

## Database Schema

### Category
- `name`: String (required, unique)
- `image`: String (required)
- `description`: String (required)
- `taxApplicability`: Boolean (default: false)
- `tax`: Number (default: 0)
- `taxType`: String (enum: ['percentage', 'fixed', null])

### SubCategory
- `name`: String (required)
- `image`: String (required)
- `description`: String (required)
- `category`: ObjectId (required, ref: Category)
- `taxApplicability`: Boolean (inherited from category)
- `tax`: Number (inherited from category)

### Item
- `name`: String (required)
- `image`: String (required)
- `description`: String (required)
- `taxApplicability`: Boolean (default: false)
- `tax`: Number (default: 0)
- `baseAmount`: Number (required)
- `discount`: Number (default: 0)
- `totalAmount`: Number (calculated: baseAmount - discount)
- `category`: ObjectId (required, ref: Category)
- `subCategory`: ObjectId (optional, ref: SubCategory)

---

## Features

✅ Complete CRUD operations for Categories, Sub-Categories, and Items  
✅ Hierarchical menu structure (Category → Sub-Category → Items)  
✅ Automatic tax inheritance from parent category  
✅ Automatic total amount calculation  
✅ Search items by name (partial match)  
✅ Get items by category or sub-category  
✅ Flexible query by ID or name  
✅ Input validation and error handling  
✅ MongoDB Atlas ready  
✅ CORS enabled for frontend integration  

---

## Deployment Notes

### For MongoDB Atlas:
1. Create a cluster on MongoDB Atlas
2. Create a database user
3. Whitelist your IP address (or use 0.0.0.0/0 for all IPs)
4. Get the connection string and update `.env`

### For Hosting:
- Set environment variables on your hosting platform
- Ensure Node.js version compatibility
- Update `NODE_ENV` to `production`

---

## Support

For issues or questions, please create an issue in the repository or contact the development team.

---

**Version:** 1.0.0  
**Last Updated:** November 4, 2025
