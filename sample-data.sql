-- =====================================================
-- SAMPLE DATA FOR TESTING
-- Run this AFTER running database-schema.sql
-- =====================================================

-- =====================================================
-- 1. CATEGORIES
-- =====================================================
INSERT INTO categories (name, description, icon, display_order) VALUES
('Fruits & Vegetables', 'Fresh fruits and vegetables delivered daily', '🥬', 1),
('Dairy & Eggs', 'Milk, cheese, yogurt, and fresh eggs', '🥛', 2),
('Bakery', 'Fresh bread, cakes, and baked goods', '🍞', 3),
('Beverages', 'Juices, soft drinks, and water', '🥤', 4),
('Snacks', 'Chips, cookies, and quick bites', '🍪', 5),
('Personal Care', 'Soaps, shampoos, and hygiene products', '🧴', 6),
('Household', 'Cleaning supplies and home essentials', '🧹', 7),
('Meat & Seafood', 'Fresh chicken, fish, and meat', '🍗', 8);

-- =====================================================
-- 2. SAMPLE PRODUCTS
-- =====================================================

-- Fruits & Vegetables
INSERT INTO products (category_id, name, description, price, mrp, unit, unit_value, stock_quantity, is_featured) 
SELECT 
    id,
    'Fresh Tomatoes',
    'Farm fresh red tomatoes, perfect for salads and cooking',
    40.00,
    50.00,
    'kg',
    1,
    100,
    true
FROM categories WHERE name = 'Fruits & Vegetables';

INSERT INTO products (category_id, name, description, price, mrp, unit, unit_value, stock_quantity) 
SELECT 
    id,
    'Onions',
    'Fresh red onions',
    30.00,
    35.00,
    'kg',
    1,
    150
FROM categories WHERE name = 'Fruits & Vegetables';

INSERT INTO products (category_id, name, description, price, mrp, unit, unit_value, stock_quantity, is_featured) 
SELECT 
    id,
    'Bananas',
    'Ripe yellow bananas, rich in potassium',
    50.00,
    60.00,
    'dozen',
    1,
    80,
    true
FROM categories WHERE name = 'Fruits & Vegetables';

-- Dairy & Eggs
INSERT INTO products (category_id, name, description, price, mrp, unit, unit_value, stock_quantity, is_featured) 
SELECT 
    id,
    'Fresh Milk',
    'Full cream fresh milk, delivered daily',
    60.00,
    65.00,
    'liter',
    1,
    200,
    true
FROM categories WHERE name = 'Dairy & Eggs';

INSERT INTO products (category_id, name, description, price, mrp, unit, unit_value, stock_quantity) 
SELECT 
    id,
    'Farm Eggs',
    'Fresh farm eggs, pack of 6',
    70.00,
    80.00,
    'pack',
    6,
    100
FROM categories WHERE name = 'Dairy & Eggs';

INSERT INTO products (category_id, name, description, price, mrp, unit, unit_value, stock_quantity) 
SELECT 
    id,
    'Paneer',
    'Fresh cottage cheese',
    90.00,
    100.00,
    'pack',
    200,
    50
FROM categories WHERE name = 'Dairy & Eggs';

-- Bakery
INSERT INTO products (category_id, name, description, price, mrp, unit, unit_value, stock_quantity, is_featured) 
SELECT 
    id,
    'White Bread',
    'Soft white bread, freshly baked',
    40.00,
    45.00,
    'pack',
    400,
    60,
    true
FROM categories WHERE name = 'Bakery';

INSERT INTO products (category_id, name, description, price, mrp, unit, unit_value, stock_quantity) 
SELECT 
    id,
    'Whole Wheat Bread',
    'Healthy whole wheat bread',
    50.00,
    55.00,
    'pack',
    400,
    40
FROM categories WHERE name = 'Bakery';

-- Beverages
INSERT INTO products (category_id, name, description, price, mrp, unit, unit_value, stock_quantity, is_featured) 
SELECT 
    id,
    'Orange Juice',
    '100% pure orange juice, no added sugar',
    120.00,
    140.00,
    'liter',
    1,
    75,
    true
FROM categories WHERE name = 'Beverages';

INSERT INTO products (category_id, name, description, price, mrp, unit, unit_value, stock_quantity) 
SELECT 
    id,
    'Mineral Water',
    'Purified mineral water, pack of 6 bottles',
    60.00,
    70.00,
    'pack',
    6,
    200
FROM categories WHERE name = 'Beverages';

-- Snacks
INSERT INTO products (category_id, name, description, price, mrp, unit, unit_value, stock_quantity, is_featured) 
SELECT 
    id,
    'Potato Chips',
    'Crispy salted potato chips',
    20.00,
    25.00,
    'pack',
    50,
    150,
    true
FROM categories WHERE name = 'Snacks';

INSERT INTO products (category_id, name, description, price, mrp, unit, unit_value, stock_quantity) 
SELECT 
    id,
    'Chocolate Cookies',
    'Delicious chocolate chip cookies',
    40.00,
    50.00,
    'pack',
    100,
    100
FROM categories WHERE name = 'Snacks';

-- =====================================================
-- 3. SAMPLE PROMO CODE
-- =====================================================
INSERT INTO promo_codes (code, description, discount_type, discount_value, min_order_amount, max_discount_amount, usage_limit, valid_from, valid_until) VALUES
('FIRST50', 'Get ₹50 off on your first order', 'fixed', 50.00, 200.00, 50.00, 1000, NOW(), NOW() + INTERVAL '30 days'),
('SAVE10', 'Get 10% off on orders above ₹500', 'percentage', 10.00, 500.00, 100.00, NULL, NOW(), NOW() + INTERVAL '60 days');

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================

-- Check categories
-- SELECT * FROM categories ORDER BY display_order;

-- Check products
-- SELECT p.name, c.name as category, p.price, p.stock_quantity 
-- FROM products p 
-- JOIN categories c ON p.category_id = c.id 
-- ORDER BY c.display_order, p.name;

-- Check promo codes
-- SELECT * FROM promo_codes WHERE is_active = true;
