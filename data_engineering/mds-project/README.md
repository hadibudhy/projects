### **Action Plan**

1. Create a new file named `README.md` inside your `mds-project` folder.
2. Paste the code below into it.
3. Commit and push it to GitHub.

---

```markdown
# Modern Data Stack: Customer Lifetime Value Pipeline

## 1. Project Overview
This project implements an automated ELT pipeline using the **Modern Data Stack (MDS)** to calculate **Customer Lifetime Value (CLV)**. It ingests raw sales data from a cloud data lake, transforms it using **dbt (data build tool)**, and loads it into **Databricks Serverless SQL Warehouse**.

The goal was to replace manual SQL queries with a version-controlled, tested, and modular engineering pipeline.

## 2. Tech Stack & Tools
* **Transformation:** dbt Core (v1.8)
* **Data Warehouse:** Databricks Serverless (Free Edition)
* **Catalog:** Unity Catalog (Workspace)
* **Language:** SQL (Jinja templating), Python 3.11
* **Version Control:** Git / GitHub

## 3. Architecture (Medallion Model)
I designed the pipeline following the industry-standard **Medallion Architecture**:

| Layer | Type | Description |
| :--- | :--- | :--- |
| **Bronze** | Raw | Data ingested directly from source (`raw_customers`, `raw_orders`). |
| **Silver** | Staging | Cleaned, renamed, and type-cast data (1-to-1 transformation). |
| **Gold** | Marts | Aggregated business logic ready for BI dashboards (CLV Calculation). |

## 4. Key Engineering Features

### A. Modular SQL (DRY Principle)
Instead of writing one massive query, I broke transformations into staging models.
* **Staging:** Renamed `id` to `customer_id` and `total` to `order_amount` for clarity.
* **Marts:** Used `{{ ref('stg_customers') }}` to build dependency graphs automatically.

### B. Automated Data Quality Tests
To prevent bad data from reaching the dashboard, I implemented schema tests in `schema.yml`:
* **Uniqueness:** verified `customer_id` is never duplicated.
* **Not Null:** verified primary keys are never empty.
* **CI/CD:** These tests run automatically via `dbt test` before deployment.

### C. Data Lineage
dbt automatically generated the dependency graph, ensuring full traceability from raw source to final metric.

*(Insert screenshot of dbt DAG here if available)*

## 5. The Code

**The Business Logic (Gold Layer):**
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
    SUM(orders.order_amount) as lifetime_value
FROM customers
LEFT JOIN orders ON customers.customer_id = orders.customer_id
GROUP BY 1, 2

```

## 6. How to Run Locally

1. **Clone the repo:**
```bash
git clone [https://github.com/hadibudhy/projects.git](https://github.com/hadibudhy/projects.git)
cd projects/data_engineering/mds-project

```


2. **Set up environment:**
```bash
python -m venv venv
.\venv\Scripts\activate
pip install dbt-databricks

```


3. **Run the pipeline:**
```bash
dbt build

```



```

***

### **Next Step: Push the README**
Run these commands in your terminal to publish this page:

```bash
git add README.md
git commit -m "Add project portfolio documentation"
git push

```
