SELECT
    id as order_id,
    customer_id,
    total as order_amount
FROM {{ source('my_source', 'raw_orders') }}