# Product Management API

A modular Express + MongoDB REST API for managing product categories and products. The project uses ES Modules, Mongoose, CORS, and lightweight request validation for create/update flows.

## Features

- Modular feature-based structure for `category` and `product`
- MongoDB models with timestamps and relational references
- Product search by name and filtering by category
- Auto-generated unique product codes
- Built-in request validation for create and update endpoints
- Global error handling and 404 handling through `express-error-toolkit`

## Tech Stack

- Node.js
- Express 5
- MongoDB + Mongoose
- CORS
- express-error-toolkit
- http-status-toolkit

## Project Structure

```text
src/
	app.js
	server.js
	app/
		config/
			config.js
		middlewares/
			errorHandler.js
			validateRequest.js
		modules/
			category/
				category.controller.js
				category.model.js
				category.routes.js
				category.service.js
			product/
				product.controller.js
				product.model.js
				product.routes.js
				product.service.js
				product.validation.js
		utils/
			hash.js
			productCodeGenerator.js
```

## Setup

1. Install dependencies.

```bash
npm install
```

2. Create a `.env` file in the project root.

```dotenv
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/product-management
```

3. Start the Server.

```bash
npx nodemon server.js
```

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | No | Port the server listens on. Defaults to `3000`. |
| `MONGO_URI` | Yes | MongoDB connection string used by `src/server.js`. |

## Health Check

Request:

```http
GET /
```

Response:

```json
{
	"success": true,
	"message": "Server is running"
}
```

## Data Model Diagram

![Data Model](./Data_Model.png)

### Relationship Summary

- One category can contain many products.
- Each product belongs to exactly one category through the `category` ObjectId reference.
- Product queries populate the category document when listing data.

## API Testing Guide

The repository includes a ready-to-import Postman collection:

- [Product Management.postman_collection.json](Product%20Management.postman_collection.json)

### 1. Import the collection

1. Open Postman.
2. Choose `Import`.
3. Select `Product Management.postman_collection.json` from the repository root.
4. Run the requests against `http://localhost:3000`.

### 2. Start the server

Make sure MongoDB is running locally or the `MONGO_URI` points to an accessible database.

```bash
npm run dev
```

### 3. Create a category first

Products require a valid category ObjectId. Use `POST /api/categories` first and copy the returned `_id`.

Example request body:

```json
{
	"name": "Gamepad"
}
```

### 4. Create a product

Use the category `_id` in the `category` field.

Example request body:

```json
{
	"name": "Apple 20W USB-C Power Adapter",
	"description": "Apple 20W USB-C Power Adapter is a power adapter with multi-device compatibility.",
	"price": 3000,
	"discount": 10,
	"image": "https://example.com/product.jpg",
	"status": "In Stock",
	"category": "YOUR_CATEGORY_ID"
}
```

### 5. Test filtering and search

- Filter by category: `GET /api/products?category=YOUR_CATEGORY_ID`
- Search by product name: `GET /api/products?search=Adapter`

### 6. Test update behavior

The `PATCH /api/products/:id` endpoint only updates these fields:

- `description`
- `discount`
- `status`

Example request body:

```json
{
	"status": "Stock Out"
}
```

### 7. Validate responses

Expected successful responses follow this pattern:

```json
{
	"success": true,
	"data": {}
}
```

If validation fails, the API returns a 400 response with a message explaining the issue.

## API Reference

### Categories

#### Create Category

- `POST /api/categories`

Request body:

```json
{
	"name": "Gamepad"
}
```

Validation rules:

- `name` is required
- `name` must be a string
- `name` must be unique in the collection

#### Get All Categories

- `GET /api/categories`

### Products

#### Create Product

- `POST /api/products`

Request body:

```json
{
	"name": "Apple 20W USB-C Power Adapter",
	"description": "Fast charger for supported devices.",
	"price": 3000,
	"discount": 10,
	"image": "https://example.com/product.jpg",
	"status": "In Stock",
	"category": "CATEGORY_OBJECT_ID"
}
```

Validation rules:

- `name` is required and must be a string
- `description` is required and must be a string
- `price` is required and must be a non-negative number
- `discount` must be between `0` and `100` if provided
- `status` must be `In Stock` or `Stock Out` if provided
- `image` must be a string if provided
- `category` must be a valid MongoDB ObjectId

#### Get All Products

- `GET /api/products`

Optional query parameters:

- `category`: filters products by category ObjectId
- `search`: case-insensitive name search

#### Update Product

- `PATCH /api/products/:id`

Request body:

```json
{
	"status": "Stock Out"
}
```

Updatable fields:

- `description`
- `discount`
- `status`
