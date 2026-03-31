import { pool } from "../config/db.js";
import { mockStore } from "../data/mockStore.js";

export async function listCatalog(filters) {
  if (!pool) {
    return mockStore.listProducts(filters);
  }

  const { search = "", category = "", sort = "featured" } = filters;
  const sortSql =
    sort === "price-asc"
      ? "p.price ASC"
      : sort === "price-desc"
        ? "p.price DESC"
        : sort === "rating"
          ? "p.rating DESC"
          : "p.discount_percentage DESC, p.rating DESC";

  const query = `
    SELECT p.*
    FROM products p
    JOIN categories c ON c.id = p.category_id
    WHERE (
      $1 = ''
      OR p.search_vector @@ plainto_tsquery('simple', $1)
      OR similarity(p.name, $1) > 0.2
      OR similarity(p.brand, $1) > 0.2
      OR similarity(p.description, $1) > 0.15
    )
    AND (
      $2 = ''
      OR c.id::text = $2
      OR c.parent_id::text = $2
      OR c.slug = $2
    )
    ORDER BY ${sortSql}
    LIMIT 24
  `;

  const { rows } = await pool.query(query, [search, category]);
  return rows;
}

export async function getCatalogProduct(productId) {
  if (!pool) {
    return mockStore.getProductById(productId);
  }

  const productResult = await pool.query(
    `SELECT p.*, c.name AS category_name
     FROM products p
     JOIN categories c ON c.id = p.category_id
     WHERE p.id = $1`,
    [productId]
  );

  const product = productResult.rows[0];
  if (!product) {
    return null;
  }

  const [reviewResult, relatedResult] = await Promise.all([
    pool.query(
      `SELECT author_name AS author, rating, comment
       FROM reviews
       WHERE product_id = $1
       ORDER BY created_at DESC`,
      [productId]
    ),
    pool.query(
      "SELECT * FROM products WHERE category_id = $1 AND id <> $2 ORDER BY rating DESC LIMIT 3",
      [product.category_id, productId]
    )
  ]);

  return {
    ...product,
    reviews: reviewResult.rows,
    related: relatedResult.rows
  };
}
