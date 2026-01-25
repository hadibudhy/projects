````md
# Modern Data Stack: Customer Lifetime Value Pipeline

## 1. Project Overview

This project implements an automated ELT pipeline using the Modern Data Stack (MDS) to calculate Customer Lifetime Value (CLV).

It ingests raw sales data from a cloud data lake, transforms it using **dbt (data build tool)**, and loads it into **Databricks Serverless SQL Warehouse**.

The goal is to replace manual SQL queries with a **version-controlled, tested, and modular** data engineering pipeline.

---

## 2. Tech Stack & Tools

- **Transformation**: dbt Core v1.8  
- **Data Warehouse**: Databricks Serverless (Free Edition)  
- **Catalog**: Unity Catalog (Workspace)  
- **Language**: SQL (Jinja templating), Python 3.11  
- **Version Control**: Git, GitHub  

---

## 3. Architecture (Medallion Model)

The pipeline follows the industry-standard **Medallion Architecture**.

| Layer  | Type     | Description |
|------|----------|-------------|
| Bronze | Raw | Data ingested directly from source tables (`raw_customers`, `raw_orders`) |
| Silver | Staging | Cleaned, renamed, and type-cast data with 1-to-1 transformations |
| Gold | Marts | Aggregated business logic ready for BI dashboards (CLV calculation) |

---

## 4. Key Engineering Features

### A. Modular SQL (DRY Principle)

Transformations are split into reusable staging models instead of one large query.

- **Staging models**
  - Renamed `id` → `customer_id`
  - Renamed `total` → `order_amount`
- **Marts**
  - Used `{{ ref('stg_customers') }}` to automatically build dependency graphs

---

### B. Automated Data Quality Tests

Schema tests were added to prevent bad data from reaching downstream dashboards.

Implemented in `schema.yml`:

- **Uniqueness**  
  - Ensures `customer_id` is never duplicated
- **Not Null**  
  - Ensures primary keys are never empty
- **CI/CD**
  - Tests run automatically using `dbt test` before deployment

---

### C. Data Lineage

dbt automatically generates a dependency graph, providing full lineage from raw source tables to the final CLV metric.

---

## 5. The Code

### Business Logic (Gold Layer)

```sql
WITH customers AS (
    SELECT * FROM {{ ref('stg_customers') }}
),

orders AS (
    SELECT * FROM {{ ref('stg_orders') }}
)

SELECT
    customers.customer_id,
    customers.customer_name,
    SUM(orders.order_amount) AS lifetime_value
FROM customers
LEFT JOIN orders
    ON customers.customer_id = orders.customer_id
GROUP BY 1, 2
````

---

## 6. How to Run Locally

### Clone the repository

```bash
git clone https://github.com/hadibudhy/projects.git
cd projects/data_engineering/mds-project
```

### Set up the environment

```bash
python -m venv venv
.\venv\Scripts\activate
pip install dbt-databricks
```

### Run the pipeline

```bash
dbt build
```

```
```
