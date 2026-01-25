SELECT
    id as customer_id,
    name as customer_name
FROM {{ source('my_source', 'raw_customers') }}