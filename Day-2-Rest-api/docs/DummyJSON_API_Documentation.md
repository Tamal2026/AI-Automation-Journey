
# DummyJSON Products API Documentation

## 1. API Overview

- API Name: DummyJSON
- Website: https://dummyjson.com
- Official Documentation: https://dummyjson.com/docs/products
- Base URL: https://dummyjson.com

### Purpose

Write what this API does and why you selected it.

### Authentication

Does the public Products API require authentication?

Write your observation.

---

## 2. Available Endpoints

| Endpoint | Method | Purpose |
|---|---|---|
| /products | GET | Retrieve all products |
| /products/1 | GET | Retrieve one product |
| /products/search | GET | Search products |
| /products | GET | Retrieve paginated products |
| /products/add | POST | Simulate adding a product |

---

## 3. Parameters

| Parameter | Type | Example | Purpose |
|---|---|---|---|
| id | Path | 1 | Product ID |
| q | Query | phone | Search keyword |
| limit | Query | 10 | Maximum records |
| skip | Query | 5 | Records to skip |
| select | Query | title,price | Select response fields |
| sortBy | Query | price | Sorting field |
| order | Query | asc | Sorting direction |

Explain each parameter in your own words.

---

## 4. HTTP Headers

| Header | Example | Purpose |
|---|---|---|
| Content-Type | application/json | Describes the request body format |
| Accept | application/json | Indicates the preferred response format |

Explain the difference between these two headers.

---

## 5. GET Request — All Products

- Method: GET
- Endpoint: /products
- Full URL: https://dummyjson.com/products
- Expected status: 200 OK

### Response

Paste a shortened response observed in Postman.

### Response Fields

Explain:
- products
- total
- skip
- limit

---

## 6. GET Request — Single Product

- Method: GET
- Endpoint: /products/1
- Expected status: 200 OK

### Response

Paste the actual response from Postman.

Explain the difference between retrieving one product and all products.

---

## 7. POST Request — Add Product

- Method: POST
- Endpoint: /products/add

### Request Headers

Content-Type: application/json

### Request Body

{
  "title": "AI Automation Test Product",
  "price": 99.99,
  "category": "technology"
}

### Response

Paste the actual response from Postman.

Does DummyJSON permanently save this product?

Explain your observation.

---

## 8. Error Responses

| Status Code | Meaning | My Observation |
|---|---|---|
| 400 | Bad Request | |
| 401 | Unauthorized | |
| 404 | Not Found | |
| 429 | Too Many Requests | |
| 500 | Internal Server Error | |

Document your observations from the Mock HTTP endpoint.

---

## 9. Practical Observations

1. What is an API endpoint?
2. What is the difference between path and query parameters?
3. How does pagination work?
4. What is the purpose of request headers?
5. What is the difference between request and response bodies?
6. Why should an API integration handle errors?

---

## 10. Conclusion

Explain how you could use DummyJSON in an n8n workflow.

What would happen if the API returned an error?

What would you do to handle that error?
