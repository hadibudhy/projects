WITH customers AS (
    SELECT * FROM {{ ref('stg_customers') }}
),

orders AS (
    SELECT * FROM {{ ref('stg_orders') }}
)

SELECT
    customers.customer_id,
    customers.customer_name,
    SUM(orders.order_amount) as lifetime_value
FROM customers
LEFT JOIN orders ON customers.customer_id = orders.customer_id
GROUP BY 1, 2