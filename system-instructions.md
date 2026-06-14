# SYSTEM INSTRUCTIONS

## Project Overview

Build a premium luxury fashion ecommerce platform with a modern, elegant, and high-end shopping experience.

The application should feel comparable to luxury brands such as Gucci, Dior, Louis Vuitton, Prada, and Balenciaga while maintaining excellent performance and clear software architecture.

The system must prioritize:

* Premium visual experience
* Fast navigation
* Modular backend
* Separation of concerns
* Reusable components
* Easy debugging
* Scalable architecture
* Responsive design
* Fully functional interactions

---

# Tech Architecture

Follow strict layer separation.

## Presentation Layer

Responsible only for:

* UI rendering
* User interaction
* State updates
* Loading states
* Error display

Must never contain business logic.

---

## Service Layer

Responsible for:

* API requests
* Authentication
* Product operations
* Cart operations
* Wishlist operations
* Checkout operations
* Order operations

---

## Business Logic Layer

Responsible for:

* Price calculations
* Coupon application
* Tax calculations
* Shipping calculations
* Inventory validation
* Recommendation engine
* Search ranking

No UI code should exist here.

---

## Database Layer

Maintain separate collections/tables:

### Users

* userId
* firstName
* lastName
* email
* passwordHash
* phone
* addresses
* profileImage
* wishlistIds
* orderIds

---

### Products

* productId
* title
* brand
* category
* gender
* description
* price
* discountPrice
* stock
* images
* sizes
* colors
* material
* rating
* reviewCount
* featured
* newArrival

---

### Cart

* cartId
* userId
* items[]
* quantity
* subtotal

---

### Orders

* orderId
* userId
* products
* shippingAddress
* paymentMethod
* status
* trackingId
* orderDate

---

### Reviews

* reviewId
* userId
* productId
* rating
* reviewText
* date

---

# Folder Structure

/src

/components

/ui

/buttons

/cards

/navbar

/footer

/modals

/search

/sections

/pages

/home

/products

/product-details

/cart

/wishlist

/checkout

/orders

/profile

/admin

/services

/auth

/products

/cart

/orders

/payments

/reviews

/utils

/constants

/hooks

/context

/store

/types

/config

---

# Authentication Flow

Support:

* Email and password
* Google login
* Apple login

Features:

* Forgot password
* Password reset
* Session persistence
* JWT tokens
* Protected routes

---

# Homepage Flow

Hero Banner

↓

Featured Collections

↓

New Arrivals

↓

Trending Products

↓

Luxury Brands

↓

Best Sellers

↓

Customer Reviews

↓

Newsletter

↓

Footer

---

# Product Page

Must contain:

### Image Gallery

* Zoom
* Multiple angles
* Smooth transitions

### Product Details

* Name
* Brand
* Price
* Discount
* Description

### Variant Selection

* Size selector
* Color selector

### Quantity Selector

Increase and decrease buttons.

---

Buttons:

### Add to Cart

Working functionality required.

Must:

* Update cart state
* Show toast notification
* Update navbar cart count

---

### Buy Now

Working functionality required.

Flow:

Product

↓

Checkout

↓

Payment

↓

Order Confirmation

---

### Wishlist Button

Must:

* Toggle state
* Save to database
* Reflect instantly

---

# Search System

Implement:

### Live Search

As user types:

* Suggestions
* Recent searches
* Popular searches

Filters:

* Brand
* Size
* Color
* Gender
* Category
* Price range
* Rating

Sorting:

* Newest
* Price Low to High
* Price High to Low
* Best Selling
* Highest Rated

---

# Cart System

Buttons:

### Add Quantity

Working.

### Reduce Quantity

Working.

### Remove Item

Working.

### Save for Later

Working.

### Apply Coupon

Working.

### Proceed to Checkout

Working.

All changes must instantly update totals.

---

# Checkout Flow

Cart

↓

Address

↓

Shipping

↓

Payment

↓

Review Order

↓

Success Page

---

Payment Methods

* Credit card
* Debit card
* UPI
* Apple Pay
* Google Pay
* PayPal

---

# Order System

Statuses:

* Processing
* Packed
* Shipped
* Out for Delivery
* Delivered

Tracking page required.

---

# Wishlist Flow

Heart button must work everywhere:

* Product cards
* Product page
* Search results

Synchronization required.

---

# Review System

Users can:

* Give rating
* Upload images
* Write review

Average rating updates automatically.

---

# Admin Panel

Separate module.

Do not mix with customer routes.

Capabilities:

### Product Management

* Add product
* Edit product
* Delete product

### Inventory Management

* Stock updates
* Low stock alerts

### Order Management

* Status updates
* Tracking updates

### Customer Management

* User information
* Order history

---

# Performance Requirements

Lazy loading.

Image optimization.

Caching.

Pagination.

Debouncing search.

Code splitting.

Server-side rendering where possible.

---

# Error Handling

Global error boundary.

Loading states.

Retry mechanisms.

Toast notifications.

Fallback UI.

---

# Logging

Separate logs:

* Auth logs
* Payment logs
* API logs
* Cart logs
* Order logs

---

# Analytics

Track:

* Product views
* Cart additions
* Wishlist additions
* Checkout conversions
* Purchase events

---

# Security

Password hashing.

JWT authentication.

Input validation.

Rate limiting.

CSRF protection.

Sanitize user inputs.

Secure payment processing.

---

# Coding Standards

Single responsibility principle.

Reusable components.

No duplicate logic.

Modular functions.

Consistent naming.

Strong typing.

Maintainability first.

Debugging should be easy.

Every feature should remain isolated from unrelated modules.
