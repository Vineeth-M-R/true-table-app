# Database Schema Documentation

## Overview

This document describes the database schema for The True Table quick commerce platform.

## Tables

### 1. **profiles**
Extends Supabase Auth users with additional profile information.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key, references auth.users |
| phone_number | TEXT | User's phone number (unique) |
| full_name | TEXT | User's full name |
| email | TEXT | User's email address |
| avatar_url | TEXT | Profile picture URL |
| created_at | TIMESTAMP | Account creation time |
| updated_at | TIMESTAMP | Last update time |

### 2. **categories**
Product categories for organizing the catalog.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| name | TEXT | Category name |
| description | TEXT | Category description |
| image_url | TEXT | Category image URL |
| icon | TEXT | Emoji or icon for the category |
| display_order | INTEGER | Order for displaying categories |
| is_active | BOOLEAN | Whether category is active |

### 3. **products**
All products available in the store.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| category_id | UUID | Foreign key to categories |
| name | TEXT | Product name |
| description | TEXT | Product description |
| image_url | TEXT | Main product image |
| images | TEXT[] | Array of additional images |
| price | DECIMAL | Current selling price |
| mrp | DECIMAL | Maximum Retail Price |
| discount_percentage | INTEGER | Discount percentage |
| unit | TEXT | Unit of measurement (kg, liter, piece) |
| unit_value | DECIMAL | Value per unit (e.g., 0.5 for 500g) |
| stock_quantity | INTEGER | Available stock |
| min_order_quantity | INTEGER | Minimum order quantity |
| max_order_quantity | INTEGER | Maximum order quantity |
| is_available | BOOLEAN | Product availability |
| is_featured | BOOLEAN | Featured product flag |
| tags | TEXT[] | Search tags |
| nutritional_info | JSONB | Nutritional information |

### 4. **addresses**
User delivery addresses.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| user_id | UUID | Foreign key to auth.users |
| label | TEXT | Address label (Home, Work, Other) |
| address_line1 | TEXT | Address line 1 |
| address_line2 | TEXT | Address line 2 |
| landmark | TEXT | Nearby landmark |
| city | TEXT | City |
| state | TEXT | State |
| pincode | TEXT | Postal code |
| latitude | DECIMAL | GPS latitude |
| longitude | DECIMAL | GPS longitude |
| is_default | BOOLEAN | Default address flag |

### 5. **cart_items**
Shopping cart for each user.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| user_id | UUID | Foreign key to auth.users |
| product_id | UUID | Foreign key to products |
| quantity | INTEGER | Quantity in cart |
| added_at | TIMESTAMP | When item was added |
| updated_at | TIMESTAMP | Last update time |

**Unique Constraint:** One entry per product per user

### 6. **orders**
Customer orders.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| user_id | UUID | Foreign key to auth.users |
| address_id | UUID | Foreign key to addresses |
| order_number | TEXT | Human-readable order number (auto-generated) |
| subtotal | DECIMAL | Order subtotal |
| delivery_fee | DECIMAL | Delivery charges |
| discount_amount | DECIMAL | Discount applied |
| tax_amount | DECIMAL | Tax amount |
| total_amount | DECIMAL | Total order amount |
| payment_method | TEXT | Payment method used |
| payment_id | TEXT | Payment gateway ID |
| payment_status | TEXT | Payment status |
| delivery_slot_date | DATE | Delivery date |
| delivery_slot_time | TEXT | Delivery time slot |
| delivery_instructions | TEXT | Special delivery instructions |
| status | TEXT | Order status |
| cancelled_reason | TEXT | Cancellation reason |
| created_at | TIMESTAMP | Order creation time |
| confirmed_at | TIMESTAMP | Order confirmation time |
| delivered_at | TIMESTAMP | Delivery time |

**Order Statuses:** pending, confirmed, preparing, out_for_delivery, delivered, cancelled

**Payment Statuses:** pending, completed, failed, refunded

### 7. **order_items**
Items in each order (snapshot at time of purchase).

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| order_id | UUID | Foreign key to orders |
| product_id | UUID | Foreign key to products |
| product_name | TEXT | Product name (snapshot) |
| product_image_url | TEXT | Product image (snapshot) |
| unit | TEXT | Unit of measurement |
| unit_value | DECIMAL | Value per unit |
| quantity | INTEGER | Quantity ordered |
| price_per_unit | DECIMAL | Price per unit (snapshot) |
| subtotal | DECIMAL | Line item total |

### 8. **promo_codes**
Discount promo codes.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| code | TEXT | Promo code (unique) |
| description | TEXT | Code description |
| discount_type | TEXT | 'percentage' or 'fixed' |
| discount_value | DECIMAL | Discount amount/percentage |
| min_order_amount | DECIMAL | Minimum order value |
| max_discount_amount | DECIMAL | Maximum discount cap |
| usage_limit | INTEGER | Total usage limit |
| used_count | INTEGER | Times used |
| valid_from | TIMESTAMP | Valid from date |
| valid_until | TIMESTAMP | Valid until date |
| is_active | BOOLEAN | Active status |

### 9. **reviews**
Product reviews and ratings.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| user_id | UUID | Foreign key to auth.users |
| product_id | UUID | Foreign key to products |
| order_id | UUID | Foreign key to orders |
| rating | INTEGER | Rating (1-5) |
| comment | TEXT | Review text |
| images | TEXT[] | Review images |
| is_verified_purchase | BOOLEAN | Verified purchase flag |

## Relationships

```
profiles (1) ←→ (many) addresses
profiles (1) ←→ (many) cart_items
profiles (1) ←→ (many) orders
profiles (1) ←→ (many) reviews

categories (1) ←→ (many) products

products (1) ←→ (many) cart_items
products (1) ←→ (many) order_items
products (1) ←→ (many) reviews

orders (1) ←→ (many) order_items
orders (1) ←→ (1) addresses
```

## Security (Row Level Security)

All tables have RLS enabled with the following policies:

- **profiles**: Users can only view/edit their own profile
- **categories**: Public read access for active categories
- **products**: Public read access for available products
- **addresses**: Users can only manage their own addresses
- **cart_items**: Users can only manage their own cart
- **orders**: Users can only view/create their own orders
- **order_items**: Users can only view items from their own orders
- **promo_codes**: Public read access for active codes
- **reviews**: Public read, users can only edit their own reviews

## Indexes

Performance indexes are created on:
- Product category, availability, featured status, and name (for search)
- Cart user and product
- Order user, status, creation date, and order number
- Address user and default flag
- Review product and user

## Auto-Generated Fields

- **Order Number**: Auto-generated in format `TT20250130000001` (TT + Date + Sequence)
- **Timestamps**: `created_at` and `updated_at` are automatically managed
- **UUIDs**: All primary keys are auto-generated UUIDs

## Setup Instructions

1. Open your Supabase project dashboard
2. Go to SQL Editor
3. Run `database-schema.sql` (creates all tables)
4. Run `sample-data.sql` (adds sample products for testing)
5. Verify tables in Table Editor

## Next Steps

After setting up the database:
1. Test authentication (phone number login)
2. Fetch and display products in the app
3. Implement cart functionality
4. Build checkout flow
5. Integrate payments
