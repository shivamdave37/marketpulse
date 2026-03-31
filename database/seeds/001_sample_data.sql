INSERT INTO users (id, demo_key, full_name, email) VALUES
('10000000-0000-0000-0000-000000000001', 'user-alex', 'Alex Johnson', 'alex@marketpulse.demo'),
('10000000-0000-0000-0000-000000000002', 'user-priya', 'Priya Sharma', 'priya@marketpulse.demo'),
('10000000-0000-0000-0000-000000000003', 'user-noah', 'Noah Carter', 'noah@marketpulse.demo');

INSERT INTO categories (id, parent_id, name, slug) VALUES
('20000000-0000-0000-0000-000000000001', NULL, 'Electronics', 'electronics'),
('20000000-0000-0000-0000-000000000002', NULL, 'Fashion', 'fashion'),
('20000000-0000-0000-0000-000000000003', NULL, 'Home & Kitchen', 'home-kitchen'),
('20000000-0000-0000-0000-000000000004', '20000000-0000-0000-0000-000000000001', 'Smartphones', 'smartphones'),
('20000000-0000-0000-0000-000000000005', '20000000-0000-0000-0000-000000000001', 'Audio', 'audio'),
('20000000-0000-0000-0000-000000000006', '20000000-0000-0000-0000-000000000001', 'Wearables', 'wearables');

INSERT INTO products (id, category_id, name, brand, description, price, original_price, discount_percentage, rating, review_count, stock, image_url, badge, delivery_message) VALUES
('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000004', 'Aurora X1 5G Smartphone', 'NovaTech', 'AMOLED display, 108MP camera, and fast charge battery for all-day shopping, streaming, and photography.', 28999, 32999, 12, 4.5, 184, 16, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80', 'Deal of the Day', 'Free delivery by tomorrow'),
('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000005', 'SonicBuds Pro ANC Earbuds', 'PulseAudio', 'Premium noise cancellation, wireless charging, and dual-device pairing for commuters and remote work.', 4999, 6999, 29, 4.3, 267, 34, 'https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?auto=format&fit=crop&w=900&q=80', 'Best Seller', 'Get it in 2 days'),
('30000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000006', 'ZenFit Active Smartwatch', 'ZenFit', 'Fitness tracking, SpO2 monitoring, and a bright edge-to-edge display for active lifestyles.', 7999, 9999, 20, 4.2, 145, 22, 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=80', 'Trending', 'Eligible for same-day dispatch'),
('30000000-0000-0000-0000-000000000004', '20000000-0000-0000-0000-000000000003', 'Luma Smart Bedside Lamp', 'CasaGlow', 'Adjustable warm lighting, app controls, and calming wake-up automation for modern bedrooms.', 2599, 3599, 28, 4.4, 92, 40, 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80', 'Home Upgrade', 'Free shipping this week'),
('30000000-0000-0000-0000-000000000005', '20000000-0000-0000-0000-000000000002', 'Orbit Travel Backpack', 'CarryOn', 'Water-resistant build, laptop sleeve, and quick-access organizer for college and office commuters.', 1999, 2799, 29, 4.1, 71, 18, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80', 'Campus Pick', 'Cash on delivery available'),
('30000000-0000-0000-0000-000000000006', '20000000-0000-0000-0000-000000000003', 'ChefMate Non-Stick Pan Set', 'ChefMate', 'Three-piece induction-friendly cookware set with durable coating and cool-touch handles.', 3499, 4599, 24, 4.6, 213, 12, 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80', 'Kitchen Favorite', 'Protected delivery included');

INSERT INTO reviews (user_id, product_id, author_name, rating, comment) VALUES
('10000000-0000-0000-0000-000000000002', '30000000-0000-0000-0000-000000000001', 'Meera', 5, 'Battery life and display quality are excellent for the price.'),
('10000000-0000-0000-0000-000000000003', '30000000-0000-0000-0000-000000000001', 'Rohan', 4, 'Camera performs really well in daylight and UI feels smooth.'),
('10000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000002', 'Kavya', 4, 'ANC is strong and the case feels premium.'),
('10000000-0000-0000-0000-000000000002', '30000000-0000-0000-0000-000000000006', 'Aanya', 5, 'Very easy to clean and cooks evenly on induction.');

INSERT INTO user_addresses (user_id, label, line1, line2, city, state, postal_code) VALUES
('10000000-0000-0000-0000-000000000001', 'Home', '12 Palm Residency', 'HSR Layout', 'Bengaluru', 'Karnataka', '560102'),
('10000000-0000-0000-0000-000000000002', 'Apartment', '44 Sunrise Heights', 'Baner', 'Pune', 'Maharashtra', '411045'),
('10000000-0000-0000-0000-000000000003', 'Work', '9 Maple Avenue', 'Salt Lake', 'Kolkata', 'West Bengal', '700091');

INSERT INTO wishlist_items (user_id, product_id) VALUES
('10000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000002'),
('10000000-0000-0000-0000-000000000002', '30000000-0000-0000-0000-000000000001'),
('10000000-0000-0000-0000-000000000002', '30000000-0000-0000-0000-000000000004');
