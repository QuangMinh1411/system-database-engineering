/* Dữ liệu nguyên bản từ system-database-roadmap-tracker(1).html */
window.ROADMAP_DATA = {
  "QUARTERS": [
    {
      "id": "Q1",
      "label": "Quý 1",
      "title": "SQL Thực chiến & Nền tảng Storage PG",
      "months": [
        "M01",
        "M02",
        "M03"
      ],
      "weeks": "W01–W10",
      "color": "indigo",
      "desc": "Cài đặt PostgreSQL 18, làm chủ DDL/DML, Filtering/NULL, JOIN chống nhân dòng, kiểu dữ liệu chuẩn, GROUP BY/ROLLUP, CTE/Recursive, Window Functions, Views/Transactions & lưu trữ vật lý Page/TOAST.",
      "assessments": [
        {
          "id": "q1_a1",
          "label": "Nạp shop_lab ≥ 500 đơn hàng sạch constraint (W01–W04)"
        },
        {
          "id": "q1_a2",
          "label": "Hoàn thành 25 truy vấn nghiệp vụ: JOIN, GROUP BY, CTE, Window, Views (W05–W09)"
        },
        {
          "id": "q1_a3",
          "label": "Giải thích Page 8KB, ctid, TOAST & hoàn thành test tổng ôn Q1 ≥ 4/5 (W10)"
        }
      ],
      "refs": "PG Docs Ch.1–3.5, 5–9, 13 • Learning SQL 3rd Ed Ch.1–12, 14, 16 • Database Internals Ch.1–2 • Mere Mortals Ch.1",
      "gate": "Gate Q1: Nạp shop_lab ≥ 500 đơn hàng, hoàn thành 25 truy vấn nghiệp vụ (JOIN không nhân dòng, GROUP BY, CTE, Window, Views, Tx) và giải thích sơ đồ page/tuple trên PostgreSQL 18."
    },
    {
      "id": "Q2",
      "label": "Quý 2",
      "title": "Thiết kế CSDL, Chuẩn hóa & Governance",
      "months": [
        "M03",
        "M04",
        "M05"
      ],
      "weeks": "W11–W20",
      "color": "emerald",
      "desc": "Khảo sát nghiệp vụ, Data Dictionary, Business Rules, Crow's Foot EERD ≥ 14 thực thể (DBML), Supertype/Subtype, chuẩn hóa 1NF–3NF/BCNF, Partial/Exclusion constraints, Migrations V1–V4, Governance & ADR.",
      "assessments": [
        {
          "id": "q2_a1",
          "label": "Hồ sơ requirements.md, 20 Business Rules & Data Dictionary v1 (W11–W13)"
        },
        {
          "id": "q2_a2",
          "label": "EERD DBML ≥ 14 thực thể + chứng minh chuẩn hóa 1NF–3NF/BCNF (W14–W16)"
        },
        {
          "id": "q2_a3",
          "label": "Bộ migration V1–V4 chạy sạch + Governance checklist + Design Baseline v1.0 (W17–W20)"
        }
      ],
      "refs": "Database Design for Mere Mortals 4th Ed Ch.3–13 • DBML Docs • PG Docs Ch.5, 8, 22 • SQL Antipatterns Vol.1 (Multi-value, EAV, Polymorphic)",
      "gate": "Gate Q2: Hồ sơ Database Design v1.0 (requirements.md, EERD DBML/Mermaid ≥ 14 thực thể, Data Dictionary, chứng minh 1NF–3NF/BCNF, migration V1–V4 chạy sạch từ DB trống)."
    },
    {
      "id": "Q3",
      "label": "Quý 3",
      "title": "Hiệu năng, MVCC, HA & Hệ thống phân tán dữ liệu",
      "months": [
        "M06",
        "M07",
        "M08"
      ],
      "weeks": "W21–W35",
      "color": "amber",
      "desc": "Seed 1M–5M dòng, EXPLAIN (ANALYZE, BUFFERS), B-Tree/Hash/Composite ESR/Covering/Partial index, Keyset pagination, WAL & PITR, MVCC/Isolation/Deadlock, VACUUM/pg_stat_statements, JSONB/LSM, Replication, Partitioning/Sharding & CAP.",
      "assessments": [
        {
          "id": "q3_a1",
          "label": "Benchmark 1M dòng: giảm ≥ 10× latency p95 & diễn tập PITR thành công (W21–W25)"
        },
        {
          "id": "q3_a2",
          "label": "Tái hiện/chặn Write Skew & Deadlock + báo cáo Phòng khám hiệu suất MP07 (W26–W30)"
        },
        {
          "id": "q3_a3",
          "label": "Dựng Primary–Replica Docker, partition 5M dòng & ma trận CP/AP (W31–W35)"
        }
      ],
      "refs": "Use The Index, Luke! (toàn bộ) • PG Docs Ch.11, 13–14, 20, 25–29, 65 • Database Internals Ch.2–5 • DDIA Ch.2–3, 5–7, 9",
      "gate": "Gate Q3: Bơm 1M–5M dòng vào shop_lab; báo cáo benchmark giảm ≥ 10× latency p95, xử lý deadlock/write skew, diễn tập PITR, Primary–Replica + Partitioning/Sharding plan."
    },
    {
      "id": "Q4",
      "label": "Quý 4",
      "title": "Caching, Streaming, CDC & Kiến trúc Microservices",
      "months": [
        "M09",
        "M10",
        "M11"
      ],
      "weeks": "W36–W46",
      "color": "sky",
      "desc": "Redis Cache-aside/chống 3 thảm họa, Kafka/RabbitMQ/DLQ, Debezium CDC + Outbox, Stream/Batch Reconciliation, DDD Bounded Context, Database-per-Service, OpenAPI/JSON Schema, Saga, Inbox/Idempotency, CQRS/ES, Gateway & Circuit Breaker.",
      "assessments": [
        {
          "id": "q4_a1",
          "label": "Pipeline Redis → PG Outbox → Debezium → Kafka → Stream & Batch đối soát (W36–W39)"
        },
        {
          "id": "q4_a2",
          "label": "Tách catalog_db & order_db độc lập + OpenAPI & JSON Schema Event v1 (W40–W42)"
        },
        {
          "id": "q4_a3",
          "label": "Orchestration Saga bù trừ, Outbox/Inbox, CQRS rebuild & Circuit Breaker (W43–W46)"
        }
      ],
      "refs": "DDIA Ch.8–11 • Redis Docs • Debezium/Kafka Docs • Building Microservices 2nd Ed Ch.1–6, 9, 12 • Microservices.io Patterns",
      "gate": "Gate Q4: Tách Catalog & Order thành 2 DB độc lập, nối qua API contract + Redis cache + Kafka/RabbitMQ + Debezium CDC + Saga bù trừ + CQRS read model + Outbox & Circuit Breaker."
    },
    {
      "id": "Q5",
      "label": "Quý 5",
      "title": "Observability, Security & Capstone Production-Ready",
      "months": [
        "M12",
        "M13",
        "M14"
      ],
      "weeks": "W47–W60",
      "color": "violet",
      "desc": "SLI/SLO, JSON Logging, Prometheus/Grafana, RBAC/RLS Multi-tenant, Capstone PRD/C4/ERD/ADRs, Vertical Slice E2E, Chaos Test & PITR, Load Test k6/pgbench, Capacity Planning 1–3 năm, System Design Doc 10 mục & Phản biện 15 câu.",
      "assessments": [
        {
          "id": "q5_a1",
          "label": "Observability, RBAC/RLS & Design Freeze Capstone MP12 (W47–W51)"
        },
        {
          "id": "q5_a2",
          "label": "Vertical Slice + Async Saga/CQRS + Chaos/PITR + Load Benchmark MP13 (W52–W55)"
        },
        {
          "id": "q5_a3",
          "label": "Capacity Plan, SDD 10 mục, Demo 15p, Q&A 15 câu & tag v5.0-graduation (W56–W60)"
        }
      ],
      "refs": "Building Microservices 2nd Ed Ch.7–8, 10–11, 13 • PG Docs Ch.22, 26, 28 • ADR GitHub • DDIA tổng hợp (Reliability, Scalability, Maintainability)",
      "gate": "Gate Q5: Capstone end-to-end (Vertical Slice + Event/Read Model + Idempotency + RBAC/RLS + Chaos/Backup + k6/pgbench Benchmark + Capacity Plan + Design Doc + 15 câu phản biện)."
    }
  ],
  "MONTHS": [
    {
      "id": "M01",
      "quarter": "Q1",
      "weeks": "W01–W04",
      "title": "SQL Nền tảng & Toàn vẹn Dữ liệu",
      "mp": "MP01: Catalog & Orders SQL Core",
      "deliverables": [
        "Tạo 5 bảng lõi shop_lab đầy đủ PK/FK/CHECK/UNIQUE",
        "Seed 20 danh mục, 100 SP, 50 khách, 200 đơn hàng",
        "12 truy vấn lọc, xử lý NULL & JOIN chống nhân dòng"
      ],
      "refs": "PG Docs Ch.1–2, 5–7 • Learning SQL Ch.1–5, 10 • PG Wiki Don't Do This",
      "dod": "DoD MP01: Tạo 5 bảng (categories, products, customers, orders, order_items) có PK/FK/CHECK/UNIQUE; seed 20 danh mục, 100 SP, 50 khách, 200 đơn; 12 query lọc/NULL/JOIN không nhân dòng."
    },
    {
      "id": "M02",
      "quarter": "Q1",
      "weeks": "W05–W08",
      "title": "Kiểu dữ liệu, Aggregation, CTE & Window",
      "mp": "MP02: Bộ 12 Báo cáo Kinh doanh SQL",
      "deliverables": [
        "Chuẩn hóa NUMERIC/TIMESTAMPTZ & ETL bảng staging sạch",
        "Báo cáo doanh thu, AOV, generate_series & ROLLUP",
        "12 truy vấn CTE/Recursive, Top-3, MoM LAG & phân hạng RFM"
      ],
      "refs": "PG Docs Ch.3.5, 7.2.3, 7.8, 8–9 • Learning SQL Ch.7–9, 11, 16",
      "dod": "DoD MP02: Bộ 12 query báo cáo: doanh thu theo tháng (NUMERIC), Top-3 SP/danh mục, retention/lặp mua, running total, tăng trưởng MoM (LAG), phân hạng VIP (CASE + NTILE)."
    },
    {
      "id": "M03",
      "quarter": "Q1–Q2",
      "weeks": "W09–W12",
      "title": "Views/Tx, PG Internals & Phân tích Yêu cầu",
      "mp": "MP03: Core Views/Tx + Data Dictionary v1",
      "deliverables": [
        "3 Views, Transaction đặt hàng có SAVEPOINT & test ctid/TOAST (W09–W10)",
        "Mission Statement, REQ-01..20 & Conceptual ERD (W11)",
        "14 thực thể lõi, chiến lược PK & Data Dictionary v1 (W12)"
      ],
      "refs": "PG Docs Ch.3.2, 13, 65 • Database Internals Ch.1–2 • Mere Mortals Ch.3–7",
      "dod": "DoD MP03: Views + Transaction đặt hàng cơ bản (W09–W10), kèm đặc tả nghiệp vụ (Mission Statement, 20 Business Rules), Conceptual ERD và Data Dictionary v1 cho shop_lab."
    },
    {
      "id": "M04",
      "quarter": "Q2",
      "weeks": "W13–W16",
      "title": "Business Rules, EERD & Chuẩn hóa",
      "mp": "MP04: EERD ≥ 14 Bảng & Chứng minh 3NF/BCNF",
      "deliverables": [
        "BR-01..15, mở rộng khuyến mãi/hoàn trả & trade-off JSONB vs EAV",
        "Crow's Foot ERD ≥ 14 thực thể bằng DBML & ánh xạ CTI payments",
        "Phân rã bảng Excel phẳng 25 cột lên 1NF–3NF/BCNF"
      ],
      "refs": "Mere Mortals Ch.8–12 • DBML Docs • SQL Antipatterns (Jaywalking, EAV, Polymorphic)",
      "dod": "DoD MP04: EERD ≥ 14 thực thể (promotions, warehouses, shipments, returns), ánh xạ Supertype/Subtype, chuẩn hóa bảng Excel phẳng 25 cột sang 3NF/BCNF kèm chứng minh hết anomaly."
    },
    {
      "id": "M05",
      "quarter": "Q2",
      "weeks": "W17–W20",
      "title": "Constraints, Migrations, Governance & Baseline",
      "mp": "MP05: Hồ sơ Database Design v1.0",
      "deliverables": [
        "Partial Unique, Exclusion btree_gist, Trigger & 10 negative tests",
        "Migrations V1–V4 chạy 1 lệnh + view che PII + soft-delete UNIQUE",
        "Ước tính tăng trưởng 12 tháng, 2 ADR & git tag v2.0-q2"
      ],
      "refs": "PG Docs Ch.5, 8, 22 • Mere Mortals Ch.11, 13 • DBML Docs • ADR GitHub",
      "dod": "DoD MP05: Bộ migration V1__core_tables.sql → V4__governance_fixes.sql chạy sạch trên PG 18; ERD SVG/PNG + tài liệu Governance (naming, soft-delete, audit, PII) + Design Baseline v1.0."
    },
    {
      "id": "M06",
      "quarter": "Q3",
      "weeks": "W21–W25",
      "title": "EXPLAIN, Indexing, Pagination & WAL/PITR",
      "mp": "MP06: Benchmark 1M dòng & Restore Runbook",
      "deliverables": [
        "Seed 1M orders / 3M order_items & đo Baseline Q1–Q5",
        "Tối ưu B-Tree, Composite ESR, INCLUDE, Partial & Keyset Pagination",
        "Diễn tập pg_dump/pg_restore và pg_basebackup + WAL PITR"
      ],
      "refs": "Use The Index, Luke! • PG Docs Ch.11, 14, 26, 29 • Database Internals Ch.2–5",
      "dod": "DoD MP06: Seed 1M dòng orders & 3M order_items; benchmark EXPLAIN (ANALYZE, BUFFERS) trước/sau composite index & keyset pagination; diễn tập pg_dump và pg_basebackup + WAL PITR."
    },
    {
      "id": "M07",
      "quarter": "Q3",
      "weeks": "W26–W30",
      "title": "MVCC, Concurrency, VACUUM & Performance Clinic",
      "mp": "MP07: Báo cáo Phòng khám Hiệu suất",
      "deliverables": [
        "Lab 2 phiên tái hiện/sửa Lost Update, Write Skew & Deadlock",
        "Test 20 kết nối tranh mua 5 SP cuối + SKIP LOCKED queue",
        "5 bệnh án hiệu suất (Before/After p50/p95/p99) & V5–V6 migrations"
      ],
      "refs": "PG Docs Ch.13, 14, 20, 25, 28 • DDIA Ch.7 • Use The Index, Luke! (Sorting, Clustering)",
      "dod": "DoD MP07: Tái hiện & xử lý Write Skew/Deadlock trên 2 phiên psql; dùng pg_stat_statements trích Top 5 slow queries, lập hồ sơ Phòng khám Hiệu suất (Before/After p50/p95)."
    },
    {
      "id": "M08",
      "quarter": "Q3",
      "weeks": "W31–W35",
      "title": "JSONB, LSM-Tree, Replication, Partition & CAP",
      "mp": "MP08: Distributed Data Lab & v3.0-q3",
      "deliverables": [
        "Benchmark JSONB GIN (300k SP) & mini Bitcask LSM bằng Python",
        "Primary + Read Replica Docker Compose & diễn tập promote",
        "Partition events 5M dòng theo tháng, Sharding plan & bảng CP/AP"
      ],
      "refs": "DDIA Ch.2–3, 5–6, 9 • PG Docs Ch.5.12 (Partitioning) & Ch.27 (HA/Replication)",
      "dod": "DoD MP08: Benchmark JSONB vs quan hệ (300k SP); dựng Primary + Read Replica qua Docker Compose; partition events 5M dòng theo tháng; thiết kế Shard key & bảng phân tích CP/AP."
    },
    {
      "id": "M09",
      "quarter": "Q4",
      "weeks": "W36–W39",
      "title": "Redis Caching, Kafka, Debezium CDC & Streaming",
      "mp": "MP09: Data Pipeline E2E + Reconciliation",
      "deliverables": [
        "Redis Cache-aside (TTL+jitter), Rate Limiter & vá 3 thảm họa cache",
        "Kafka/RabbitMQ consumer idempotent, backoff retry & DLQ",
        "Debezium CDC từ outbox_events → Stream 1m + Nightly Batch đối soát"
      ],
      "refs": "DDIA Ch.8, 10–11 • Redis Docs • Debezium/Kafka Docs",
      "dod": "DoD MP09: Pipeline Redis Cache-aside (TTL + jitter) → PG orders + outbox_events → Debezium CDC → Kafka/RabbitMQ → consumer cập nhật read model + DLQ & job đối soát batch cuối ngày."
    },
    {
      "id": "M10",
      "quarter": "Q4",
      "weeks": "W40–W42",
      "title": "DDD Boundaries, DB-per-Service & Contracts",
      "mp": "MP10: Tách Catalog & Order Microservices",
      "deliverables": [
        "Event Storming, 5 Bounded Contexts & bảng table ownership",
        "Tách vật lý catalog_db & order_db (zero cross-DB FK/JOIN) + snapshot giá",
        "Đặc tả OpenAPI YAML, JSON Schema Event v1 & backward compat test"
      ],
      "refs": "Building Microservices 2nd Ed Ch.1–5 • Microservices.io (Database-per-service)",
      "dod": "DoD MP10: Tách thành catalog_db và order_db độc lập, xóa bỏ mọi cross-DB JOIN/FK; đặc tả OpenAPI YAML + JSON Schema event v1; lưu snapshot giá sản phẩm khi tạo đơn."
    },
    {
      "id": "M11",
      "quarter": "Q4",
      "weeks": "W43–W46",
      "title": "Saga, Outbox/Inbox, CQRS/ES & Resilience",
      "mp": "MP11: Microservices Resilience Stack",
      "deliverables": [
        "Orchestration Saga 3 service có bù trừ & 5 test case pass",
        "Outbox Relay (SKIP LOCKED), Inbox dedup & API Idempotency-Key",
        "CQRS Read Model rebuildable, API Gateway & Circuit Breaker"
      ],
      "refs": "Building Microservices 2nd Ed Ch.4–6, 9–10, 12 • Microservices.io (Saga, CQRS, Outbox, ES)",
      "dod": "DoD MP11: Orchestration Saga (Reserve → Charge → Confirm) có giao dịch bù trừ; bảng outbox_events atomic; CQRS read model rebuildable; API Gateway + timeout/retry/circuit breaker."
    },
    {
      "id": "M12",
      "quarter": "Q5",
      "weeks": "W47–W51",
      "title": "Observability, Security & Capstone Design Freeze",
      "mp": "MP12: Capstone Design Baseline & Infra",
      "deliverables": [
        "SLI/SLO, JSON logging, Prometheus/Grafana & Role/RLS multi-tenant",
        "PRD (FR/NFR định lượng), C4 Level 1–2, 3 Sequence Diagrams & 3 ADRs",
        "ERD DBML 15–22 bảng, OpenAPI, Event Schemas & Migration V1"
      ],
      "refs": "Building Microservices 2nd Ed Ch.7–8, 11, 13 • PG Docs Ch.22 • ADR GitHub • DBML Docs",
      "dod": "DoD MP12: Docker Compose chuẩn bảo mật (RBAC, RLS, env secrets); tài liệu Capstone PRD (FR/NFR định lượng), C4 Level 1–2, ERD/DBML 15–22 bảng và 3 bản ADR kiến trúc đầu tiên."
    },
    {
      "id": "M13",
      "quarter": "Q5",
      "weeks": "W52–W55",
      "title": "Capstone Build, Async, Chaos & Load Benchmark",
      "mp": "MP13: Working Slice + Chaos + k6 Report",
      "deliverables": [
        "Vertical Slice E2E (Docker 1 lệnh) + Idempotency + 0 oversell",
        "Outbox/CQRS/Saga async E2E tests (6/6 pass) & job đối soát diff = 0",
        "Chaos Test (Redis/Kafka/Payment), PITR Capstone & Load Test Before/After"
      ],
      "refs": "Microservices.io • Debezium Docs • PG Docs Ch.14, 22, 26, 28 • Use The Index, Luke!",
      "dod": "DoD MP13: Vertical Slice chạy end-to-end + Event/Read Model + Idempotency-Key; Chaos test (dừng Redis/Payment) + diễn tập PITR + load benchmark 1M–2M dòng (k6/pgbench Before/After)."
    },
    {
      "id": "M14",
      "quarter": "Q5",
      "weeks": "W56–W60",
      "title": "Capacity Plan, SDD, Defense & Graduation",
      "mp": "MP14: Hồ sơ Tốt nghiệp & v5.0-graduation",
      "deliverables": [
        "Capacity Planning 1–3 năm (Storage, RAM, IOPS, 4 Phase triggers)",
        "System Design Document 10 mục, README Portfolio & Clean-Room Audit",
        "Demo 15 phút, Q&A phản biện 15 câu, Retrospective & release tag"
      ],
      "refs": "DDIA tổng hợp • Building Microservices 2nd Ed Ch.13 • ADR GitHub",
      "dod": "DoD MP14: Bảng Capacity Planning 1–3 năm (QPS, storage, RAM, IOPS), System Design Document 10 mục, demo 15 phút, phản biện 15 câu kiến trúc và release git tag v5.0-graduation."
    }
  ],
  "WEEKS_META": [
    {
      "w": 1,
      "m": "M01",
      "q": "Q1",
      "title": "Môi trường PostgreSQL 18 & Kiến trúc RDBMS",
      "stack": "PostgreSQL 18",
      "ref": "PostgreSQL Official Docs — Ch. 1 & 2 (Getting Started & SQL)"
    },
    {
      "w": 2,
      "m": "M01",
      "q": "Q1",
      "title": "DDL, Ràng buộc toàn vẹn & DML cơ bản",
      "stack": "PG DDL/DML",
      "ref": "PostgreSQL Official Docs — Ch. 5 & 6 (DDL, Constraints & DML)"
    },
    {
      "w": 3,
      "m": "M01",
      "q": "Q1",
      "title": "SELECT, Filtering, NULL & Logic 3 giá trị",
      "stack": "SQL Querying",
      "ref": "PostgreSQL Official Docs — Ch. 7.1–7.3 (Select Lists & WHERE)"
    },
    {
      "w": 4,
      "m": "M01",
      "q": "Q1",
      "title": "JOIN đa bảng, Self-Join & Anti-Join (MP01)",
      "stack": "SQL Joins",
      "ref": "PostgreSQL Official Docs — Ch. 7.2 (Table Expressions & JOINs)"
    },
    {
      "w": 5,
      "m": "M02",
      "q": "Q1",
      "title": "Kiểu dữ liệu chuẩn, Chuỗi & Múi giờ",
      "stack": "PG Data Types",
      "ref": "PostgreSQL Official Docs — Ch. 8 (Data Types)"
    },
    {
      "w": 6,
      "m": "M02",
      "q": "Q1",
      "title": "GROUP BY, HAVING, FILTER & ROLLUP/CUBE",
      "stack": "SQL Aggregation",
      "ref": "PostgreSQL Official Docs — Ch. 7.2.3 (GROUP BY, HAVING, Grouping Sets)"
    },
    {
      "w": 7,
      "m": "M02",
      "q": "Q1",
      "title": "Subquery, EXISTS, CTE & Recursive CTE",
      "stack": "SQL CTE",
      "ref": "PostgreSQL Official Docs — Ch. 7.8 (WITH Queries / CTE)"
    },
    {
      "w": 8,
      "m": "M02",
      "q": "Q1",
      "title": "Window Functions & Phân tích RFM (MP02)",
      "stack": "SQL Window",
      "ref": "PostgreSQL Official Docs — Ch. 3.5 & 9.22 (Window Functions)"
    },
    {
      "w": 9,
      "m": "M03",
      "q": "Q1",
      "title": "Views, Transactions, SAVEPOINT & PL/pgSQL",
      "stack": "PG Transactions",
      "ref": "PostgreSQL Official Docs — Ch. 3.2 & 13.1–13.2 (Views & Transactions)"
    },
    {
      "w": 10,
      "m": "M03",
      "q": "Q1",
      "title": "Lưu trữ vật lý: Page 8KB, ctid, TOAST & Gate Q1",
      "stack": "PG Internals",
      "ref": "Database Internals (Alex Petrov) — Part I, Ch. 1–2 (Introduction & Storage)"
    },
    {
      "w": 11,
      "m": "M03",
      "q": "Q2",
      "title": "Khảo sát Yêu cầu, Mission & Conceptual ERD",
      "stack": "DB Design",
      "ref": "Database Design for Mere Mortals 4th Ed — Ch. 4 & 5 (Design Process & Mission)"
    },
    {
      "w": 12,
      "m": "M03",
      "q": "Q2",
      "title": "Thực thể, Khóa & Data Dictionary v1 (MP03)",
      "stack": "Data Dictionary",
      "ref": "Database Design for Mere Mortals 4th Ed — Ch. 3, 6 & 7 (Terminology & Fields)"
    },
    {
      "w": 13,
      "m": "M04",
      "q": "Q2",
      "title": "Business Rules mở rộng & Trade-off JSONB vs EAV",
      "stack": "Modeling",
      "ref": "Database Design for Mere Mortals 4th Ed — Ch. 11 (Business Rules)"
    },
    {
      "w": 14,
      "m": "M04",
      "q": "Q2",
      "title": "Crow's Foot ERD ≥ 14 bảng với DBML",
      "stack": "DBML / ERD",
      "ref": "Database Design for Mere Mortals 4th Ed — Ch. 10 (Table Relationships)"
    },
    {
      "w": 15,
      "m": "M04",
      "q": "Q2",
      "title": "Supertype/Subtype (CTI/STI) & Chống Polymorphic FK",
      "stack": "EERD Mapping",
      "ref": "Database Design for Mere Mortals 4th Ed — Ch. 10 (Subset Tables)"
    },
    {
      "w": 16,
      "m": "M04",
      "q": "Q2",
      "title": "Chuẩn hóa 1NF–3NF/BCNF & Chứng minh (MP04)",
      "stack": "Normalization",
      "ref": "Database Design for Mere Mortals 4th Ed — Ch. 12 (Normalization)"
    },
    {
      "w": 17,
      "m": "M05",
      "q": "Q2",
      "title": "Partial Unique, Exclusion btree_gist & Trigger",
      "stack": "PG Constraints",
      "ref": "Database Design for Mere Mortals 4th Ed — Ch. 11 & 13 (Business Rules & Integrity)"
    },
    {
      "w": 18,
      "m": "M05",
      "q": "Q2",
      "title": "Physical Design, Migrations V1–V3 & Expand-Contract",
      "stack": "Migrations",
      "ref": "PostgreSQL Official Docs — Ch. 5.6 (Modifying Tables / ALTER TABLE)"
    },
    {
      "w": 19,
      "m": "M05",
      "q": "Q2",
      "title": "Data Governance, Soft-Delete, PII & V4 Fixes",
      "stack": "Governance",
      "ref": "Database Design for Mere Mortals 4th Ed — Ch. 13 (Reviewing Data Integrity)"
    },
    {
      "w": 20,
      "m": "M05",
      "q": "Q2",
      "title": "Hồ sơ Design Baseline v1.0, ADR & Gate Q2 (MP05)",
      "stack": "ADR / Docs",
      "ref": "ADR GitHub — Architecture Decision Records Guide"
    },
    {
      "w": 21,
      "m": "M06",
      "q": "Q3",
      "title": "Seed 1M dòng, EXPLAIN ANALYZE & pgbench Baseline",
      "stack": "EXPLAIN",
      "ref": "PostgreSQL Official Docs — Ch. 14 (Using EXPLAIN)"
    },
    {
      "w": 22,
      "m": "M06",
      "q": "Q3",
      "title": "B-Tree vs Hash Index, Scan Types & Write Amp",
      "stack": "Index Internals",
      "ref": "Database Internals (Alex Petrov) — Ch. 2–4 (B-Tree, Page Split)"
    },
    {
      "w": 23,
      "m": "M06",
      "q": "Q3",
      "title": "Composite ESR, Covering INCLUDE, Partial & SARGable",
      "stack": "Index Tuning",
      "ref": "Use The Index, Luke! — The Where Clause (Equality, Range, Functions)"
    },
    {
      "w": 24,
      "m": "M06",
      "q": "Q3",
      "title": "Join Algorithms, FK Indexes & Keyset Pagination",
      "stack": "Query Tuning",
      "ref": "Use The Index, Luke! — Join, Sorting/Grouping & Partial Results"
    },
    {
      "w": 25,
      "m": "M06",
      "q": "Q3",
      "title": "WAL, Checkpoint, pg_dump & Diễn tập PITR (MP06)",
      "stack": "Backup / PITR",
      "ref": "Database Internals (Alex Petrov) — Ch. 5 (Transaction Processing & Recovery)"
    },
    {
      "w": 26,
      "m": "M07",
      "q": "Q3",
      "title": "MVCC, 4 mức Isolation & Tái hiện Write Skew",
      "stack": "MVCC / ANSI",
      "ref": "DDIA (Martin Kleppmann) — Ch. 7 (Transactions & Isolation Levels)"
    },
    {
      "w": 27,
      "m": "M07",
      "q": "Q3",
      "title": "Locking, Deadlock, Optimistic Lock & SKIP LOCKED",
      "stack": "Concurrency",
      "ref": "PostgreSQL Official Docs — Ch. 13.3 (Explicit Locking & Deadlocks)"
    },
    {
      "w": 28,
      "m": "M07",
      "q": "Q3",
      "title": "Planner Stats, pg_stat_statements & VACUUM Bloat",
      "stack": "Autovacuum",
      "ref": "PostgreSQL Official Docs — Ch. 14.2 & 25 (Planner Statistics & Vacuuming)"
    },
    {
      "w": 29,
      "m": "M07",
      "q": "Q3",
      "title": "Phòng khám Hiệu suất: N+1, Pooling & Index thừa",
      "stack": "Profiling",
      "ref": "Use The Index, Luke! — Clustering & Partial Results"
    },
    {
      "w": 30,
      "m": "M07",
      "q": "Q3",
      "title": "Tinh chỉnh PG SSD, MatView & Báo cáo MP07",
      "stack": "PG Config",
      "ref": "PostgreSQL Official Docs — Ch. 20.4 (Resource Consumption)"
    },
    {
      "w": 31,
      "m": "M08",
      "q": "Q3",
      "title": "NoSQL/Polyglot, JSONB GIN & ltree",
      "stack": "Polyglot / GIN",
      "ref": "DDIA (Martin Kleppmann) — Ch. 2 (Data Models & Query Languages)"
    },
    {
      "w": 32,
      "m": "M08",
      "q": "Q3",
      "title": "LSM-Tree, Bloom Filter & Tự viết mini Bitcask",
      "stack": "Storage Engine",
      "ref": "DDIA — Ch. 3 (Storage & Retrieval: LSM-Tree vs B-Tree)"
    },
    {
      "w": 33,
      "m": "M08",
      "q": "Q3",
      "title": "Streaming Replication, Lag & Diễn tập Failover",
      "stack": "Replication",
      "ref": "DDIA — Ch. 5 (Replication: Leader-Follower, Lag & Failover)"
    },
    {
      "w": 34,
      "m": "M08",
      "q": "Q3",
      "title": "Table Partitioning 5M dòng & Thiết kế Sharding",
      "stack": "Partitioning",
      "ref": "DDIA — Ch. 6 (Partitioning / Sharding & Hot Spots)"
    },
    {
      "w": 35,
      "m": "M08",
      "q": "Q3",
      "title": "CAP, PACELC, Quorum & Gate Q3 (MP08)",
      "stack": "Distributed",
      "ref": "DDIA — Ch. 9 (Consistency & Consensus: Linearizability, CAP, Quorum)"
    },
    {
      "w": 36,
      "m": "M09",
      "q": "Q4",
      "title": "Redis Cache-Aside, Rate Limit & 3 Thảm họa Cache",
      "stack": "Redis",
      "ref": "Redis Official Documentation — Data Types & Eviction Policies"
    },
    {
      "w": 37,
      "m": "M09",
      "q": "Q4",
      "title": "Kafka/RabbitMQ, Consumer Group, Idempotent & DLQ",
      "stack": "Kafka / MQ",
      "ref": "DDIA — Ch. 11 (Stream Processing, Logs, Partitioned Brokers)"
    },
    {
      "w": 38,
      "m": "M09",
      "q": "Q4",
      "title": "Dual-Write, WAL Logical & Debezium CDC Outbox",
      "stack": "Debezium CDC",
      "ref": "Debezium Documentation — PostgreSQL Connector & Outbox Pattern"
    },
    {
      "w": 39,
      "m": "M09",
      "q": "Q4",
      "title": "Stream Windowing, Late Event & Đối soát Batch (MP09)",
      "stack": "Streaming",
      "ref": "DDIA — Ch. 10 (Batch Processing & Dataflow)"
    },
    {
      "w": 40,
      "m": "M10",
      "q": "Q4",
      "title": "DDD Event Storming & 5 Bounded Contexts",
      "stack": "DDD / Context",
      "ref": "Building Microservices 2nd Ed (Sam Newman) — Ch. 1–2 (What & How to Model)"
    },
    {
      "w": 41,
      "m": "M10",
      "q": "Q4",
      "title": "Database-per-Service & Snapshot bất biến",
      "stack": "Microservices",
      "ref": "Building Microservices 2nd Ed — Ch. 5 (Splitting the Monolith / Data)"
    },
    {
      "w": 42,
      "m": "M10",
      "q": "Q4",
      "title": "OpenAPI, JSON Schema Event v1 & Compat (MP10)",
      "stack": "Contracts",
      "ref": "Building Microservices 2nd Ed — Ch. 4 (Microservice Communication Styles)"
    },
    {
      "w": 43,
      "m": "M11",
      "q": "Q4",
      "title": "Orchestration Saga, Bù trừ & State Machine",
      "stack": "Saga Pattern",
      "ref": "Building Microservices 2nd Ed — Ch. 5 & 6 (Distributed Transactions & Sagas)"
    },
    {
      "w": 44,
      "m": "M11",
      "q": "Q4",
      "title": "Transactional Outbox, Inbox & Idempotency-Key",
      "stack": "Outbox / Inbox",
      "ref": "Microservices.io — Transactional Outbox Pattern"
    },
    {
      "w": 45,
      "m": "M11",
      "q": "Q4",
      "title": "CQRS Read Model Rebuild & Event Sourcing Ledger",
      "stack": "CQRS / ES",
      "ref": "Microservices.io — CQRS & Event Sourcing Patterns"
    },
    {
      "w": 46,
      "m": "M11",
      "q": "Q4",
      "title": "API Gateway, Timeout, Retry & Circuit Breaker (MP11)",
      "stack": "Resiliency",
      "ref": "Building Microservices 2nd Ed — Ch. 9, 10 & 12 (Testing, Resiliency & Gateway)"
    },
    {
      "w": 47,
      "m": "M12",
      "q": "Q5",
      "title": "Observability, SLI/SLO, Prometheus & Grafana",
      "stack": "Observability",
      "ref": "Building Microservices 2nd Ed — Ch. 10 (Observability: Logs, Metrics, Traces)"
    },
    {
      "w": 48,
      "m": "M12",
      "q": "Q5",
      "title": "RBAC, Row-Level Security (RLS) & Audit Trail",
      "stack": "Security / RLS",
      "ref": "Building Microservices 2nd Ed — Ch. 11 (Security & Least Privilege)"
    },
    {
      "w": 49,
      "m": "M12",
      "q": "Q5",
      "title": "Capstone PRD: FR, NFR định lượng & Sizing",
      "stack": "Capstone PRD",
      "ref": "Building Microservices 2nd Ed — Ch. 13 (Bringing It All Together)"
    },
    {
      "w": 50,
      "m": "M12",
      "q": "Q5",
      "title": "Kiến trúc C4 L1–L2, Sequence Diagrams & 3 ADRs",
      "stack": "C4 / ADR",
      "ref": "C4 Model Official Guide — Context & Container Diagrams"
    },
    {
      "w": 51,
      "m": "M12",
      "q": "Q5",
      "title": "Capstone ERD DBML, OpenAPI & Design Freeze (MP12)",
      "stack": "DBML / Freeze",
      "ref": "DBML Official Documentation — Complete Reference"
    },
    {
      "w": 52,
      "m": "M13",
      "q": "Q5",
      "title": "Xây Vertical Slice Capstone E2E (Docker 1 lệnh)",
      "stack": "Vertical Slice",
      "ref": "PostgreSQL Official Docs — Ch. 13 (Transactions & Locking)"
    },
    {
      "w": 53,
      "m": "M13",
      "q": "Q5",
      "title": "Tích hợp Outbox, Saga, CQRS & Async Tests",
      "stack": "E2E Async",
      "ref": "Debezium Official Docs — Outbox Event Router"
    },
    {
      "w": 54,
      "m": "M13",
      "q": "Q5",
      "title": "Hardening RLS, Chaos Test & Diễn tập PITR",
      "stack": "Chaos / Ops",
      "ref": "PostgreSQL Official Docs — Ch. 22, 26 & 28 (Security, Backup, Monitoring)"
    },
    {
      "w": 55,
      "m": "M13",
      "q": "Q5",
      "title": "Load Test k6/pgbench, Spike & Tuning (MP13)",
      "stack": "Benchmark k6",
      "ref": "Grafana k6 Documentation — Load Testing Guide"
    },
    {
      "w": 56,
      "m": "M14",
      "q": "Q5",
      "title": "Capacity Planning 1–3 năm & Tiered Retention",
      "stack": "Capacity Plan",
      "ref": "DDIA — Ch. 1 (Scalability, Load Parameters & Headroom)"
    },
    {
      "w": 57,
      "m": "M14",
      "q": "Q5",
      "title": "System Design Document 10 mục & README Portfolio",
      "stack": "SDD / Docs",
      "ref": "ADR GitHub — Documentation Templates"
    },
    {
      "w": 58,
      "m": "M14",
      "q": "Q5",
      "title": "Phản biện 15 câu kiến trúc & Diễn tập Demo 15p",
      "stack": "Q&A / Defense",
      "ref": "DDIA — Ôn tập các chương 3, 5, 6, 7, 8, 9, 11"
    },
    {
      "w": 59,
      "m": "M14",
      "q": "Q5",
      "title": "Clean-Room Audit, Post-mortem & RC (MP14)",
      "stack": "Audit / RC",
      "ref": "System Design Document W57 & Capstone Repo Checklist"
    },
    {
      "w": 60,
      "m": "M14",
      "q": "Q5",
      "title": "Release v5.0-graduation, Rubric & Tốt nghiệp 🎉",
      "stack": "Graduation",
      "ref": "DDIA — Tổng kết & định hướng đọc nâng cao (Papers / Production Ops)"
    }
  ],
  "READING_CATALOG": {
    "pg_tutorial": {
      "title": "PostgreSQL Docs — Ch. 1–2 (SQL Tutorial)",
      "url": "https://www.postgresql.org/docs/current/tutorial.html"
    },
    "pg_ddl": {
      "title": "PostgreSQL Docs — Ch. 5–6 (DDL & DML)",
      "url": "https://www.postgresql.org/docs/current/ddl.html"
    },
    "pg_dont": {
      "title": "PostgreSQL Wiki — Don't Do This",
      "url": "https://wiki.postgresql.org/wiki/Don%27t_Do_This"
    },
    "pg_queries": {
      "title": "PostgreSQL Docs — Ch. 7 (Queries & CTE)",
      "url": "https://www.postgresql.org/docs/current/queries.html"
    },
    "pg_window": {
      "title": "PostgreSQL Docs — Window Functions",
      "url": "https://www.postgresql.org/docs/current/tutorial-window.html"
    },
    "pg_mvcc": {
      "title": "PostgreSQL Docs — Ch. 13 (MVCC & Transactions)",
      "url": "https://www.postgresql.org/docs/current/mvcc.html"
    },
    "pg_storage": {
      "title": "PostgreSQL Docs — Ch. 65 (Physical Storage)",
      "url": "https://www.postgresql.org/docs/current/storage.html"
    },
    "pg_explain": {
      "title": "PostgreSQL Docs — Ch. 14 (Using EXPLAIN)",
      "url": "https://www.postgresql.org/docs/current/using-explain.html"
    },
    "pg_indexes": {
      "title": "PostgreSQL Docs — Ch. 11 (Indexes)",
      "url": "https://www.postgresql.org/docs/current/indexes-types.html"
    },
    "pg_backup": {
      "title": "PostgreSQL Docs — Ch. 26 & 29 (Backup & WAL)",
      "url": "https://www.postgresql.org/docs/current/backup.html"
    },
    "utl": {
      "title": "Use The Index, Luke! (SQL Indexing Guide)",
      "url": "https://use-the-index-luke.com/"
    },
    "ddia": {
      "title": "Designing Data-Intensive Applications (Kleppmann)",
      "url": "https://dataintensive.net/"
    },
    "dbml": {
      "title": "DBML Official Documentation",
      "url": "https://dbml.dbdiagram.io/docs/"
    },
    "micro": {
      "title": "Microservices.io Patterns (Saga, Outbox, CQRS)",
      "url": "https://microservices.io/patterns/"
    },
    "adr": {
      "title": "ADR GitHub — Architecture Decision Records",
      "url": "https://adr.github.io/"
    }
  },
  "WEEKLY_DETAILS": {
    "1": {
      "readings": [
        [
          "PostgreSQL Official Docs — Ch. 1 & 2 (Getting Started & SQL)",
          "https://www.postgresql.org/docs/current/tutorial.html"
        ],
        [
          "Learning SQL 3rd Ed (Alan Beaulieu) — Ch. 1 (A Little Background)",
          "https://www.oreilly.com/library/view/learning-sql-3rd/9781492057604/"
        ],
        [
          "Database Design for Mere Mortals 4th Ed — Ch. 1 (The Relational Database)",
          ""
        ]
      ],
      "codeHint": "-- W01: Kiểm tra môi trường PostgreSQL 18 & khởi tạo shop_lab\nSELECT version();\nSHOW server_encoding;\nSHOW timezone;\n\nCREATE DATABASE shop_lab;\n\\c shop_lab\nCREATE SCHEMA IF NOT EXISTS core;\nSELECT table_schema, table_name\nFROM information_schema.tables\nWHERE table_schema = 'core';",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Cài đặt & kiểm tra PostgreSQL 18",
          "objective": "Thiết lập môi trường PostgreSQL 18 chuẩn và nắm cấu trúc Cluster → Database → Schema → Table.",
          "exercise": "1) Cài/kiểm tra PostgreSQL 18 và DataGrip/VS Code.\n2) Chạy SELECT version(); SHOW timezone; \\l; \\du trên psql.\nDoD: Kết nối thành công từ cả CLI psql lẫn DataGrip."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Tạo database shop_lab và schema core",
          "objective": "Tách biệt không gian đối tượng CSDL sạch sẽ bằng database và schema riêng.",
          "exercise": "1) Chạy CREATE DATABASE shop_lab; và tạo schema core.\n2) Truy vấn information_schema.tables và pg_namespace để xác minh.\nDoD: shop_lab và core tồn tại, hiển thị trong DataGrip."
        },
        {
          "title": "Thực hành chuyên sâu 1: Vòng đời thực thi 1 câu SQL",
          "objective": "Hiểu chính xác các tầng xử lý truy vấn bên trong PostgreSQL.",
          "exercise": "1) Vẽ sơ đồ luồng: Client → Connection → Parser → Rewriter → Planner → Executor → Storage.\n2) Ghi chú ngắn 1–2 dòng vai trò từng tầng vào w01/query_lifecycle.md.\nDoD: Tự trình bày được tầng nào chọn index và tầng nào đọc page."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Phân biệt OLTP vs OLAP",
          "objective": "Nhận diện đúng bản chất workload giao dịch vs phân tích để chọn thiết kế phù hợp.",
          "exercise": "1) Lập bảng so sánh 5 tác vụ thực tế: tạo đơn, trừ tồn kho, doanh thu quý, log sự kiện, gợi ý SP.\n2) Nêu rõ tiêu chí đọc/ghi, độ trễ mục tiêu và mức chuẩn hóa.\nDoD: Bảng đủ 5 tác vụ, phân loại chính xác OLTP/OLAP."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Đọc & chẩn đoán thông báo lỗi psql",
          "objective": "Làm quen với cách PostgreSQL báo lỗi cú pháp, quyền và đối tượng không tồn tại.",
          "exercise": "1) Chủ động tạo 3 lỗi: sai cú pháp SQL, truy cập bảng không có quyền/chưa tạo, kết nối sai tên database.\n2) Lưu log lỗi và cách khắc phục tương ứng vào w01/error_log.md.\nDoD: Xử lý được cả 3 loại lỗi không cần tra lại."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Khởi tạo repo Git & Docker Compose PG 18",
          "objective": "Đóng gói môi trường thực hành tái lập được bằng 1 lệnh cho toàn lộ trình.",
          "exercise": "1) Tạo repo Git sys-db-roadmap-lab và thư mục w01/.\n2) Viết docker-compose.yml chạy PostgreSQL 18 (volume bền vững, env mẫu) và README.md hướng dẫn kết nối.\nDoD: Commit sạch, chạy docker compose up kết nối tốt."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Rà soát kiến trúc RDBMS cơ bản",
          "objective": "Củng cố kiến thức tuần W01 và sẵn sàng sang DDL/DML tuần W02.",
          "exercise": "1) Tự giải thích khác biệt giữa Cluster, Database, Schema, Table không nhìn tài liệu.\n2) Xác minh kết nối ổn định ở cả CLI lẫn IDE.\nDoD: Trả lời trôi chảy trong dưới 3 phút."
        }
      ]
    },
    "2": {
      "readings": [
        [
          "PostgreSQL Official Docs — Ch. 5 & 6 (DDL, Constraints & DML)",
          "https://www.postgresql.org/docs/current/ddl.html"
        ],
        [
          "PostgreSQL Wiki — Don't Do This (Schema Best Practices)",
          "https://wiki.postgresql.org/wiki/Don%27t_Do_This"
        ],
        [
          "Learning SQL 3rd Ed — Ch. 2 (Creating and Populating a Database)",
          "https://www.oreilly.com/library/view/learning-sql-3rd/9781492057604/"
        ]
      ],
      "codeHint": "-- W02: DDL cốt lõi shop_lab (dùng BIGINT IDENTITY, NUMERIC, TIMESTAMPTZ)\nCREATE TABLE core.categories (\n  category_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  name TEXT NOT NULL UNIQUE,\n  parent_id BIGINT REFERENCES core.categories(category_id) ON DELETE RESTRICT\n);\n\nCREATE TABLE core.products (\n  product_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  category_id BIGINT NOT NULL REFERENCES core.categories(category_id) ON DELETE RESTRICT,\n  sku TEXT NOT NULL UNIQUE,\n  product_name TEXT NOT NULL,\n  price NUMERIC(14,2) NOT NULL CHECK (price > 0),\n  stock INT NOT NULL DEFAULT 0 CHECK (stock >= 0),\n  is_active BOOLEAN NOT NULL DEFAULT TRUE,\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Ràng buộc toàn vẹn PK, FK, UNIQUE, CHECK",
          "objective": "Nắm rõ cách RDBMS bảo vệ tính đúng đắn dữ liệu ngay từ tầng bảng.",
          "exercise": "1) Đọc PG Docs Ch.5.4 (Constraints).\n2) Lập bảng phân biệt hành vi ON DELETE RESTRICT, CASCADE, SET NULL khi xóa dòng cha.\nDoD: Nêu đúng tình huống nên/không nên dùng CASCADE."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Tạo 5 bảng lõi shop_lab",
          "objective": "Thiết kế DDL sạch dùng kiểu dữ liệu chuẩn theo PG Wiki.",
          "exercise": "1) Viết DDL tạo categories, products, customers, orders, order_items dùng BIGINT GENERATED ALWAYS AS IDENTITY.\n2) Gắn đầy đủ NOT NULL, UNIQUE(email/sku), CHECK(price > 0, qty > 0).\nDoD: Chạy script tạo 5 bảng sạch không warning."
        },
        {
          "title": "Thực hành chuyên sâu 1: DML cơ bản với INSERT/UPDATE/RETURNING",
          "objective": "Thành thạo nạp dữ liệu đa dòng và kiểm tra dòng bị ảnh hưởng.",
          "exercise": "1) Chèn dữ liệu mẫu đa dòng bằng INSERT ... VALUES (...) RETURNING *.\n2) Thực hiện UPDATE đổi giá/trạng thái có điều kiện WHERE và kiểm chứng lại bằng SELECT.\nDoD: Mỗi bảng có ≥ 5 dòng mẫu hợp lệ."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Kiểm thử 4 ca vi phạm constraint",
          "objective": "Xác nhận tầng DB thực sự chặn được dữ liệu sai trước khi đến ứng dụng.",
          "exercise": "1) Thử chèn: (a) trùng email, (b) giá âm, (c) xóa category còn product, (d) sai status đơn hàng.\n2) Ghi lại mã lỗi SQLSTATE (ví dụ 23505, 23503, 23514).\nDoD: Cả 4 ca đều bị chặn đúng mong đợi."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: DELETE an toàn & tránh kiểu lỗi thời",
          "objective": "Hình thành thói quen sửa/xóa dữ liệu an toàn và tránh anti-pattern PG Wiki.",
          "exercise": "1) Thực hành BEGIN; DELETE ... WHERE ... RETURNING *; rồi ROLLBACK/COMMIT.\n2) Rà soát DDL để chắc chắn không dùng CHAR(n), serial cũ hay money type.\nDoD: Script tuân thủ 100% mục liên quan trên PG Wiki."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Đóng gói 01_schema.sql và 02_seed.sql",
          "objective": "Chuẩn bị bộ script nền tảng tái tạo sạch sẽ cho MP01.",
          "exercise": "1) Tạo w02/01_schema.sql và w02/02_seed.sql (tối thiểu 20 danh mục, 50 SP, 30 khách, 50 đơn).\n2) Test drop/recreate schema từ đầu và chạy 2 file liên tiếp.\nDoD: Chạy 1 mạch sạch 100% không lỗi."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Rà soát quy tắc ON DELETE từng FK",
          "objective": "Kiểm tra lại logic bảo vệ dữ liệu tham chiếu.",
          "exercise": "1) Ghi chú bảng quyết định ON DELETE cho từng FK trong shop_lab.\n2) Giải thích vì sao orders → customers thường dùng RESTRICT thay vì CASCADE.\nDoD: Hoàn tất w02/notes.md."
        }
      ]
    },
    "3": {
      "readings": [
        [
          "PostgreSQL Official Docs — Ch. 7.1–7.3 (Select Lists & WHERE)",
          "https://www.postgresql.org/docs/current/queries.html"
        ],
        [
          "Learning SQL 3rd Ed — Ch. 3 & 4 (Query Primer & Filtering)",
          "https://www.oreilly.com/library/view/learning-sql-3rd/9781492057604/"
        ],
        [
          "PostgreSQL Docs — Conditional Expressions (COALESCE, NULLIF)",
          "https://www.postgresql.org/docs/current/functions-conditional.html"
        ]
      ],
      "codeHint": "-- W03: Lọc NULL an toàn (tránh NOT IN khi có NULL) & DISTINCT ON\nSELECT c.customer_id, c.full_name, COALESCE(c.phone, 'N/A') AS phone\nFROM core.customers c\nWHERE NOT EXISTS (\n  SELECT 1 FROM core.orders o\n  WHERE o.customer_id = c.customer_id AND o.status = 'cancelled'\n);\n\nSELECT DISTINCT ON (customer_id)\n       customer_id, order_id, total_amount, created_at\nFROM core.orders\nORDER BY customer_id, created_at DESC;",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Thứ tự thực thi SQL & logic 3 giá trị (3VL)",
          "objective": "Hiểu thứ tự logic khác thứ tự viết câu SQL và bản chất TRUE/FALSE/UNKNOWN.",
          "exercise": "1) Vẽ thứ tự thực thi: FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.\n2) Kiểm tra bằng câu lệnh: SELECT NULL = NULL, NULL IS NULL, NOT (NULL).\nDoD: Giải thích được vì sao alias trong SELECT không dùng được ở WHERE."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: 8 câu truy vấn lọc nền tảng",
          "objective": "Thành thạo các toán tử lọc chuẩn trên products và customers.",
          "exercise": "1) Viết 8 query dùng =, <>, IN, BETWEEN, LIKE, ILIKE (không phân biệt hoa thường) và AND/OR có ngoặc.\n2) Kiểm chứng độ ưu tiên giữa AND và OR.\nDoD: 8/8 query trả đúng tập dòng kỳ vọng."
        },
        {
          "title": "Thực hành chuyên sâu 1: Hàm xử lý NULL thực chiến",
          "objective": "Xử lý an toàn dữ liệu khuyết thiếu trong báo cáo và đối chiếu.",
          "exercise": "1) Thực hành IS NULL, IS NOT NULL, COALESCE(phone, 'N/A'), NULLIF(discount, 0), IS DISTINCT FROM.\n2) Xử lý chia cho 0 an toàn bằng amount / NULLIF(qty, 0).\nDoD: Không câu nào bị lỗi division by zero hay mất dòng do so sánh =."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Bẫy kinh điển NOT IN chứa NULL",
          "objective": "Tự chứng minh lỗi trả 0 dòng âm thầm của NOT IN và sửa dứt điểm.",
          "exercise": "1) Tạo bảng/subquery chứa 1 giá trị NULL, chạy SELECT ... WHERE id NOT IN (...).\n2) Viết lại bằng NOT EXISTS và so sánh kết quả trả về.\nDoD: Có ghi chú giải thích logic UNKNOWN làm rỗng kết quả."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Sắp xếp NULLS LAST & DISTINCT ON",
          "objective": "Kiểm soát vị trí NULL khi sort và lấy bản ghi đại diện mỗi nhóm trên PostgreSQL.",
          "exercise": "1) Dùng ORDER BY price DESC NULLS LAST LIMIT 10.\n2) Dùng DISTINCT ON (customer_id) lấy đơn mới nhất mỗi khách; so sánh với DISTINCT thường.\nDoD: Hiểu rõ yêu cầu ORDER BY phải khớp prefix DISTINCT ON."
        },
        {
          "title": "Mini-lab tổng hợp tuần: 12 truy vấn lọc đơn/SP khuyết dữ liệu",
          "objective": "Xây dựng bộ câu kiểm tra chất lượng dữ liệu cơ bản cho shop_lab.",
          "exercise": "1) Viết file w03/queries.sql gồm 12 truy vấn (thiếu SĐT, giá bất thường, đơn chưa thanh toán, lọc tên tiếng Việt).\n2) Chú thích mục tiêu từng câu ngay phía trên SQL.\nDoD: Cả 12 query chạy sạch và trả kết quả hợp lý."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Kiểm chứng hành vi NULL trong COUNT",
          "objective": "Khóa kiến thức 3VL trước khi ghép nhiều bảng ở W04.",
          "exercise": "1) Chạy thử COUNT(*), COUNT(1), COUNT(phone), COUNT(DISTINCT phone) trên customers.\n2) Tự giải thích chênh lệch kết quả khi có dòng NULL.\nDoD: Không nhầm lẫn COUNT(*) với COUNT(col)."
        }
      ]
    },
    "4": {
      "readings": [
        [
          "PostgreSQL Official Docs — Ch. 7.2 (Table Expressions & JOINs)",
          "https://www.postgresql.org/docs/current/queries-table-expressions.html"
        ],
        [
          "Learning SQL 3rd Ed — Ch. 5 & 10 (Querying Multiple Tables & Joins Revisited)",
          "https://www.oreilly.com/library/view/learning-sql-3rd/9781492057604/"
        ]
      ],
      "codeHint": "-- W04: Anti-join & chống nhân dòng (fan-out) khi JOIN nhiều bảng con\nWITH item_totals AS (\n  SELECT order_id, SUM(quantity * unit_price) AS items_sum\n  FROM core.order_items GROUP BY order_id\n)\nSELECT o.order_id, o.total_amount, it.items_sum\nFROM core.orders o\nLEFT JOIN item_totals it ON it.order_id = o.order_id\nWHERE it.items_sum IS DISTINCT FROM o.total_amount;",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Bản chất 6 phép JOIN trong SQL",
          "objective": "Hình dung rõ tập kết quả của INNER, LEFT, RIGHT, FULL OUTER, CROSS, SELF JOIN.",
          "exercise": "1) Vẽ sơ đồ Venn/ghép cặp cho 6 loại JOIN kèm ví dụ số dòng đầu ra.\n2) Ghi chú khi nào OUTER JOIN giữ dòng không khớp bằng NULL.\nDoD: Đọc 1 câu JOIN tự ước tính được số dòng tăng hay giữ nguyên."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: JOIN chuỗi bảng & Self-Join cây danh mục",
          "objective": "Ghép thông tin đa bảng nghiệp vụ và quan hệ đệ quy 1 cấp.",
          "exercise": "1) Viết 5 câu JOIN: products–categories, orders–customers, order_items–products, orders đầy đủ 4 bảng.\n2) Viết Self-Join lấy tên danh mục cha của từng danh mục con (categories.parent_id).\nDoD: Cả 5 query trả đúng cột tên rõ ràng, dùng alias ngắn."
        },
        {
          "title": "Thực hành chuyên sâu 1: Anti-Join tìm dữ liệu mồ côi/chưa phát sinh",
          "objective": "Trả lời các bài toán quản trị \"chưa từng có...\" bằng LEFT JOIN ... IS NULL.",
          "exercise": "1) Tìm danh mục chưa có sản phẩm nào và sản phẩm chưa từng được đặt mua.\n2) Tìm khách hàng chưa từng phát sinh đơn hàng và đối chiếu với NOT EXISTS.\nDoD: Kết quả 2 cách viết khớp 100%."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Tái hiện lỗi nhân dòng (Fan-out Join)",
          "objective": "Phát hiện và chặn đứng sai lệch SUM() khi ghép 1 bảng cha với 2 bảng con.",
          "exercise": "1) Giả lập JOIN orders với cả order_items (3 dòng) lẫn payments (2 dòng) → tạo 6 dòng nhân đôi tiền.\n2) Tách gom nhóm ở CTE riêng trước khi JOIN lại để sửa đúng tổng tiền.\nDoD: Có bằng chứng con số sai vs con số đúng."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Lọc ở mệnh đề ON vs WHERE trong LEFT JOIN",
          "objective": "Tránh vô tình biến LEFT JOIN thành INNER JOIN.",
          "exercise": "1) Viết 2 phiên bản LEFT JOIN customers–orders: đặt status = 'paid' ở ON vs đặt ở WHERE.\n2) So sánh số lượng khách trả về (khách chưa mua còn hay mất).\nDoD: Ghi chú rõ quy tắc lọc bảng phải trong LEFT JOIN."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn thiện MP01 — Danh mục & đơn hàng SQL",
          "objective": "Đóng gói trọn bộ sản phẩm thực hành Tháng 1 (MP01).",
          "exercise": "1) Hoàn thiện w04/mp01_catalog_orders.sql: schema + seed 20 danh mục, 100 SP, 50 khách, 200 đơn.\n2) Kèm 12 query lọc/NULL/JOIN chuẩn xác, không nhân dòng.\nDoD: Chạy 1 lần pass toàn bộ, nghiệm thu xong checklist MP01."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Đối soát số dòng & tổng tiền MP01",
          "objective": "Luyện thói quen kiểm chứng tính đúng đắn dữ liệu sau mọi truy vấn phức tạp.",
          "exercise": "1) So sánh COUNT(*) và SUM(total_amount) trực tiếp trên orders vs kết quả từ query JOIN tổng hợp.\n2) Cập nhật tiến độ M01/MP01 trên Tracker.\nDoD: Độ lệch số tiền = 0.00."
        }
      ]
    },
    "5": {
      "readings": [
        [
          "PostgreSQL Official Docs — Ch. 8 (Data Types)",
          "https://www.postgresql.org/docs/current/datatype.html"
        ],
        [
          "PostgreSQL Docs — Ch. 9.4 & 9.9 (String & Date/Time Functions)",
          "https://www.postgresql.org/docs/current/functions-datetime.html"
        ],
        [
          "PostgreSQL Wiki — Don't Do This (timestamp without time zone)",
          "https://wiki.postgresql.org/wiki/Don%27t_Do_This"
        ]
      ],
      "codeHint": "-- W05: Chuẩn hóa dữ liệu & lọc biên ngày nửa mở (SARGable)\nSELECT order_id, total_amount::NUMERIC(14,2),\n       created_at AT TIME ZONE 'Asia/Ho_Chi_Minh' AS local_time\nFROM core.orders\nWHERE created_at >= TIMESTAMPTZ '2026-11-01 00:00:00+07'\n  AND created_at <  TIMESTAMPTZ '2026-12-01 00:00:00+07';",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Lựa chọn kiểu tiền tệ, chuỗi & thời gian",
          "objective": "Hiểu rủi ro tiềm ẩn của FLOAT, VARCHAR(n) cứng và TIMESTAMP thiếu múi giờ.",
          "exercise": "1) Đọc PG Docs Ch.8.1, 8.3, 8.5.\n2) Lập bảng quy tắc chọn kiểu: NUMERIC vs DOUBLE PRECISION, TEXT vs VARCHAR, TIMESTAMPTZ vs TIMESTAMP.\nDoD: Nêu rõ 1 hậu quả production cho mỗi lựa chọn sai."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Kiểm chứng sai số số thực dấu phẩy động",
          "objective": "Trực tiếp nhìn thấy lý do cấm dùng FLOAT/REAL cho tài chính.",
          "exercise": "1) Chạy SELECT (0.1::float8 + 0.2::float8) = 0.3::float8 vs phiên bản ::numeric.\n2) Cộng 10.000 dòng giá 0.10 bằng cả 2 kiểu và xem chênh lệch.\nDoD: Chứng minh NUMERIC cho kết quả chính xác tuyệt đối."
        },
        {
          "title": "Thực hành chuyên sâu 1: Làm sạch chuỗi & định dạng SKU/Email",
          "objective": "Thành thạo hàm xử lý text chuẩn hóa dữ liệu người dùng nhập.",
          "exercise": "1) Áp dụng TRIM, LOWER, INITCAP, REGEXP_REPLACE, SPLIT_PART, LPAD để chuẩn hóa tên, email, SĐT, mã SKU.\n2) Tạo 1 query trích domain từ cột email khách hàng.\nDoD: Output sạch khoảng trắng thừa, chuẩn định dạng."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Múi giờ & Date/Time arithmetic",
          "objective": "Xử lý chuẩn UTC lưu DB và hiển thị giờ Việt Nam (Asia/Ho_Chi_Minh).",
          "exercise": "1) Thử chuyển đổi AT TIME ZONE 'UTC' và AT TIME ZONE 'Asia/Ho_Chi_Minh'.\n2) Dùng DATE_TRUNC('month', ...), INTERVAL '7 days', AGE(), EXTRACT(EPOCH FROM ...).\nDoD: Xử lý đúng đơn hàng đặt lúc 23:30 ngày cuối tháng theo giờ VN."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Bẫy cast cột ngày trong WHERE",
          "objective": "Viết điều kiện lọc ngày giữ nguyên khả năng dùng index về sau.",
          "exercise": "1) Viết câu lỗi: WHERE created_at::DATE = '2026-11-15'.\n2) Sửa thành khoảng nửa mở >= '2026-11-15 00:00+07' AND < '2026-11-16 00:00+07'.\nDoD: Giải thích được vì sao không bọc hàm quanh cột thời gian."
        },
        {
          "title": "Mini-lab tổng hợp tuần: ETL sạch bảng raw_orders → clean_orders",
          "objective": "Thực hành chuyển dữ liệu thô lỗi định dạng sang bảng chuẩn.",
          "exercise": "1) Tạo bảng staging raw_orders (mọi cột TEXT có dấu phẩy tiền, khoảng trắng, ngày lệch format).\n2) Viết INSERT ... SELECT ép kiểu & làm sạch sang clean_orders.\nDoD: 100% dòng hợp lệ nạp sạch, dòng rác tách vào bảng reject."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Chốt chuẩn kiểu dữ liệu shop_lab",
          "objective": "Thống nhất quy chuẩn dùng xuyên suốt các tuần thiết kế & tối ưu.",
          "exercise": "1) Lưu bảng quy chuẩn ID, tiền (NUMERIC(14,2)), tỉ lệ, status, thời gian (TIMESTAMPTZ) vào w05/type_standards.md.\nDoD: Không còn cột mơ hồ kiểu dữ liệu."
        }
      ]
    },
    "6": {
      "readings": [
        [
          "PostgreSQL Official Docs — Ch. 7.2.3 (GROUP BY, HAVING, Grouping Sets)",
          "https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-GROUP"
        ],
        [
          "Learning SQL 3rd Ed — Ch. 8 (Grouping and Aggregates)",
          "https://www.oreilly.com/library/view/learning-sql-3rd/9781492057604/"
        ]
      ],
      "codeHint": "-- W06: Pivot nhanh bằng FILTER (WHERE ...) + generate_series lấp ngày khuyết\nWITH days AS (\n  SELECT generate_series(DATE '2026-11-01', DATE '2026-11-30', INTERVAL '1 day')::DATE AS d\n)\nSELECT d.d,\n       COUNT(o.order_id) FILTER (WHERE o.status = 'paid') AS paid_orders,\n       COALESCE(SUM(o.total_amount) FILTER (WHERE o.status = 'paid'), 0) AS revenue\nFROM days d\nLEFT JOIN core.orders o ON o.created_at::DATE = d.d\nGROUP BY d.d ORDER BY d.d;",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: WHERE vs HAVING & quy tắc cột SELECT",
          "objective": "Nắm chắc luồng lọc trước gom nhóm và lọc sau gom nhóm.",
          "exercise": "1) Viết ghi chú phân biệt WHERE và HAVING kèm 2 ví dụ.\n2) Tái hiện lỗi \"must appear in the GROUP BY clause\" và giải thích ý nghĩa.\nDoD: Không còn dùng HAVING cho điều kiện lọc dòng đơn lẻ."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: 6 báo cáo doanh thu & AOV cơ bản",
          "objective": "Xây dựng bộ báo cáo kinh doanh tiêu chuẩn từ bảng orders.",
          "exercise": "1) Viết 6 query: doanh thu theo ngày/tháng, AOV (SUM/COUNT), số đơn theo status, doanh thu theo danh mục, top khách hàng.\n2) Dùng HAVING lọc các tháng có ≥ 10 đơn.\nDoD: Cả 6 báo cáo có cột đặt tên dễ hiểu cho quản lý."
        },
        {
          "title": "Thực hành chuyên sâu 1: Pivot nhiều chỉ số với FILTER (WHERE ...)",
          "objective": "Tính đồng thời nhiều điều kiện chỉ trong 1 lần quét bảng trên PostgreSQL.",
          "exercise": "1) Dùng COUNT(*) FILTER (WHERE status = 'paid'), FILTER (WHERE status = 'cancelled'), tỷ lệ hủy %.\n2) So sánh cú pháp gọn hơn CASE WHEN lồng trong SUM/COUNT.\nDoD: Xuất bảng tổng hợp trạng thái đơn chỉ trên 1 query."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Lấp ngày không có đơn bằng generate_series",
          "objective": "Đảm bảo biểu đồ chuỗi thời gian không bị đứt gãy ngày 0 đơn.",
          "exercise": "1) Tạo chuỗi ngày 30 ngày liên tiếp bằng generate_series rồi LEFT JOIN orders.\n2) Dùng COALESCE(..., 0) để thay NULL bằng 0 doanh thu.\nDoD: Output luôn đủ đúng 30 dòng liên tục."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Tổng phụ đa cấp ROLLUP & CUBE",
          "objective": "Tạo báo cáo đa chiều trực tiếp trong SQL chuẩn.",
          "exercise": "1) Chạy báo cáo theo (tháng, danh mục) dùng GROUP BY ROLLUP và GROUP BY CUBE.\n2) Dùng GROUPING() để phân biệt dòng NULL thật vs dòng Subtotal.\nDoD: Cộng tay khớp chính xác với dòng Grand Total."
        },
        {
          "title": "Mini-lab tổng hợp tuần: 10 KPI kinh doanh có đối soát",
          "objective": "Hoàn thiện file báo cáo tổng hợp cho shop_lab.",
          "exercise": "1) Lưu w06/business_reports.sql gồm 10 KPI (GMV, Net Revenue, AOV, Cancel Rate, Repeat Buyers...).\n2) Kèm 1 query đối soát tổng doanh thu toàn thời gian.\nDoD: Chênh lệch kiểm tra chéo = 0."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Bẫy AVG() bỏ qua NULL & trung bình của trung bình",
          "objective": "Rèn tư duy thống kê chính xác khi làm báo cáo SQL.",
          "exercise": "1) So sánh AVG(discount) vs SUM(discount)/COUNT(*).\n2) Chứng minh trung bình AOV các tháng != AOV toàn quý khi số đơn mỗi tháng khác nhau.\nDoD: Hiểu và ghi chú quy tắc weighted average."
        }
      ]
    },
    "7": {
      "readings": [
        [
          "PostgreSQL Official Docs — Ch. 7.8 (WITH Queries / CTE)",
          "https://www.postgresql.org/docs/current/queries-with.html"
        ],
        [
          "PostgreSQL Official Docs — Ch. 9.23 (Subquery Expressions)",
          "https://www.postgresql.org/docs/current/functions-subquery.html"
        ],
        [
          "Learning SQL 3rd Ed — Ch. 9 (Subqueries)",
          "https://www.oreilly.com/library/view/learning-sql-3rd/9781492057604/"
        ]
      ],
      "codeHint": "-- W07: Recursive CTE duyệt cây danh mục & chống vòng lặp (CYCLE)\nWITH RECURSIVE cat_tree AS (\n  SELECT category_id, name, parent_id, 0 AS depth, name::TEXT AS path\n  FROM core.categories WHERE parent_id IS NULL\n  UNION ALL\n  SELECT c.category_id, c.name, c.parent_id, ct.depth + 1, ct.path || ' > ' || c.name\n  FROM core.categories c\n  JOIN cat_tree ct ON ct.category_id = c.parent_id\n) CYCLE category_id SET is_cycle USING cycle_path\nSELECT category_id, depth, path, is_cycle FROM cat_tree ORDER BY path;",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Phân loại Subquery & CTE",
          "objective": "Chọn đúng công cụ biểu diễn logic truy vấn phân tầng dễ đọc, dễ bảo trì.",
          "exercise": "1) Lập bảng so sánh Scalar, Column, Table Subquery, Correlated Subquery, CTE và Recursive CTE.\n2) Ghi chú khi nào PostgreSQL tối ưu inline CTE vs materialize.\nDoD: Nắm rõ khác biệt CTE vs subquery lặp lại nhiều lần."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: EXISTS, NOT EXISTS, IN và ALL/ANY",
          "objective": "Viết đúng các truy vấn kiểm tra tồn tại và so sánh tập con.",
          "exercise": "1) Viết 4 query: khách chi tiêu > trung bình toàn hệ thống, SP bán chạy hơn trung bình danh mục (correlated), khách mua tháng 10 & tháng 11 (EXISTS).\nDoD: Cả 4 câu trả kết quả đúng khi kiểm chứng thủ công."
        },
        {
          "title": "Thực hành chuyên sâu 1: Refactor subquery lồng nhau sang CTE pipeline",
          "objective": "Áp dụng tư duy viết SQL sạch theo bước dữ liệu tuyến tính.",
          "exercise": "1) Chọn 3 truy vấn có 2–3 tầng subquery lồng nhau.\n2) Viết lại thành CTE tuyến tính: base_orders → enriched → aggregated → final.\nDoD: Output y hệt bản gốc nhưng dễ đọc hơn rõ rệt."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Recursive CTE duyệt cây danh mục & CYCLE",
          "objective": "Xử lý cấu trúc cây phân cấp không giới hạn độ sâu trong SQL.",
          "exercise": "1) Dùng WITH RECURSIVE in toàn bộ cây danh mục \"Điện tử > Laptop > Gaming\" kèm depth.\n2) Test chèn cạnh vòng (A → B → A) và dùng mệnh đề CYCLE của PG 14+ để không treo vô hạn.\nDoD: Truy vấn dừng an toàn và gắn cờ is_cycle = true."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: MATERIALIZED vs NOT MATERIALIZED",
          "objective": "Hiểu khả năng kiểm soát kế hoạch thực thi CTE trong PostgreSQL.",
          "exercise": "1) Chạy EXPLAIN 2 câu CTE có lọc ngoài: WITH x AS MATERIALIZED (...) vs AS NOT MATERIALIZED (...).\n2) Quan sát predicate pushdown có đẩy điều kiện WHERE vào trong không.\nDoD: Hiểu rõ ảnh hưởng đến kế hoạch quét bảng."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Retention Cohort & Market Basket đơn giản",
          "objective": "Giải 2 bài toán phân tích nghiệp vụ thực tế bằng CTE.",
          "exercise": "1) Cohort: gom khách theo tháng đơn đầu tiên, tính tỷ lệ quay lại M+0, M+1, M+2.\n2) Market Basket: tìm Top 10 cặp sản phẩm hay xuất hiện chung 1 đơn (self-join order_items).\nDoD: Lưu w07/cte_analytics.sql chạy sạch."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Khi nào EXISTS thắng JOIN DISTINCT",
          "objective": "Củng cố tư duy tối ưu truy vấn kiểm tra quan hệ.",
          "exercise": "1) So sánh EXPLAIN giữa EXISTS và INNER JOIN + DISTINCT khi tìm khách có ít nhất 1 đơn paid.\n2) Ghi chú tóm tắt 3 ưu/nhược điểm CTE.\nDoD: Giải thích mạch lạc không cần mở docs."
        }
      ]
    },
    "8": {
      "readings": [
        [
          "PostgreSQL Official Docs — Ch. 3.5 & 9.22 (Window Functions)",
          "https://www.postgresql.org/docs/current/tutorial-window.html"
        ],
        [
          "Learning SQL 3rd Ed — Ch. 11 & 16 (Conditional Logic & Analytic Functions)",
          "https://www.oreilly.com/library/view/learning-sql-3rd/9781492057604/"
        ]
      ],
      "codeHint": "-- W08: Top-3 SP/danh mục + MoM Revenue Growth + Running Total\nWITH monthly AS (\n  SELECT DATE_TRUNC('month', created_at)::DATE AS m,\n         SUM(total_amount) AS rev\n  FROM core.orders WHERE status = 'paid' GROUP BY 1\n)\nSELECT m, rev,\n       LAG(rev) OVER (ORDER BY m) AS prev_rev,\n       ROUND((rev - LAG(rev) OVER (ORDER BY m)) * 100.0 / NULLIF(LAG(rev) OVER (ORDER BY m), 0), 2) AS mom_pct,\n       SUM(rev) OVER (ORDER BY m ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total\nFROM monthly ORDER BY m;",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: GROUP BY vs Window Function (OVER)",
          "objective": "Nắm vững cơ chế giữ nguyên chi tiết từng dòng trong khi vẫn tính toán trên cửa sổ.",
          "exercise": "1) Đọc PG Docs Ch.3.5.\n2) Viết ví dụ so sánh số dòng đầu ra của GROUP BY category_id vs SUM(...) OVER (PARTITION BY category_id).\nDoD: Vẽ đúng thứ tự đánh giá Window sau GROUP BY/HAVING."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Top-N mỗi nhóm với ROW_NUMBER/RANK/DENSE_RANK",
          "objective": "Giải bài toán Top-3 sản phẩm bán chạy nhất mỗi danh mục chuẩn xác.",
          "exercise": "1) Chạy cả 3 hàm xếp hạng trên bảng doanh số SP có trường hợp đồng hạng.\n2) Dùng CTE bọc ROW_NUMBER() <= 3 (vì không lọc trực tiếp window trong WHERE).\nDoD: Chỉ rõ điểm khác nhau khi 2 SP bằng doanh thu."
        },
        {
          "title": "Thực hành chuyên sâu 1: LAG/LEAD cho MoM Growth & chu kỳ mua hàng",
          "objective": "So sánh giá trị dòng hiện tại với kỳ trước/kỳ sau mà không cần self-join.",
          "exercise": "1) Tính doanh thu từng tháng, kỳ trước (LAG) và % tăng trưởng MoM an toàn với NULLIF.\n2) Tính số ngày giữa 2 đơn liên tiếp của mỗi khách hàng.\nDoD: Không bị lỗi chia 0 ở tháng đầu tiên."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Window Frame ROWS vs RANGE",
          "objective": "Tránh sai lệch âm thầm khi tính trung bình trượt hoặc running total có trùng khóa sắp xếp.",
          "exercise": "1) Tính moving average 7 ngày bằng ROWS BETWEEN 6 PRECEDING AND CURRENT ROW.\n2) So sánh running total với ROWS vs mặc định RANGE khi có 2 đơn cùng ngày.\nDoD: Hiểu vì sao mặc định RANGE gom cả các dòng đồng hạng."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: CASE WHEN + NTILE(4) phân hạng RFM",
          "objective": "Kết hợp logic điều kiện và hàm phân vị để gắn nhãn khách hàng.",
          "exercise": "1) Tính R (Recency), F (Frequency), M (Monetary) cho từng khách.\n2) Dùng NTILE(4) và CASE WHEN gắn nhãn: VIP, Trung thành, Nguy cơ rời bỏ, Mới.\nDoD: 100% khách có đơn được gán đúng 1 phân khúc."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn thiện MP02 — Dashboard kinh doanh SQL",
          "objective": "Đóng gói trọn bộ sản phẩm thực hành Tháng 2 (MP02).",
          "exercise": "1) Tập hợp 12 truy vấn báo cáo hoàn chỉnh vào w08/mp02_dashboard.sql (doanh thu, Top-3, MoM, running total, retention, RFM).\n2) Chạy và kiểm chứng output từng câu.\nDoD: Nghiệm thu đủ 3/3 checklist MP02 trên Tracker."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Vẽ bảng đồng hạng xếp hạng",
          "objective": "Đảm bảo phân biệt dứt khoát 3 hàm ranking trong phỏng vấn SQL.",
          "exercise": "1) Tự vẽ tay output cho dãy điểm [100, 90, 90, 80] với ROW_NUMBER, RANK, DENSE_RANK.\n2) Ôn lại cấu trúc frame UNBOUNDED FOLLOWING (bẫy LAST_VALUE).\nDoD: Trả lời đúng 100% không mở tài liệu."
        }
      ]
    },
    "9": {
      "readings": [
        [
          "PostgreSQL Official Docs — Ch. 3.2 & 13.1–13.2 (Views & Transactions)",
          "https://www.postgresql.org/docs/current/mvcc.html"
        ],
        [
          "Learning SQL 3rd Ed — Ch. 12 & 14 (Transactions & Views)",
          "https://www.oreilly.com/library/view/learning-sql-3rd/9781492057604/"
        ],
        [
          "PostgreSQL Official Docs — Ch. 41 (PL/pgSQL Overview)",
          "https://www.postgresql.org/docs/current/plpgsql.html"
        ]
      ],
      "codeHint": "-- W09: Transaction đặt hàng an toàn có SAVEPOINT + trừ tồn kho có điều kiện\nBEGIN;\n  INSERT INTO core.orders(customer_id, status, total_amount)\n  VALUES (1, 'pending', 500000) RETURNING order_id;\n\n  SAVEPOINT sp_items;\n  UPDATE core.products SET stock = stock - 2\n  WHERE product_id = 10 AND stock >= 2;\n  -- Nếu row count = 0 -> ROLLBACK TO SAVEPOINT sp_items; hoặc ROLLBACK;\nCOMMIT;",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Ranh giới Transaction & Views",
          "objective": "Hiểu BEGIN/COMMIT/ROLLBACK/SAVEPOINT và khác biệt VIEW vs MATERIALIZED VIEW.",
          "exercise": "1) Đọc PG Docs Ch.3.2 & 13.1.\n2) Tóm tắt vòng đời 1 transaction và khi nào PostgreSQL tự bật autocommit.\nDoD: Phân biệt rõ VIEW ảo vs MATERIALIZED VIEW lưu dữ liệu vật lý."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Tạo 3 view báo cáo cho shop_lab",
          "objective": "Đóng gói logic truy vấn dùng lại nhiều lần bằng Views sạch.",
          "exercise": "1) Tạo v_daily_revenue, v_low_stock (stock < 10), v_customer_ltv.\n2) Tạo 1 updatable view đơn giản kèm WITH CHECK OPTION và thử insert sai điều kiện.\nDoD: Truy vấn từ 3 view trả kết quả khớp query gốc."
        },
        {
          "title": "Thực hành chuyên sâu 1: Transaction đặt hàng 3 bước + SAVEPOINT",
          "objective": "Đảm bảo tính nguyên tử (Atomicity) cho quy trình ghi nhiều bảng.",
          "exercise": "1) Viết script đặt hàng: tạo orders → chèn order_items → trừ products.stock có điều kiện stock >= qty.\n2) Dùng SAVEPOINT thử bỏ qua item khuyến mãi lỗi mà không hủy toàn đơn.\nDoD: Dữ liệu 3 bảng nhất quán 100% sau COMMIT."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Kiểm chứng ROLLBACK khi hết hàng",
          "objective": "Xác nhận không để lại đơn mồ côi khi bước trừ kho thất bại.",
          "exercise": "1) Chủ động đặt qty > stock hiện tại ở bước 3.\n2) Thực hiện ROLLBACK và SELECT lại orders, order_items, products.\nDoD: Không tồn tại dòng đơn mồ côi sau rollback."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Viết FUNCTION & PROCEDURE PL/pgSQL",
          "objective": "Biết cách đóng gói logic ngắn trên DB và phân biệt FUNCTION vs PROCEDURE.",
          "exercise": "1) Viết FUNCTION calc_shipping_fee(amount NUMERIC) RETURNS NUMERIC.\n2) Viết PROCEDURE close_expired_orders(p_hours INT) có thể tự COMMIT nếu cần.\nDoD: Gọi thử SELECT calc_shipping_fee(...) và CALL close_expired_orders(24)."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Script SQL idempotent cho luồng bán hàng",
          "objective": "Viết script chạy lại nhiều lần không vỡ (CREATE OR REPLACE, IF NOT EXISTS).",
          "exercise": "1) Gom views, function, procedure, transaction test vào w09/order_tx_views.sql.\n2) Chạy liên tiếp 2 lần xác nhận không báo lỗi trùng đối tượng.\nDoD: Chạy sạch cả 2 lần."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: VIEW vs MATERIALIZED VIEW",
          "objective": "Chốt ranh giới sử dụng View để không gây hiệu năng chậm về sau.",
          "exercise": "1) Ghi chú ưu/nhược điểm VIEW thường, MATERIALIZED VIEW (cần REFRESH) và lưu ý tránh chồng view quá 3 tầng.\nDoD: Sẵn sàng bước vào internals tuần W10."
        }
      ]
    },
    "10": {
      "readings": [
        [
          "Database Internals (Alex Petrov) — Part I, Ch. 1–2 (Introduction & Storage)",
          "https://www.databass.dev/"
        ],
        [
          "PostgreSQL Official Docs — Ch. 65 (Database Physical Storage)",
          "https://www.postgresql.org/docs/current/storage.html"
        ]
      ],
      "codeHint": "-- W10: Khám phá lưu trữ vật lý Page 8KB, ctid & TOAST trên PostgreSQL 18\nSHOW block_size;\nSELECT ctid, product_id, sku FROM core.products LIMIT 10;\nSELECT pg_relation_filepath('core.products'),\n       pg_size_pretty(pg_relation_size('core.products')) AS heap_size,\n       pg_size_pretty(pg_indexes_size('core.products')) AS idx_size,\n       pg_size_pretty(pg_total_relation_size('core.products')) AS total_size;",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Data Directory, Heap File, Page 8KB & TOAST",
          "objective": "Hiểu cách bảng SQL được ánh xạ xuống các file nhị phân trên ổ đĩa.",
          "exercise": "1) Đọc PG Docs Ch.65.1–65.2 & Database Internals Ch.1.\n2) Vẽ cấu trúc 1 Slotted Page 8KB: Page Header, Line Pointers (ItemId), Free Space, Tuples.\nDoD: Hiểu ý nghĩa ctid = (page_number, tuple_offset)."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Kiểm tra ctid & file vật lý thực tế",
          "objective": "Quan sát trực tiếp vị trí dòng và đường dẫn file trong PG.",
          "exercise": "1) Chạy SELECT ctid, * FROM core.products LIMIT 10; và SHOW block_size;.\n2) Cập nhật 1 dòng rồi xem lại ctid (quan sát MVCC tạo phiên bản tuple mới!).\nDoD: Ghi nhận ctid đổi từ (0,1) sang vị trí mới."
        },
        {
          "title": "Thực hành chuyên sâu 1: Đo kích thước Heap, Index & TOAST",
          "objective": "Phân biệt rõ các thành phần tạo nên dung lượng đĩa 1 bảng.",
          "exercise": "1) Chạy pg_relation_size, pg_indexes_size, pg_total_relation_size cho cả 5 bảng shop_lab.\n2) Tính số dòng trung bình trên 1 page 8KB.\nDoD: Xuất bảng thống kê kích thước sạch sẽ."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Quan sát cơ chế TOAST với dữ liệu lớn",
          "objective": "Thấy cách PostgreSQL xử lý giá trị vượt ngưỡng ~2KB/8KB.",
          "exercise": "1) Chèn 1 sản phẩm có description lặp lại 20KB.\n2) Kiểm tra kích thước pg_total_relation_size so với pg_relation_size (bảng toast riêng).\nDoD: Giải thích được nén & tách out-of-line của TOAST."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Bài kiểm tra tổng ôn Q1 (5 câu SQL)",
          "objective": "Đánh giá khả năng tự viết SQL không cần gợi ý sau 10 tuần.",
          "exercise": "1) Tự làm trong 60 phút: (a) JOIN chống nhân dòng, (b) Anti-join, (c) Recursive CTE, (d) Window MoM, (e) Transaction đặt hàng.\n2) Tự đối chiếu kết quả và sửa lỗi.\nDoD: Pass ≥ 4/5 câu ngay lần đầu."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Tài liệu tổng kết Q1 & Git tag v1.0-q1",
          "objective": "Đóng gói thành quả toàn bộ Quý 1 trước khi bước sang Thiết kế CSDL.",
          "exercise": "1) Viết w10/q1_internals_notes.md kèm output ctid/size/TOAST.\n2) Commit và gắn git tag v1.0-q1.\nDoD: Repo gọn gàng, chạy tái lập được toàn bộ."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Nghiệm thu Gate Q1",
          "objective": "Chốt hoàn thành Quý 1 trên Tracker.",
          "exercise": "1) Rà soát 3 tiêu chí q1_a1..q1_a3 trong tab Tổng quan & 5 Quý.\n2) Đánh dấu hoàn tất Gate Q1.\nDoD: Sẵn sàng bước sang Quý 2 (Database Design)."
        }
      ]
    },
    "11": {
      "readings": [
        [
          "Database Design for Mere Mortals 4th Ed — Ch. 4 & 5 (Design Process & Mission)",
          "https://www.informit.com/store/database-design-for-mere-mortals-a-hands-on-guide-to-9780136788041"
        ],
        [
          "DBML Official Documentation — Getting Started",
          "https://dbml.dbdiagram.io/docs/"
        ]
      ],
      "codeHint": "// W11: Conceptual ERD mẫu bằng Mermaid (ghi trong w11/requirements_spec.md)\n/*\nerDiagram\n  CUSTOMER ||--o{ ORDER : places\n  CUSTOMER ||--o{ ADDRESS : saves\n  ORDER ||--|{ ORDER_ITEM : contains\n  ORDER ||--o{ PAYMENT : settles\n  ORDER ||--o{ SHIPMENT : fulfills\n  PRODUCT ||--o{ SKU : has_variant\n  WAREHOUSE ||--o{ INVENTORY : stores\n  SKU ||--o{ INVENTORY : stocked_in\n*/",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Quy trình thiết kế từ nghiệp vụ đến dữ liệu",
          "objective": "Nắm trọn thứ tự: Mission Statement → Objectives → Interviews → Business Rules.",
          "exercise": "1) Đọc Mere Mortals Ch.4–5.\n2) Tóm tắt lý do phải khảo sát nghiệp vụ trước khi mở IDE viết CREATE TABLE.\nDoD: Liệt kê 5 lỗi khi nhảy thẳng vào vẽ bảng quá sớm."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Mission Statement cho shop_lab mở rộng",
          "objective": "Xác định rõ mục tiêu và biên giới của phiên bản đa kho, khuyến mãi, hoàn trả.",
          "exercise": "1) Viết 1 đoạn Mission Statement súc tích (không nhắc công nghệ SQL/NoSQL).\n2) Liệt kê 6 Mission Objectives đo được.\nDoD: Đọc lại dưới góc độ chủ doanh nghiệp thấy rõ giá trị."
        },
        {
          "title": "Thực hành chuyên sâu 1: Phỏng vấn giả định 4 vai trò nghiệp vụ",
          "objective": "Thu thập đầy đủ yêu cầu dữ liệu từ nhiều góc nhìn không bị sót.",
          "exercise": "1) Đặt câu hỏi & giả định câu trả lời cho: Khách hàng, CSKH, Thủ kho, Kế toán.\n2) Chắt lọc thành danh sách 20 yêu cầu dữ liệu đánh số REQ-01..REQ-20.\nDoD: Đủ 20 yêu cầu rõ ràng, không mâu thuẫn."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Phân loại Master, Transaction & Lookup data",
          "objective": "Nhận diện tính chất vòng đời dữ liệu để thiết kế đúng quyền sửa/xóa.",
          "exercise": "1) Gắn nhãn 20 yêu cầu thành: Master (users, products), Transactional (orders, payments), Lookup (order_status, payment_methods).\nDoD: Nêu rõ nhóm nào tuyệt đối không cho ghi đè lịch sử."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Phác thảo Conceptual ERD v0.1",
          "objective": "Kết nối các thực thể lớn bằng ngôn ngữ nghiệp vụ trước khi thêm cột.",
          "exercise": "1) Vẽ Conceptual ERD (chỉ tên thực thể & động từ quan hệ) bằng Mermaid hoặc draw.io.\n2) Đảm bảo mọi nhóm nghiệp vụ đều có đại diện trên sơ đồ.\nDoD: Người không chuyên kỹ thuật đọc hiểu được quan hệ."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn thiện w11/requirements_spec.md",
          "objective": "Đóng gói bản đặc tả yêu cầu với biên In-scope / Out-of-scope rõ ràng.",
          "exercise": "1) Ghép Mission, Objectives, REQ-01..20, In-scope/Out-of-scope và Conceptual ERD vào 1 file.\nDoD: Không còn yêu cầu mơ hồ chưa phân định phạm vi."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Đối chiếu REQ với Conceptual ERD",
          "objective": "Rà soát độ phủ yêu cầu của mô hình khái niệm.",
          "exercise": "1) Tick từng REQ-01..20 xem thực thể nào đáp ứng; ghi lại điểm còn thắc mắc cho W12.\nDoD: Độ phủ đạt 20/20."
        }
      ]
    },
    "12": {
      "readings": [
        [
          "Database Design for Mere Mortals 4th Ed — Ch. 3, 6 & 7 (Terminology & Fields)",
          "https://www.informit.com/store/database-design-for-mere-mortals-a-hands-on-guide-to-9780136788041"
        ],
        [
          "PostgreSQL Official Docs — Ch. 8 (Data Types)",
          "https://www.postgresql.org/docs/current/datatype.html"
        ]
      ],
      "codeHint": "-- W12: Mẫu bảng Data Dictionary (lưu trong w12/mp03_data_dictionary.md)\n-- | Table     | Column       | Type          | Null | Default | Constraint       | PII | Mô tả                        |\n-- | users     | user_id      | BIGINT        | NO   | IDENTITY| PK               | NO  | Định danh người dùng         |\n-- | users     | email        | TEXT          | NO   | —       | UNIQUE, CHECK    | YES | Email đăng nhập (lowercase)  |\n-- | orders    | total_amount | NUMERIC(14,2) | NO   | 0       | CHECK >= 0       | NO  | Tổng tiền đơn (snapshot)     |\n-- | orders    | paid_at      | TIMESTAMPTZ   | YES  | NULL    | —                | NO  | Thời điểm thanh toán (UTC)   |",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Phân biệt Thực thể & các loại Thuộc tính",
          "objective": "Hiểu Atomic, Composite, Multivalued và Derived attribute để tránh nhồi nhét cột.",
          "exercise": "1) Đọc Mere Mortals Ch.3 & Ch.6.\n2) Liệt kê 2 ví dụ cho mỗi loại thuộc tính (vd: địa chỉ tách chi tiết, SĐT đa trị, tổng đơn suy dẫn).\nDoD: Nắm rõ thuộc tính nào cần tách bảng."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Trích xuất 14 thực thể lõi shop_lab",
          "objective": "Lọc danh từ chuẩn xác để không thiếu cũng không sinh bảng rác.",
          "exercise": "1) Từ REQ-01..20, trích danh sách 14 thực thể lõi: users, addresses, categories, products, skus, warehouses, inventory, orders, order_items, payments, shipments, promotions, returns, return_items.\n2) Mô tả trách nhiệm 1 dòng cho từng thực thể.\nDoD: Không thực thể nào trùng lặp vai trò."
        },
        {
          "title": "Thực hành chuyên sâu 1: Chọn Primary Key (Natural vs Surrogate vs Composite)",
          "objective": "Đưa ra quyết định định danh nhất quán và có lý do.",
          "exercise": "1) Lập bảng chọn PK cho 14 thực thể (khi nào dùng BIGINT IDENTITY, khi nào Composite PK như (warehouse_id, sku_id)).\n2) Nêu lý do không dùng email/SĐT làm PK.\nDoD: 14/14 bảng có khóa chính rõ ràng."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Chuẩn hóa Synonyms & Homonyms",
          "objective": "Xóa sạch sự nhập nhằng từ vựng giữa các phòng ban.",
          "exercise": "1) Thống nhất từ đồng nghĩa (client/buyer/customer → users hoặc customers).\n2) Phân biệt từ đa nghĩa (Date → created_at, paid_at, shipped_at; Status → order_status, payment_status).\nDoD: Có bảng thuật ngữ Glossary chuẩn."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Lập Data Dictionary đầy đủ",
          "objective": "Tài liệu hóa đặc tả chi tiết từng cột trước khi viết DDL.",
          "exercise": "1) Dựng bảng Markdown Data Dictionary gồm: Table, Column, Type, Null, Default, Domain/Check, PII Flag, Description.\n2) Đánh dấu toàn bộ cột nhạy cảm PII.\nDoD: Đủ cột lõi cho cả 14 bảng."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn thiện MP03 — CSDL lõi v1",
          "objective": "Đóng gói trọn bộ sản phẩm thực hành Tháng 3 (MP03).",
          "exercise": "1) Ghép Conceptual ERD v1 + 20 Business Rules + Data Dictionary vào w12/mp03_data_dictionary.md.\n2) Chốt lại link từ Views/Tx W09–W10.\nDoD: Nghiệm thu xong 3/3 checklist MP03."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Rà soát kiểu tiền, thời gian & đa trị",
          "objective": "Kiểm tra lần cuối độ sạch của đặc tả trước khi mở rộng rule.",
          "exercise": "1) Quét 100% cột tiền (phải là NUMERIC), ngày giờ (TIMESTAMPTZ) và tìm xem còn cột đa trị (tags = \"a,b,c\") nào sót không.\nDoD: 0 lỗi kiểu dữ liệu."
        }
      ]
    },
    "13": {
      "readings": [
        [
          "Database Design for Mere Mortals 4th Ed — Ch. 11 (Business Rules)",
          "https://www.informit.com/store/database-design-for-mere-mortals-a-hands-on-guide-to-9780136788041"
        ],
        [
          "SQL Antipatterns Vol. 1 (Bill Karwin) — Entity-Attribute-Value (EAV)",
          ""
        ]
      ],
      "codeHint": "-- W13: So sánh thuộc tính động SP — JSONB (kèm schema kiểm soát cơ bản) vs EAV\nCREATE TABLE core.products_ext (\n  product_id BIGINT PRIMARY KEY,\n  specs JSONB NOT NULL DEFAULT '{}'::jsonb,\n  CHECK (jsonb_typeof(specs) = 'object')\n);\n-- Ví dụ: '{\"cpu\": \"M1\", \"ram_gb\": 16, \"color\": \"Space Gray\"}'",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Database-oriented vs Application-oriented Rules",
          "objective": "Phân định rõ rule nào khóa cứng ở DB, rule nào xử lý ở ứng dụng.",
          "exercise": "1) Đọc Mere Mortals Ch.11.\n2) Phân loại 6 rule ví dụ (giá > 0, email unique, gửi SMS khi giao, gọi cổng thanh toán, hạn dùng mã giảm giá, không âm tồn kho).\nDoD: Hiểu lý do không nhét side-effect ra DB."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Đặc tả 15 quy tắc nghiệp vụ mở rộng",
          "objective": "Diễn đạt chính xác các luật khuyến mãi, hoàn tiền, lịch sử trạng thái.",
          "exercise": "1) Viết 15 câu rule rõ ràng dạng \"Mỗi ... chỉ được ...\": coupon hết hạn, đơn tối thiểu, giới hạn lượt dùng/khách, hoàn tiền từng phần, không sửa đơn đã giao.\nDoD: Đánh mã BR-01..BR-15 mạch lạc."
        },
        {
          "title": "Thực hành chuyên sâu 1: Mở rộng mô hình khuyến mãi & hoàn trả",
          "objective": "Thiết kế thêm bảng phục vụ nghiệp vụ phức tạp mà không phá bảng lõi.",
          "exercise": "1) Bổ sung promotions, promotion_usages, returns, return_items, order_status_history vào mô hình.\n2) Ghi rõ quan hệ khóa ngoại và cột snapshot.\nDoD: Hỗ trợ được hoàn trả 1 phần đơn hàng (partial return)."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Chống bẫy EAV cho thuộc tính động SP",
          "objective": "So sánh 3 cách lưu thông số kỹ thuật đa ngành hàng (laptop, quần áo, sách).",
          "exercise": "1) So sánh bảng cột cứng (Single Table), EAV (entity_id, attr_name, attr_val) và PostgreSQL JSONB.\n2) Lập bảng trade-off về kiểu dữ liệu, query lọc và FK.\nDoD: Giải thích rõ nhược điểm của EAV theo SQL Antipatterns."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Ma trận ánh xạ Business Rule",
          "objective": "Đảm bảo mọi rule nghiệp vụ đều có cơ chế bảo vệ cụ thể.",
          "exercise": "1) Dựng bảng: Rule ID → Bảng/Cột chịu trách nhiệm → Cơ chế enforce (CHECK / UNIQUE / Partial Index / Trigger / App TX).\nDoD: 15/15 rule đều có phương án enforce."
        },
        {
          "title": "Mini-lab tổng hợp tuần: w13/business_rules_matrix.md & mô hình v1.2",
          "objective": "Cập nhật trọn bộ tài liệu thiết kế sau khi mở rộng nghiệp vụ.",
          "exercise": "1) Ghép BR-01..15, bảng trade-off JSONB vs EAV và sơ đồ thực thể v1.2.\nDoD: Lưu sạch lên Git repo."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Thử tấn công logic 5 rule trọng yếu",
          "objective": "Rèn tư duy tìm kẽ hở nghiệp vụ trước khi code.",
          "exercise": "1) Tự nghĩ kịch bản phá BR: dùng 1 coupon 2 lần đồng thời, trả vượt số lượng mua, sửa giá SP sau khi đặt.\n2) Chỉ ra cột/ràng buộc chặn lỗi.\nDoD: Cả 5 kịch bản đều có phương án chặn."
        }
      ]
    },
    "14": {
      "readings": [
        [
          "Database Design for Mere Mortals 4th Ed — Ch. 10 (Table Relationships)",
          "https://www.informit.com/store/database-design-for-mere-mortals-a-hands-on-guide-to-9780136788041"
        ],
        [
          "DBML Official Documentation — Relationships Syntax",
          "https://dbml.dbdiagram.io/docs/#relationships--foreign-key-definitions"
        ]
      ],
      "codeHint": "// W14: DBML chuẩn Crow's Foot (dùng trực tiếp trên dbdiagram.io)\nTable products { product_id bigint [pk] }\nTable categories { category_id bigint [pk] }\nTable product_categories {\n  product_id bigint [ref: > products.product_id]\n  category_id bigint [ref: > categories.category_id]\n  is_primary boolean [default: false]\n  indexes { (product_id, category_id) [pk] }\n}",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Ký hiệu Crow's Foot, Cardinality & Modality",
          "objective": "Đọc và vẽ chuẩn xác mọi loại quan hệ 1:1, 1:N, M:N kèm tính tùy chọn/bắt buộc.",
          "exercise": "1) Đọc Mere Mortals Ch.10.\n2) Vẽ bảng chú giải 4 ký hiệu: 0..1, 1..1, 0..N, 1..N và ý nghĩa nghiệp vụ tương ứng.\nDoD: Nhìn hình đọc ngược/xuôi không sai nghĩa."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Vẽ Crow's Foot ERD ≥ 14 thực thể bằng DBML",
          "objective": "Chuyển mô hình sang ERD dạng mã (Diagram-as-Code) dễ quản lý trên Git.",
          "exercise": "1) Viết DBML khai báo đầy đủ 14+ bảng shop_lab trên dbdiagram.io.\n2) Khai báo chính xác mọi tham chiếu Ref: và composite PK.\nDoD: Render không báo lỗi cú pháp."
        },
        {
          "title": "Thực hành chuyên sâu 1: Giải quyết toàn bộ quan hệ M:N thành Junction Table",
          "objective": "Biến quan hệ nhiều-nhiều thành 2 quan hệ 1:N chuẩn quan hệ.",
          "exercise": "1) Tách Order–SKU thành order_items (thêm unit_price, quantity, discount).\n2) Tách Product–Category (product_categories) và Warehouse–SKU (inventory).\nDoD: Không còn quan hệ M:N treo trực tiếp."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Quyết định tách/gộp cho quan hệ 1:1",
          "objective": "Biết khi nào 1:1 nên tách bảng riêng (bảo mật, lazy load, tần suất ghi) vs gộp.",
          "exercise": "1) Phân tích 2 cặp 1:1: Order–Invoice và User–UserProfile.\n2) Ghi rõ lý do tách Invoice (chỉ xuất khi cần, immutable) vs gộp hoặc tách Profile.\nDoD: Quyết định rõ ràng kèm khóa ngoại UNIQUE."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Kiểm tra Fan Trap, Chasm Trap & Self-Ref",
          "objective": "Phát hiện lỗi đường dẫn quan hệ gây sai lệch dữ liệu truy vấn.",
          "exercise": "1) Rà ERD xem có mô hình tam giác mơ hồ (Fan/Chasm Trap) giữa Warehouse–Order–Customer không.\n2) Kiểm tra self-reference categories.parent_id (0..1 cho node gốc).\nDoD: Sơ đồ không chứa vòng khóa mơ hồ."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Xuất w14/shop_lab_v1.dbml & ảnh ERD",
          "objective": "Hoàn thiện bản vẽ trực quan làm nền cho SQL DDL.",
          "exercise": "1) Lưu w14/shop_lab_v1.dbml và xuất PNG/SVG sắc nét kèm chú thích.\nDoD: Commit lên Git trong thư mục w14/."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Đọc thành câu tiếng Việt từng cạnh ERD",
          "objective": "Kiểm chứng logic nghiệp vụ bằng phương pháp đọc 2 chiều.",
          "exercise": "1) Đọc to xuôi và ngược mọi cạnh (vd: \"1 khách có 0..N đơn; 1 đơn thuộc đúng 1 khách\").\n2) Đánh dấu cạnh nào sai bội số để sửa ngay.\nDoD: 100% cạnh hợp lý nghiệp vụ."
        }
      ]
    },
    "15": {
      "readings": [
        [
          "Database Design for Mere Mortals 4th Ed — Ch. 10 (Subset Tables)",
          "https://www.informit.com/store/database-design-for-mere-mortals-a-hands-on-guide-to-9780136788041"
        ],
        [
          "SQL Antipatterns Vol. 1 — Polymorphic Associations",
          ""
        ]
      ],
      "codeHint": "-- W15: Class Table Inheritance (CTI) cho payments thay thế Polymorphic FK lỏng lẻo\nCREATE TABLE core.payments (\n  payment_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  order_id BIGINT NOT NULL REFERENCES core.orders(order_id),\n  method TEXT NOT NULL CHECK (method IN ('card','bank_transfer','ewallet','cod')),\n  amount NUMERIC(14,2) NOT NULL CHECK (amount > 0),\n  UNIQUE (payment_id, method)\n);\nCREATE TABLE core.card_payments (\n  payment_id BIGINT PRIMARY KEY,\n  method TEXT NOT NULL DEFAULT 'card' CHECK (method = 'card'),\n  card_last4 CHAR(4) NOT NULL,\n  auth_code TEXT NOT NULL,\n  FOREIGN KEY (payment_id, method) REFERENCES core.payments(payment_id, method)\n);",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: 3 chiến lược ánh xạ Supertype/Subtype",
          "objective": "Phân biệt Single Table (STI), Class Table (CTI) và Concrete Table Inheritance.",
          "exercise": "1) Đọc tài liệu về ánh xạ EERD sang mô hình quan hệ.\n2) Vẽ cấu trúc bảng của cả 3 cách cho ví dụ chung Employee (Full-time / Contractor).\nDoD: Nắm rõ cột discriminator và constraint chéo."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Ánh xạ payments đa phương thức",
          "objective": "Thiết kế thực thể thanh toán (Thẻ, Chuyển khoản, Ví, COD) bằng cả 3 chiến lược.",
          "exercise": "1) Viết phác thảo cột cho STI, CTI và Concrete Table của payments.\n2) Dùng composite FK (payment_id, method) ở CTI để khóa chặt subtype.\nDoD: Không thể chèn dòng card_payments trỏ vào payment cod."
        },
        {
          "title": "Thực hành chuyên sâu 1: Bảng trade-off cho payments & users",
          "objective": "Đưa ra lựa chọn kỹ thuật dựa trên thực tế truy vấn và độ sạch dữ liệu.",
          "exercise": "1) Lập bảng đánh đổi (NULL thừa, số JOIN, CHECK NOT NULL, thêm subtype mới) cho cả payments và users (customer/staff/admin).\nDoD: Chọn rõ phương án tối ưu kèm lý do."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Weak Entity & thay thế Polymorphic FK",
          "objective": "Giữ toàn vẹn FK thật thay vì cặp (target_type, target_id) không có ràng buộc.",
          "exercise": "1) Xác định Weak Entities (order_items, order_status_history) phụ thuộc thực thể chủ.\n2) Thiết kế lại 1 case bình luận/đính kèm tránh Polymorphic Association bằng bảng giao riêng.\nDoD: Toàn bộ liên kết đều có FK vật lý do DB bảo vệ."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Viết DDL thực thi cho CTI payments",
          "objective": "Kiểm chứng cơ chế khóa chặt loại thanh toán bằng test INSERT thật.",
          "exercise": "1) Chạy DDL payments + card_payments + bank_transfer_payments trên PG 18.\n2) Thử chèn card_payments cho 1 payment có method = 'cod' và xác nhận bị lỗi FK.\nDoD: DB chặn chính xác subtype sai."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn thiện w15/eerd_mapping.md",
          "objective": "Đóng gói tài liệu ánh xạ EERD + DDL minh họa.",
          "exercise": "1) Đính kèm 2 case kế thừa (payments, users) và 1 case thay thế Polymorphic FK.\nDoD: Commit đầy đủ code & bảng so sánh."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Bài toán mở rộng phương thức mới BNPL",
          "objective": "Đánh giá khả năng tiến hóa thiết kế khi nghiệp vụ thêm tính năng.",
          "exercise": "1) Phân tích phải sửa bao nhiêu bảng cũ khi thêm phương thức Buy-Now-Pay-Later (BNPL).\nDoD: Chỉ rõ STI vs CTI chiến lược nào linh hoạt hơn."
        }
      ]
    },
    "16": {
      "readings": [
        [
          "Database Design for Mere Mortals 4th Ed — Ch. 12 (Normalization)",
          "https://www.informit.com/store/database-design-for-mere-mortals-a-hands-on-guide-to-9780136788041"
        ],
        [
          "SQL Antipatterns Vol. 1 — Jaywalking (Comma-Separated Lists)",
          ""
        ]
      ],
      "codeHint": "-- W16: Minh họa phân rã đạt 3NF (loại bỏ phụ thuộc bắc cầu)\n-- Trước: orders(order_id, customer_id, customer_name, customer_tier, tier_discount, ...)\n-- Sau:\n--   customer_tiers(tier_code PK, tier_discount)\n--   customers(customer_id PK, customer_name, tier_code FK)\n--   orders(order_id PK, customer_id FK, applied_discount_snapshot NUMERIC)",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Phụ thuộc hàm (FD) & 3 dạng chuẩn 1NF–3NF/BCNF",
          "objective": "Hiểu bản chất toán học nhẹ nhàng đằng sau chuẩn hóa.",
          "exercise": "1) Học định nghĩa X → Y (FD), Superkey, Candidate Key, Primary Key.\n2) Tóm tắt ngắn quy tắc 1NF, 2NF, 3NF, BCNF vào w16/nf_cheatsheet.md.\nDoD: Phân biệt rõ partial dependency vs transitive dependency."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Bóc lỗi bảng phẳng Excel 25 cột",
          "objective": "Nhận diện trực tiếp 3 dị thường dữ liệu do phi chuẩn hóa.",
          "exercise": "1) Tạo 1 file bảng phẳng hóa đơn 25 cột (item1, item2, tags ngăn phẩy, tên khách, địa chỉ, danh mục, người duyệt).\n2) Viết 3 ví dụ thực tế gây Insertion, Update và Deletion anomaly.\nDoD: Chỉ đích danh dòng bị mâu thuẫn dữ liệu."
        },
        {
          "title": "Thực hành chuyên sâu 1: Chuẩn hóa lên 1NF (tách giá trị nguyên tử)",
          "objective": "Loại bỏ nhóm lặp và chuỗi ngăn cách bằng dấu phẩy (Jaywalking).",
          "exercise": "1) Biến cột item1, item2 và tags=\"sale,hot\" thành dòng/bảng con nguyên tử.\n2) Đảm bảo mỗi ô chỉ chứa 1 giá trị đơn và xác định PK.\nDoD: Không còn cột lặp hay delimiter."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Chuẩn hóa lên 2NF (bỏ phụ thuộc bộ phận)",
          "objective": "Sửa bảng có khóa chính tổ hợp.",
          "exercise": "1) Từ bảng chi tiết đơn có PK (order_id, product_id), liệt kê cột chỉ phụ thuộc 1 phần khóa (product_name → product_id, order_date → order_id).\n2) Tách ra bảng riêng để đạt 2NF.\nDoD: Mọi cột không khóa phụ thuộc toàn bộ khóa chính."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Chuẩn hóa lên 3NF & kiểm chứng Lossless Join",
          "objective": "Loại bỏ phụ thuộc bắc cầu và bảo toàn dữ liệu khi JOIN lại.",
          "exercise": "1) Tách order → customer → customer_tier_discount và product → category → category_name.\n2) JOIN ngược toàn bộ các bảng đã tách và đối chiếu đủ 100% thông tin gốc (không sinh dòng giả).\nDoD: Số dòng sau JOIN khớp chính xác bảng nguồn."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn thiện MP04 — Chứng minh chuẩn hóa & BCNF",
          "objective": "Đóng gói trọn bộ sản phẩm thực hành Tháng 4 (MP04).",
          "exercise": "1) Giải thêm 1 case vi phạm BCNF (lịch đặt kho–nhân viên–ca trực có khóa ứng viên chồng lấp).\n2) Gom vào w16/mp04_normalization_proof.md kèm EERD.\nDoD: Nghiệm thu xong 3/3 checklist MP04."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Khẩu quyết 3NF & lưu ý snapshot giá",
          "objective": "Biết phân biệt giữa phụ thuộc bắc cầu sai vs snapshot nghiệp vụ hợp lệ.",
          "exercise": "1) Tự nhớ quy tắc \"the key, the whole key, and nothing but the key\".\n2) Giải thích vì sao order_items.unit_price là snapshot hợp lệ dù products.price cũng tồn tại.\nDoD: Trả lời thuyết phục không bị nhầm."
        }
      ]
    },
    "17": {
      "readings": [
        [
          "Database Design for Mere Mortals 4th Ed — Ch. 11 & 13 (Business Rules & Integrity)",
          "https://www.informit.com/store/database-design-for-mere-mortals-a-hands-on-guide-to-9780136788041"
        ],
        [
          "PostgreSQL Official Docs — Ch. 5.4 & 38 (Constraints & Triggers)",
          "https://www.postgresql.org/docs/current/triggers.html"
        ]
      ],
      "codeHint": "-- W17: Partial Unique Index (chỉ 1 địa chỉ mặc định/khách) + Trigger updated_at\nCREATE UNIQUE INDEX uq_user_default_address\nON core.addresses(user_id) WHERE is_default = TRUE;\n\nCREATE EXTENSION IF NOT EXISTS btree_gist;\nALTER TABLE core.promotions\n  ADD CONSTRAINT ex_promo_no_overlap\n  EXCLUDE USING gist (sku_id WITH =, valid_period WITH &&);",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Partial Unique Index, Exclusion Constraint & Trigger",
          "objective": "Mở rộng bộ công cụ ràng buộc mạnh đặc thù của PostgreSQL.",
          "exercise": "1) Đọc PG Docs Ch.5.4 & Ch.11.8 (Partial Indexes).\n2) Lập bảng khi nào dùng CHECK vs UNIQUE vs EXCLUDE vs TRIGGER.\nDoD: Hiểu btree_gist và toán tử && kiểm tra giao nhau khoảng thời gian."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Ràng buộc 1 địa chỉ mặc định mỗi khách",
          "objective": "Khóa cứng quy tắc nghiệp vụ không cần khóa ứng dụng.",
          "exercise": "1) Viết Partial Unique Index uq_user_default_address ON addresses(user_id) WHERE is_default = TRUE.\n2) Test chèn 2 địa chỉ mặc định cùng user (lỗi) và 5 địa chỉ phụ is_default = FALSE (OK).\nDoD: Test pass đúng cả 2 trường hợp."
        },
        {
          "title": "Thực hành chuyên sâu 1: Chặn chồng lấp thời gian khuyến mãi",
          "objective": "Ngăn lỗi 2 chương trình giảm giá xung đột cùng SKU trong 1 thời điểm.",
          "exercise": "1) Tạo cột tstzrange (valid_period) và bật extension btree_gist.\n2) Thêm EXCLUDE USING gist (sku_id WITH =, valid_period WITH &&) và test chèn 2 khoảng đè nhau.\nDoD: DB tự từ chối khung giờ chồng lấp."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Trigger cập nhật updated_at & lịch sử trạng thái",
          "objective": "Tự động hóa audit thay đổi cơ bản ngay trong giao dịch ghi.",
          "exercise": "1) Viết trigger function tự gán NEW.updated_at = now().\n2) Viết trigger AFTER UPDATE OF status ON orders tự chèn bản ghi vào order_status_history.\nDoD: Đổi trạng thái đơn tự sinh đúng dòng lịch sử."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Bộ Negative Tests cho toàn bộ rules",
          "objective": "Xây dựng kiểm thử tự động chứng minh mọi rào chắn đều hoạt động.",
          "exercise": "1) Viết script DO $$ ... EXCEPTION WHEN unique_violation/check_violation ... $$ test 10 ca phạm luật.\n2) Mọi ca lỗi bị chặn mới tính test PASS.\nDoD: 10/10 negative test pass sạch."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Chốt trọn bộ DBML + DDL + Test shop_lab",
          "objective": "Gắn kết sơ đồ, code tạo bảng và bộ kiểm thử thành 1 gói nhất quán.",
          "exercise": "1) Cập nhật w17/shop_lab_full.sql + w17/negative_tests.sql.\n2) Chạy kiểm chứng toàn bộ trên database mới.\nDoD: Không lỗi cú pháp hay logic."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Ranh giới không nên dùng Trigger",
          "objective": "Tránh biến Trigger thành code ẩn khó debug.",
          "exercise": "1) Liệt kê 2 rule nên giữ ở Application/Saga thay vì Trigger (gửi email, gọi cổng thanh toán).\nDoD: Ghi chú ngắn lý do maintainability."
        }
      ]
    },
    "18": {
      "readings": [
        [
          "PostgreSQL Official Docs — Ch. 5.6 (Modifying Tables / ALTER TABLE)",
          "https://www.postgresql.org/docs/current/ddl-alter.html"
        ],
        [
          "PostgreSQL Official Docs — Ch. 8.12 (UUID) & Column Padding",
          "https://www.postgresql.org/docs/current/datatype-uuid.html"
        ]
      ],
      "codeHint": "-- W18: Thêm NOT NULL an toàn không khóa bảng lâu (Expand -> Validate)\nALTER TABLE core.orders ADD COLUMN currency TEXT;\nUPDATE core.orders SET currency = 'VND' WHERE currency IS NULL;\nALTER TABLE core.orders ADD CONSTRAINT ck_orders_currency_nn\n  CHECK (currency IS NOT NULL) NOT VALID;\nALTER TABLE core.orders VALIDATE CONSTRAINT ck_orders_currency_nn;\nALTER TABLE core.orders ALTER COLUMN currency SET NOT NULL;\nALTER TABLE core.orders DROP CONSTRAINT ck_orders_currency_nn;",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Chuyển Logical → Physical Design",
          "objective": "Hiểu byte alignment/padding 8-byte, BIGINT vs UUIDv4 vs UUIDv7.",
          "exercise": "1) So sánh kích thước & tốc độ insert của BIGINT (8B), UUIDv4 ngẫu nhiên (16B), UUIDv7 theo thời gian (16B).\n2) Sắp xếp cột 8-byte → 4-byte → 2-byte → 1-byte/varlena để giảm padding.\nDoD: Giải thích được 1 dòng bảng rộng có thể tiết kiệm 8–16 bytes."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Cấu trúc thư mục Migrations có phiên bản",
          "objective": "Quản lý tiến hóa schema như mã nguồn (Version-Controlled Schema).",
          "exercise": "1) Tách DDL thành migrations/V1__core_tables.sql, V2__constraints_indexes.sql, V3__seed_data.sql.\n2) Viết kèm thư mục rollback/ tương ứng.\nDoD: Mỗi file chỉ làm 1 trách nhiệm rõ ràng."
        },
        {
          "title": "Thực hành chuyên sâu 1: Thêm NOT NULL & Constraint an toàn",
          "objective": "Tránh ACCESS EXCLUSIVE lock kéo dài làm nghẽn hệ thống.",
          "exercise": "1) Thực hành mẫu: thêm cột nullable → backfill → CHECK ... NOT VALID → VALIDATE CONSTRAINT → SET NOT NULL.\n2) Xác minh bước VALIDATE không chặn đọc/ghi thường.\nDoD: Ghi chú rõ loại lock của từng câu ALTER."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Chạy migration runner theo dõi schema_migrations",
          "objective": "Tự động hóa triển khai tuần tự và chống chạy lặp file cũ.",
          "exercise": "1) Dùng Flyway (Docker) hoặc viết script Python runner quản lý bảng schema_migrations (version, checksum, applied_at).\n2) Thử chạy lại runner lần 2 → xác nhận bỏ qua file đã apply.\nDoD: 100% file chỉ chạy đúng 1 lần."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Refactor tách cột Expand–Contract",
          "objective": "Thay đổi cấu trúc cột mà không gây downtime cho phiên bản app cũ.",
          "exercise": "1) Mô phỏng tách full_name → first_name, last_name qua 3 bước Expand (thêm cột mới + dual write), Migrate (backfill), Contract (bỏ cột cũ).\nDoD: Có sơ đồ/script từng phase."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Chạy migration sạch bằng 1 lệnh",
          "objective": "Chuẩn hóa quy trình build DB giống môi trường CI/CD.",
          "exercise": "1) Viết Makefile hoặc shell script (make reset-db / make migrate) tích hợp Docker Compose PG 18.\nDoD: 1 lệnh dựng sạch từ DB rỗng lên V3."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Kiểm chứng tính tái lập (Reproducibility)",
          "objective": "Khẳng định không còn thao tác sửa tay bí mật trên IDE.",
          "exercise": "1) Xóa hẳn Docker volume, chạy lại từ V1 → V3 rồi diff pg_dump --schema-only với bản chuẩn.\nDoD: Schema khớp 100%."
        }
      ]
    },
    "19": {
      "readings": [
        [
          "Database Design for Mere Mortals 4th Ed — Ch. 13 (Reviewing Data Integrity)",
          "https://www.informit.com/store/database-design-for-mere-mortals-a-hands-on-guide-to-9780136788041"
        ],
        [
          "PostgreSQL Official Docs — Ch. 22 (Database Roles & Privileges)",
          "https://www.postgresql.org/docs/current/user-manag.html"
        ]
      ],
      "codeHint": "-- W19: Partial Unique Index tương thích Soft-Delete & view che thông tin PII\nCREATE UNIQUE INDEX uq_customers_email_active\nON core.customers(LOWER(email)) WHERE deleted_at IS NULL;\n\nCREATE VIEW core.v_customers_masked AS\nSELECT customer_id,\n       LEFT(email, 2) || '***@' || SPLIT_PART(email, '@', 2) AS email_masked,\n       created_at\nFROM core.customers WHERE deleted_at IS NULL;",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Chuẩn quản trị dữ liệu doanh nghiệp",
          "objective": "Nắm trọn Naming, Audit columns, Soft-delete vs Hard-delete, PII & Retention.",
          "exercise": "1) Ghi chú 4 trụ cột governance và hậu quả khi thiếu audit trail.\n2) Phân biệt Soft-delete (cần xử lý UNIQUE & index) vs Hard-delete (GDPR/lưu bảng archive).\nDoD: Chốt rõ bảng nào dùng soft-delete."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Ban hành file quy ước w19/db_standards.md",
          "objective": "Chuẩn hóa ngôn ngữ đặt tên cho toàn dự án và team.",
          "exercise": "1) Soạn quy ước: snake_case, số nhiều tên bảng, tiền tố idx_/uq_/fk_/ck_, hậu tố _at cho TIMESTAMPTZ, _id cho FK.\nDoD: Đủ 1 trang ngắn gọn, tra cứu nhanh."
        },
        {
          "title": "Thực hành chuyên sâu 1: Gắn cờ PII & tạo view che dữ liệu nhạy cảm",
          "objective": "Giảm rủi ro rò rỉ email/SĐT cho tài khoản phân tích báo cáo.",
          "exercise": "1) Đánh dấu cột PII trong Data Dictionary (email, phone, address_line).\n2) Tạo v_customers_masked che ký tự giữa email/SĐT cho analyst.\nDoD: Test đọc view không thấy email/SĐT thật."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: UNIQUE khi kết hợp Soft-delete",
          "objective": "Giải quyết tình huống khách xóa tài khoản xong đăng ký lại bằng chính email đó.",
          "exercise": "1) Tái hiện lỗi trùng email nếu đặt UNIQUE thường kèm cột deleted_at.\n2) Sửa bằng Partial Unique Index WHERE deleted_at IS NULL.\nDoD: Đăng ký lại email cũ đã soft-delete thành công."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Checklist Audit thiết kế 20 tiêu chí",
          "objective": "Xây dựng công cụ rà soát schema trước khi duyệt Pull Request.",
          "exercise": "1) Viết checklist 20 mục: FK đủ index? TIMESTAMPTZ? NUMERIC tiền? Không cascade bừa bãi? Không SELECT * view? Có created_at/updated_at?\nDoD: Đủ 20 câu chấm Pass/Fail rõ ràng."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Tự Audit shop_lab & viết V4__governance_fixes.sql",
          "objective": "Áp dụng ngay chuẩn quản trị vào dự án thật.",
          "exercise": "1) Chạy checklist 20 mục trên schema V1–V3.\n2) Sửa ít nhất 5 điểm phát hiện được thông qua file migration mới V4__governance_fixes.sql.\nDoD: Ghi rõ bảng Before/After 5 mục sửa."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Rà soát tuân thủ quy chuẩn mới",
          "objective": "Đảm bảo mọi bảng mới đều đạt chuẩn governance.",
          "exercise": "1) Kiểm tra lại naming của tất cả bảng/index/constraint trong pg_catalog.\nDoD: Không còn vi phạm chuẩn đặt tên."
        }
      ]
    },
    "20": {
      "readings": [
        [
          "ADR GitHub — Architecture Decision Records Guide",
          "https://adr.github.io/"
        ],
        [
          "Database Design for Mere Mortals 4th Ed — tổng hợp",
          "https://www.informit.com/store/database-design-for-mere-mortals-a-hands-on-guide-to-9780136788041"
        ]
      ],
      "codeHint": "# W20: Khung ADR ngắn cho Hồ sơ Database Design v1.0\n# ADR-001: Dùng BIGINT GENERATED ALWAYS AS IDENTITY làm PK nội bộ\n- Context: Cần PK nhỏ (8B), insert tuần tự giảm B-Tree fragmentation.\n- Options: (1) BIGINT IDENTITY, (2) UUIDv4, (3) UUIDv7.\n- Decision: BIGINT nội bộ + cột public_id UUIDv7 khi expose API.\n- Consequences: Nhỏ/nhanh, nhưng cần sinh public_id ở API tránh lộ số lượng đơn.",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Cấu trúc chuẩn Hồ sơ Database Design",
          "objective": "Tập hợp tư duy tài liệu kỹ thuật mà các reviewer senior kỳ vọng.",
          "exercise": "1) Phác khung 6 mục: Context, ERD, Data Dictionary, Constraints/Security, Growth Estimate, ADRs.\nDoD: Dàn ý mạch lạc sẵn sàng đổ dữ liệu W11–W19."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Ước tính tăng trưởng dữ liệu 12 tháng",
          "objective": "Chuyển kích thước 1 dòng thành con số dung lượng có căn cứ.",
          "exercise": "1) Lập bảng tính cho các bảng lớn (orders, order_items, status_history, payments): avg_row_bytes × rows_per_day × 365 × 1.5 (index overhead).\nDoD: Có con số tổng GiB/năm rõ ràng."
        },
        {
          "title": "Thực hành chuyên sâu 1: Viết 2 bản ADR thiết kế quan trọng",
          "objective": "Lưu vết lý do đằng sau quyết định thay vì chỉ lưu kết quả.",
          "exercise": "1) ADR-001: Chiến lược PK (BIGINT IDENTITY vs UUID).\n2) ADR-002: Lưu thuộc tính động sản phẩm (JSONB vs quan hệ/EAV).\nDoD: Mỗi ADR đủ Context, Options, Decision, Consequences."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Kiểm chứng toàn bộ ERD & test sạch",
          "objective": "Đảm bảo tài liệu khớp 100% với schema thực tế đang chạy.",
          "exercise": "1) Xuất lại ERD SVG/PNG cuối cùng từ DBML.\n2) Chạy reset DB từ V1 → V4 + negative tests W17 + kiểm tra view masked.\nDoD: 100% test pass."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Dọn dẹp cấu trúc GitHub repo",
          "objective": "Sắp xếp portfolio chuyên nghiệp dễ đọc cho người ngoài.",
          "exercise": "1) Tổ chức docs/erd, docs/adr, migrations/, tests/, README.md hướng dẫn chạy nhanh.\nDoD: Không sót file tạm hay script lỗi."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn thiện MP05 — Design Baseline v1.0",
          "objective": "Đóng gói trọn bộ sản phẩm thực hành Tháng 5 (MP05).",
          "exercise": "1) Xuất bản Hồ sơ Database Design v1.0, gắn git tag v2.0-q2.\nDoD: Nghiệm thu xong 3/3 checklist MP05."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Nghiệm thu Gate Q2",
          "objective": "Khép lại Quý 2 và sẵn sàng chuyển sang Tối ưu Hiệu năng Quý 3.",
          "exercise": "1) Tích đủ q2_a1..q2_a3 trong tab Tổng quan & 5 Quý.\nDoD: Baseline DB sẵn sàng nhận tải 1M–5M dòng."
        }
      ]
    },
    "21": {
      "readings": [
        [
          "PostgreSQL Official Docs — Ch. 14 (Using EXPLAIN)",
          "https://www.postgresql.org/docs/current/using-explain.html"
        ],
        [
          "Use The Index, Luke! — Performance Testing Intro",
          "https://use-the-index-luke.com/"
        ]
      ],
      "codeHint": "-- W21: Nạp 1M orders & đo EXPLAIN (ANALYZE, BUFFERS) baseline\nINSERT INTO core.orders(customer_id, status, total_amount, created_at)\nSELECT (1 + random()*99999)::bigint,\n       (ARRAY['pending','paid','shipped','cancelled'])[1 + (random()*3)::int],\n       round((50000 + random()*2000000)::numeric, 2),\n       now() - (random()*730 || ' days')::interval\nFROM generate_series(1, 1000000);\nANALYZE core.orders;",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Đọc hiểu EXPLAIN vs EXPLAIN (ANALYZE, BUFFERS)",
          "objective": "Phân biệt chi phí ước lượng vs thời gian và I/O thực thi thật.",
          "exercise": "1) Đọc PG Docs Ch.14.1.\n2) Giải thích ý nghĩa cost, rows, width, actual time, loops, Buffers shared hit/read/written.\nDoD: Đọc cây thực thi từ trong ra ngoài (nút lá trước)."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Bơm 1M dòng orders & 3M order_items",
          "objective": "Tạo tập dữ liệu đủ lớn để thấy rõ sự khác biệt hiệu năng.",
          "exercise": "1) Dùng generate_series nạp 1.000.000 orders và ~3.000.000 order_items trên PG 18.\n2) Chạy ANALYZE và kiểm tra kích thước \\dt+.\nDoD: Đủ số dòng thật, cập nhật xong thống kê."
        },
        {
          "title": "Thực hành chuyên sâu 1: Định nghĩa 5 truy vấn chuẩn benchmark",
          "objective": "Cố định bộ câu hỏi thực tế của shop_lab làm thước đo xuyên Q3.",
          "exercise": "1) Soạn 5 câu: (Q1) tìm đơn theo customer_id, (Q2) lọc status + khoảng ngày, (Q3) tìm khách theo LOWER(email), (Q4) join tổng đơn, (Q5) phân trang sâu.\nDoD: Lưu w21/bench_queries.sql."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Đo Baseline khi chưa tạo index phụ",
          "objective": "Ghi nhận đường cơ sở trước khi tối ưu để có số liệu so sánh khách quan.",
          "exercise": "1) Chạy EXPLAIN (ANALYZE, BUFFERS) cho Q1..Q5 (tạm bỏ index phụ ngoài PK).\n2) Lưu Execution Time, Planning Time, Buffers hit/read, Scan Type vào bảng.\nDoD: Có bảng Baseline đầy đủ 5 dòng."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Đo TPS nền bằng pgbench",
          "objective": "Chuyển từ đo 1 query sang đo tải đồng thời nhiều kết nối.",
          "exercise": "1) Tạo file custom pgbench script chứa Q1 & Q2.\n2) Chạy pgbench -c 10 -j 2 -T 30 ghi TPS và average latency.\nDoD: Biết cách đọc chỉ số TPS và latency trung bình."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Xuất w21/baseline_report.md",
          "objective": "Đóng gói báo cáo mốc gốc cho toàn bộ hành trình tuning.",
          "exercise": "1) Gom output EXPLAIN gốc của Q1..Q5, thông số máy (CPU/RAM/SSD) và kết quả pgbench.\nDoD: Commit báo cáo mốc sạch đẹp."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Giải thích Cold Cache vs Warm Cache",
          "objective": "Không bị đánh lừa khi đo query lặp lại lần 2 nhanh hơn lần 1.",
          "exercise": "1) So sánh buffers read vs hit giữa lần chạy đầu và lần 2.\n2) Ghi nhớ nguyên tắc chạy warm-up trước khi benchmark.\nDoD: Giải thích chuẩn vai trò shared_buffers & OS cache."
        }
      ]
    },
    "22": {
      "readings": [
        [
          "Database Internals (Alex Petrov) — Ch. 2–4 (B-Tree, Page Split)",
          "https://www.databass.dev/"
        ],
        [
          "Use The Index, Luke! — Anatomy of an Index",
          "https://use-the-index-luke.com/"
        ],
        [
          "PostgreSQL Official Docs — Ch. 11.1–11.2 (Index Types)",
          "https://www.postgresql.org/docs/current/indexes-types.html"
        ]
      ],
      "codeHint": "-- W22: So sánh B-Tree vs Hash Index & đo chi phí Write Amplification\nCREATE INDEX idx_orders_customer_id ON core.orders(customer_id);\nCREATE INDEX idx_customers_email_hash ON core.customers USING hash(email_hash);\n\n-- Kiểm tra dung lượng index tạo ra:\nSELECT indexname, pg_size_pretty(pg_relation_size(indexrelid))\nFROM pg_stat_user_indexes WHERE schemaname = 'core';",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Cấu trúc B+Tree vs Hash Index",
          "objective": "Hiểu vì sao B-Tree vừa lọc = vừa lọc khoảng/sort được, còn Hash chỉ =.",
          "exercise": "1) Đọc Use The Index, Luke! chương Anatomy of an Index.\n2) Vẽ cây B+Tree 3 tầng (root → branch → doubly-linked leaf nodes) và tự mô phỏng split node.\nDoD: Giải thích được độ phức tạp O(log N)."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Tạo B-Tree & Hash Index thật",
          "objective": "Quan sát mức giảm Execution Time trên tập 1M dòng.",
          "exercise": "1) Tạo B-Tree trên orders(customer_id) và Hash index trên cột email_hash.\n2) Chạy lại EXPLAIN (ANALYZE, BUFFERS) cho Q1 và ghi chênh lệch ms/buffers.\nDoD: Q1 chuyển từ Seq Scan sang Index Scan."
        },
        {
          "title": "Thực hành chuyên sâu 1: Phân biệt 4 kiểu Scan của PostgreSQL",
          "objective": "Đọc đúng hành vi quét dữ liệu trên execution plan.",
          "exercise": "1) Kích hoạt và chụp output: Seq Scan, Index Scan, Index Only Scan, Bitmap Index/Heap Scan.\n2) Ghi chú điều kiện để PG chọn từng loại.\nDoD: Giải thích rõ Bitmap Scan tránh I/O ngẫu nhiên lặp trang."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Đo Write Amplification khi thêm nhiều index",
          "objective": "Nhận thức rõ mặt trái của việc đánh index bừa bãi.",
          "exercise": "1) Tạo 2 bảng thử: 0 index vs 6 B-Tree index.\n2) Đo thời gian INSERT 50k dòng và tổng dung lượng pg_indexes_size của cả 2.\nDoD: Chứng minh ghi chậm đi và tốn đĩa rõ rệt."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Khi nào Seq Scan thắng Index Scan?",
          "objective": "Hết phản xạ \"cứ thấy Seq Scan là lỗi\".",
          "exercise": "1) Lọc orders WHERE status = 'paid' (25–50% bảng) có index vs không index.\n2) Kiểm chứng selectivity thấp làm đọc ngẫu nhiên đắt hơn đọc tuần tự.\nDoD: Nêu rõ ngưỡng ~10–20% tùy correlation."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Phân mảnh PK BIGINT vs UUIDv4",
          "objective": "Thực nghiệm hậu quả của random UUIDv4 lên B-Tree index.",
          "exercise": "1) Nạp 200k dòng vào 2 bảng: PK BIGINT tuần tự vs PK UUIDv4 ngẫu nhiên.\n2) So sánh thời gian nạp, kích thước index và số trang ghi.\nDoD: Báo cáo ngắn w22/btree_vs_uuid.md."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Bảng tra nhanh chọn loại Index PG",
          "objective": "Khóa tiêu chí chọn B-Tree / Hash / GIN / GiST / BRIN.",
          "exercise": "1) Viết bảng 5 dòng tóm tắt: kiểu dữ liệu phù hợp, toán tử hỗ trợ, ưu/nhược điểm.\nDoD: Thuộc lòng BRIN dùng cho dữ liệu sắp tuần tự lớn (created_at)."
        }
      ]
    },
    "23": {
      "readings": [
        [
          "Use The Index, Luke! — The Where Clause (Equality, Range, Functions)",
          "https://use-the-index-luke.com/sql/where-clause"
        ],
        [
          "PostgreSQL Official Docs — Ch. 11.3, 11.5–11.9 (Multicolumn, Partial, Covering)",
          "https://www.postgresql.org/docs/current/indexes-multicolumn.html"
        ]
      ],
      "codeHint": "-- W23: Composite ESR + Covering INCLUDE + Partial Index + Expression Index\nCREATE INDEX idx_orders_cust_status_dt\n  ON core.orders(customer_id, status, created_at DESC) INCLUDE (total_amount);\n\nCREATE INDEX idx_orders_pending_only\n  ON core.orders(created_at) WHERE status = 'pending';\n\nCREATE INDEX idx_customers_lower_email\n  ON core.customers(LOWER(email));",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Leftmost Prefix & quy tắc ESR",
          "objective": "Đặt đúng thứ tự cột trong Composite Index để tối ưu cả lọc lẫn sắp xếp.",
          "exercise": "1) Đọc Use The Index, Luke! phần Composite Indexes.\n2) Giải thích quy tắc Equality → Sort → Range kèm ví dụ truy vấn.\nDoD: Phân biệt khi nào index (a, b) không dùng được cho WHERE b = ?."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Test đảo thứ tự cột Composite Index",
          "objective": "Thấy tận mắt chênh lệch buffers read khi đặt Range trước Equality.",
          "exercise": "1) Test query WHERE customer_id = ? AND status = ? AND created_at >= ?.\n2) So sánh EXPLAIN của index (created_at, status, customer_id) vs (customer_id, status, created_at).\nDoD: Chứng minh ESR giảm mạnh dòng bị loại bỏ (Rows Removed by Filter)."
        },
        {
          "title": "Thực hành chuyên sâu 1: Covering Index (INCLUDE) & Heap Fetches = 0",
          "objective": "Đạt Index-Only Scan không cần chạm xuống bảng Heap.",
          "exercise": "1) Tạo index ... INCLUDE (total_amount), chạy VACUUM bảng orders.\n2) Chạy EXPLAIN (ANALYZE, BUFFERS) xác nhận Index Only Scan và Heap Fetches: 0.\nDoD: Giải thích vai trò Visibility Map của PostgreSQL."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Sửa 3 query không SARGable",
          "objective": "Tránh làm mù optimizer vì hàm, ép kiểu hoặc wildcard đầu.",
          "exercise": "1) Sửa LOWER(email) = ? (expression index), DATE(created_at) = ? (range nửa mở), LIKE '%abc%' (pg_trgm GIN index).\n2) So sánh thời gian trước/sau cả 3 câu.\nDoD: Không câu nào còn phải quét toàn bảng."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Partial Index tiết kiệm 90% dung lượng",
          "objective": "Chỉ đánh index lên tập con dữ liệu nóng hay truy vấn.",
          "exercise": "1) Tạo Partial Index WHERE status = 'pending' phục vụ worker quét đơn treo.\n2) So sánh kích thước đĩa với index toàn bảng orders.\nDoD: Xác nhận kích thước nhỏ hơn đáng kể và optimizer dùng đúng."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Tối ưu đủ 5 query mốc W21",
          "objective": "Đưa toàn bộ bộ truy vấn chuẩn lên tốc độ dưới ngưỡng ms.",
          "exercise": "1) Áp dụng các index đã học vào Q1..Q5 của W21.\n2) Lập bảng so sánh Before/After (ms, Buffers) vào w23/index_tuning.md.\nDoD: Cải thiện ít nhất 10× trên các câu lọc chọn lọc cao."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Vì sao OR hai cột gây BitmapOr/Seq Scan",
          "objective": "Nắm rõ cách đọc kế hoạch khi truy vấn dùng OR.",
          "exercise": "1) So sánh WHERE a = 1 OR b = 2 với UNION khi cần tối ưu cực đại.\nDoD: Hiểu trade-off giữa OR và UNION ALL."
        }
      ]
    },
    "24": {
      "readings": [
        [
          "Use The Index, Luke! — Join, Sorting/Grouping & Partial Results",
          "https://use-the-index-luke.com/sql/join"
        ],
        [
          "PostgreSQL Official Docs — Ch. 14 & Ch. 20 (work_mem)",
          "https://www.postgresql.org/docs/current/runtime-config-resource.html"
        ]
      ],
      "codeHint": "-- W24: Keyset Pagination (O(log N)) thay cho OFFSET sâu (O(N))\nSELECT order_id, customer_id, total_amount, created_at\nFROM core.orders\nWHERE (created_at, order_id) < ('2026-10-01 00:00:00+00', 500000)\nORDER BY created_at DESC, order_id DESC\nLIMIT 20;\n-- Cần index: (created_at DESC, order_id DESC)",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: 3 thuật toán Join & Sort tràn đĩa",
          "objective": "Hiểu bên trong optimizer khi ghép bảng và sắp xếp tập lớn.",
          "exercise": "1) Đọc Use The Index, Luke! chương Join Operations.\n2) So sánh điều kiện phù hợp & độ phức tạp của Nested Loop, Hash Join, Merge Join.\nDoD: Biết nhận ra dấu hiệu Sort tràn đĩa (external merge Disk)."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Kích hoạt cả 3 kiểu Join trên PG 18",
          "objective": "Đọc plan thực tế cho từng thuật toán thay vì chỉ học lý thuyết.",
          "exercise": "1) Viết 3 query kích hoạt Nested Loop (tập nhỏ + index), Hash Join (lớn × lớn), Merge Join (lớn đã có index sort).\n2) Chụp và chú thích node Join trên EXPLAIN.\nDoD: Có đủ 3 plan thực tế trong ghi chú."
        },
        {
          "title": "Thực hành chuyên sâu 1: Tự động tìm toàn bộ FK thiếu index",
          "objective": "Khắc phục nguyên nhân số 1 khiến DELETE bảng cha hoặc JOIN bị chậm.",
          "exercise": "1) Viết query đối chiếu pg_constraint (contype='f') vs pg_index để liệt kê FK chưa có index dẫn đầu.\n2) Bổ sung index cho các FK còn thiếu.\nDoD: Query kiểm tra trả 0 dòng thiếu index."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: OFFSET 800000 vs Keyset Pagination",
          "objective": "Chứng minh vì sao phân trang truyền thống sập ở trang sâu.",
          "exercise": "1) Đo EXPLAIN: OFFSET 800000 LIMIT 20 vs Keyset WHERE (created_at, order_id) < (?, ?) ORDER BY created_at DESC, order_id DESC LIMIT 20.\n2) Lưu chênh lệch thời gian (thường > 100×).\nDoD: Hiểu bắt buộc phải kèm tie-breaker duy nhất (order_id)."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Tinh chỉnh work_mem cục bộ",
          "objective": "Loại bỏ Sort spill xuống đĩa mà không làm tràn RAM toàn hệ thống.",
          "exercise": "1) Tạo query sort lớn để thấy \"external merge Disk\".\n2) Dùng SET LOCAL work_mem = '64MB'; chạy lại thấy chuyển thành \"quicksort Memory\".\nDoD: Nhớ work_mem áp theo từng node × số kết nối."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Benchmark phân trang trang 1 / 100 / 40.000",
          "objective": "Hoàn thiện bảng chứng cứ thuyết phục cho thiết kế API danh sách.",
          "exercise": "1) Đo cả OFFSET lẫn Keyset ở 3 độ sâu trang 1, 100, 40.000.\n2) Lưu báo cáo w24/pagination_join_bench.md.\nDoD: Keyset giữ latency phẳng ổn định."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: 3 nguyên tắc vàng thiết kế API phân trang",
          "objective": "Áp dụng ngay sang backend API sau này.",
          "exercise": "1) Viết lại 3 quy tắc: cấm OFFSET sâu, cursor có tie-breaker, tránh COUNT(*) chính xác mỗi request.\nDoD: Nêu được giải pháp đếm gần đúng reltuples khi cần."
        }
      ]
    },
    "25": {
      "readings": [
        [
          "Database Internals (Alex Petrov) — Ch. 5 (Transaction Processing & Recovery)",
          "https://www.databass.dev/"
        ],
        [
          "PostgreSQL Official Docs — Ch. 26 & 29 (Backup/Restore & WAL)",
          "https://www.postgresql.org/docs/current/backup.html"
        ]
      ],
      "codeHint": "# W25: Backup vật lý + chuẩn bị Point-in-Time Recovery (PITR)\npg_dump -Fc -d shop_lab -f shop_lab_2027.dump\npg_restore -d shop_restore_test --clean --if-exists shop_lab_2027.dump\n\n# Vật lý:\npg_basebackup -D /var/lib/postgresql/backup_base -Ft -z -P -X stream\n# Khi recovery: tạo file recovery.signal + set recovery_target_time = '2027-...'",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: ACID, Write-Ahead Logging (WAL) & Checkpoint",
          "objective": "Hiểu cơ chế PostgreSQL đảm bảo bền vững dữ liệu ngay cả khi mất điện đột ngột.",
          "exercise": "1) Đọc Database Internals Ch.5 & PG Docs Ch.29.1.\n2) Vẽ quy trình: sửa RAM buffer → ghi WAL → fsync → COMMIT → Checkpoint ghi Heap sau.\nDoD: Giải thích được LSN và ý nghĩa Redo recovery."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Kiểm tra cấu hình WAL trên PG 18",
          "objective": "Làm quen với các tham số vận hành cốt lõi.",
          "exercise": "1) Kiểm tra wal_level, archive_mode, checkpoint_timeout, max_wal_size, synchronous_commit.\n2) Chạy SELECT pg_current_wal_lsn(); trước và sau khi chèn 10k dòng.\nDoD: Ghi nhận đúng mức tăng LSN."
        },
        {
          "title": "Thực hành chuyên sâu 1: Logical Backup & Restore (pg_dump/pg_restore)",
          "objective": "Thực hành sao lưu chọn lọc theo định dạng custom nén được.",
          "exercise": "1) Chạy pg_dump -Fc tạo file backup shop_lab.\n2) Khôi phục sang database tạm shop_restore_test và đối chiếu số dòng 5 bảng chính.\nDoD: Số dòng khớp 100% giữa DB gốc và DB khôi phục."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Bật WAL Archive & pg_basebackup",
          "objective": "Chuẩn bị đầy đủ mảnh ghép để phục hồi tới từng giây cụ thể.",
          "exercise": "1) Cấu hình archive_mode = on và archive_command chép WAL vào thư mục cục bộ.\n2) Chạy pg_basebackup, ghi lại mốc T1 = now(), sau đó cố tình DELETE mất 10k đơn hàng.\nDoD: Có base backup sạch + file WAL lưu sự kiện DELETE."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Diễn tập Point-in-Time Recovery (PITR)",
          "objective": "Tự tay cứu dữ liệu bị xóa nhầm như DBA thực thụ.",
          "exercise": "1) Khôi phục base backup sang thư mục tạm, tạo recovery.signal và cấu hình recovery_target_time ngay trước T1.\n2) Khởi động instance tạm và kiểm chứng 10k đơn đã mất quay lại nguyên vẹn.\nDoD: Backup chưa test restore = chưa có backup."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn thiện MP06 — Index, Tx & Restore Runbook",
          "objective": "Đóng gói trọn bộ sản phẩm thực hành Tháng 6 (MP06).",
          "exercise": "1) Viết w25/mp06_backup_restore_runbook.md (script backup + các bước PITR + link benchmark W21–W24).\nDoD: Nghiệm thu xong 3/3 checklist MP06."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Đo RPO & RTO thực tế từ bài Lab",
          "objective": "Chuyển khái niệm lý thuyết thành chỉ số vận hành cụ thể.",
          "exercise": "1) Ghi rõ thời gian mất để restore (RTO) và lượng dữ liệu tối đa có thể mất (RPO) của kịch bản vừa diễn tập.\nDoD: Phân biệt rạch ròi RPO (mất dữ liệu) vs RTO (downtime)."
        }
      ]
    },
    "26": {
      "readings": [
        [
          "DDIA (Martin Kleppmann) — Ch. 7 (Transactions & Isolation Levels)",
          "https://dataintensive.net/"
        ],
        [
          "PostgreSQL Official Docs — Ch. 13.2 (Transaction Isolation)",
          "https://www.postgresql.org/docs/current/transaction-iso.html"
        ]
      ],
      "codeHint": "-- W26: Mở 2 cửa sổ psql song song (A và B) tái hiện Write Skew\n-- Bảng: on_call(doctor_id PK, on_duty BOOLEAN) — có >= 1 bác sĩ trực\nBEGIN ISOLATION LEVEL SERIALIZABLE; -- (Thay bằng REPEATABLE READ để thấy lỗi!)\nSELECT COUNT(*) FROM on_call WHERE on_duty = TRUE; -- Cả A & B đều thấy 2\n-- Phiên A: UPDATE on_call SET on_duty = FALSE WHERE doctor_id = 1;\n-- Phiên B: UPDATE on_call SET on_duty = FALSE WHERE doctor_id = 2;\nCOMMIT; -- Ở SERIALIZABLE, 1 phiên sẽ lỗi SQLSTATE 40001!",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: MVCC (xmin/xmax) & 4 mức cô lập ANSI",
          "objective": "Hiểu PostgreSQL triển khai đọc không khóa ghi và ghi không khóa đọc.",
          "exercise": "1) Đọc DDIA Ch.7 & PG Docs Ch.13.2.\n2) Lập bảng 4 mức ANSI SQL (Read Uncommitted → Serializable) và hành vi thật của PG (không có Dirty Read).\nDoD: Kiểm tra xmin/xmax của 1 dòng trước và sau UPDATE."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Xác nhận không có Dirty Read trên PG",
          "objective": "Trực tiếp thử nghiệm với 2 terminal psql song song.",
          "exercise": "1) Phiên A BEGIN; SET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED;.\n2) Phiên B sửa giá chưa COMMIT; phiên A đọc lại xác nhận vẫn thấy giá cũ.\nDoD: Chụp log 2 phiên chứng minh rõ ràng."
        },
        {
          "title": "Thực hành chuyên sâu 1: Tái hiện & sửa Non-Repeatable Read",
          "objective": "Thấy snapshot theo câu lệnh vs snapshot theo toàn transaction.",
          "exercise": "1) Ở Read Committed, phiên A đọc 2 lần trước/sau phiên B commit → ra 2 giá trị khác.\n2) Lặp lại ở Repeatable Read → phiên A thấy cùng 1 snapshot nhất quán.\nDoD: Hiểu lý do báo cáo tài chính nhiều câu SELECT cần Repeatable Read."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Tái hiện & sửa Lost Update",
          "objective": "Chống ghi đè mất lượt cập nhật khi 2 request chạy cùng lúc.",
          "exercise": "1) Phiên A & B cùng đọc stock=10 rồi đều UPDATE SET stock = 9.\n2) Sửa bằng atomic update (SET stock = stock - 1) hoặc Repeatable Read + retry khi gặp 40001.\nDoD: Kết quả cuối cùng phải là stock = 8."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Tái hiện Write Skew & SSI (Serializable)",
          "objective": "Nắm dị thường tinh vi mà Snapshot Isolation thông thường bỏ lọt.",
          "exercise": "1) Mô phỏng 2 bác sĩ cùng xin nghỉ trực (hoặc 2 đơn dùng 1 coupon cuối).\n2) Chứng minh Repeatable Read vẫn cho lọt lỗi, còn SERIALIZABLE chặn 1 phiên bằng lỗi 40001.\nDoD: Nhớ ứng dụng bắt buộc phải có retry loop cho lỗi 40001."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Kịch bản Lab 2 phiên có timeline",
          "objective": "Lưu vết từng bước chạy để ôn tập nhanh trước phỏng vấn.",
          "exercise": "1) Tổng hợp 4 thí nghiệm trên thành bảng timeline T1..T6 trong w26/isolation_anomalies_lab.md.\nDoD: Người khác đọc theo chạy tái hiện y hệt."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Chiến lược chọn Isolation Level",
          "objective": "Không lạm dụng Serializable cho mọi câu truy vấn.",
          "exercise": "1) Tóm tắt: mặc định Read Committed + atomic/FOR UPDATE; báo cáo đa câu dùng Repeatable Read; bất biến phức tạp dùng Serializable + retry.\nDoD: Rõ ràng trade-off độ chính xác vs throughput."
        }
      ]
    },
    "27": {
      "readings": [
        [
          "PostgreSQL Official Docs — Ch. 13.3 (Explicit Locking & Deadlocks)",
          "https://www.postgresql.org/docs/current/explicit-locking.html"
        ],
        [
          "DDIA — Ch. 7 (Lost Updates, Pessimistic vs Optimistic)",
          "https://dataintensive.net/"
        ]
      ],
      "codeHint": "-- W27: Job Queue song song an toàn với SKIP LOCKED\nWITH next_job AS (\n  SELECT job_id FROM core.job_queue\n  WHERE status = 'queued'\n  ORDER BY created_at\n  FOR UPDATE SKIP LOCKED\n  LIMIT 1\n)\nUPDATE core.job_queue q\nSET status = 'processing', locked_at = now()\nFROM next_job WHERE q.job_id = next_job.job_id\nRETURNING q.*;",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Table Locks, Row Locks & SKIP LOCKED",
          "objective": "Phân biệt các chế độ khóa dòng và tác động tới concurrency.",
          "exercise": "1) Đọc PG Docs Ch.13.3.\n2) Tóm tắt FOR UPDATE, FOR NO KEY UPDATE, FOR SHARE, NOWAIT, SKIP LOCKED.\nDoD: Biết vì sao FK update cần FOR KEY SHARE."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Quan sát khóa đang chờ bằng pg_locks",
          "objective": "Chẩn đoán trực tiếp tình trạng kẹt khóa khi vận hành.",
          "exercise": "1) Phiên A khóa 1 dòng chưa commit; phiên B sửa dòng đó bị treo.\n2) Phiên C chạy query join pg_locks & pg_stat_activity (pg_blocking_pids) tìm ra thủ phạm.\nDoD: Lưu sẵn câu query debug lock vào cheat sheet."
        },
        {
          "title": "Thực hành chuyên sâu 1: Cố ý tạo & triệt tiêu Deadlock",
          "objective": "Đọc hiểu log deadlock detector và chặn tận gốc bằng thứ tự khóa.",
          "exercise": "1) Phiên A khóa id=1 rồi xin id=2; phiên B khóa id=2 rồi xin id=1 → lỗi 40P01.\n2) Đọc log PG chi tiết, sửa bằng quy tắc khóa theo id tăng dần (ORDER BY id).\nDoD: Không còn phát sinh 40P01 sau khi sửa."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Pessimistic vs Optimistic Locking",
          "objective": "Chọn chiến lược khóa theo mức độ tranh chấp (contention).",
          "exercise": "1) Cài Optimistic Locking bằng cột version (WHERE id = ? AND version = ?).\n2) So sánh hiệu năng với FOR UPDATE ở kịch bản tranh chấp thấp vs tranh chấp cực cao.\nDoD: Nắm rõ Optimistic tránh giữ lock lâu khi user đọc màn hình."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Hàng đợi worker dùng SKIP LOCKED",
          "objective": "Dùng PostgreSQL làm job queue gọn nhẹ không trùng xử lý.",
          "exercise": "1) Tạo bảng job_queue nạp 100 job.\n2) Chạy 3 phiên đồng thời lấy job bằng FOR UPDATE SKIP LOCKED LIMIT 1 → xác nhận không worker nào trùng job.\nDoD: Đủ 100 job xử lý đúng 1 lần."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Test 20 kết nối tranh mua 5 SP cuối",
          "objective": "Kiểm chứng tuyệt đối chống bán âm (overselling).",
          "exercise": "1) Viết script Python/psql bắn 20 thread đồng thời mua 1 SP có stock = 5.\n2) Xác nhận đúng 5 đơn thành công, 15 đơn báo hết hàng, stock cuối = 0.\nDoD: Lưu w27/oversell_test.py & log chạy."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Phòng tránh lock DDL trên production",
          "objective": "Không để 1 câu ALTER TABLE làm treo toàn bộ web.",
          "exercise": "1) Tìm hiểu SET lock_timeout = '2s'; SET statement_timeout = '10s';.\n2) Ghi nhớ kịch bản lock queue khi ALTER chờ transaction dài.\nDoD: Đưa vào checklist deploy DB."
        }
      ]
    },
    "28": {
      "readings": [
        [
          "PostgreSQL Official Docs — Ch. 14.2 & 25 (Planner Statistics & Vacuuming)",
          "https://www.postgresql.org/docs/current/routine-vacuuming.html"
        ],
        [
          "PostgreSQL Official Docs — Ch. 28 / pg_stat_statements",
          "https://www.postgresql.org/docs/current/pgstatstatements.html"
        ]
      ],
      "codeHint": "-- W28: Extended Statistics cho 2 cột tương quan + kiểm tra dead tuples\nCREATE STATISTICS st_country_city (dependencies) ON country, city FROM core.addresses;\nANALYZE core.addresses;\n\nSELECT relname, n_live_tup, n_dead_tup, last_autovacuum\nFROM pg_stat_user_tables WHERE schemaname = 'core' ORDER BY n_dead_tup DESC;",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Statistics (MCV, Histogram, Correlation)",
          "objective": "Hiểu nguồn dữ liệu để Planner đoán số dòng (cardinality).",
          "exercise": "1) Đọc PG Docs Ch.14.2.\n2) Giải thích ý nghĩa most_common_vals, histogram_bounds, n_distinct, correlation.\nDoD: Hiểu vì sao estimated rows sai làm chọn nhầm Join."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Bật pg_stat_statements & soi pg_stats",
          "objective": "Mở mắt thần giám sát query thực tế của PostgreSQL.",
          "exercise": "1) Thêm shared_preload_libraries = 'pg_stat_statements', tạo extension.\n2) Xem nội dung pg_stats của orders.status và orders.created_at.\nDoD: Truy vấn được view pg_stat_statements."
        },
        {
          "title": "Thực hành chuyên sâu 1: Sửa ước lượng sai bằng Extended Statistics",
          "objective": "Khắc phục điểm mù giả định độc lập giữa 2 cột.",
          "exercise": "1) Tạo 2 cột tương quan chặt (country = 'VN', city = 'Ha Noi') và thấy rows ước lượng thấp xa thực tế.\n2) Chạy CREATE STATISTICS (dependencies) + ANALYZE → kiểm chứng estimate khớp lại.\nDoD: Ghi rõ con số estimate trước/sau."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Sinh Dead Tuples & Table Bloat",
          "objective": "Hiểu mặt trái lưu trữ phiên bản cũ của MVCC.",
          "exercise": "1) UPDATE lặp lại 100k dòng trên bảng thử, theo dõi n_dead_tup và pg_relation_size tăng vọt.\n2) Xác nhận bảng vẫn to dù số dòng logic không đổi.\nDoD: Quan sát trực tiếp bloat trên biểu đồ số liệu."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: VACUUM, Autovacuum & bảng 10M dòng",
          "objective": "Cấu hình đúng ngưỡng thu dọn để không ngập bloat.",
          "exercise": "1) Chạy VACUUM (VERBOSE, ANALYZE) và kiểm tra n_dead_tup giảm về 0.\n2) Tính toán: với scale_factor mặc định 0.2, bảng 10M dòng chờ tới 2M dead tuples mới chạy → tinh chỉnh scale_factor/threshold riêng cho bảng nóng.\nDoD: Hiểu công thức kích hoạt autovacuum."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Profiling workload hỗn hợp bằng pg_stat_statements",
          "objective": "Phát hiện top câu lệnh ngốn CPU/IO nhất hệ thống.",
          "exercise": "1) Dùng pgbench chạy tải hỗn hợp 80% đọc / 20% ghi trong 60 giây.\n2) Trích Top 5 query theo total_exec_time và mean_exec_time vào w28/stats_profile.md.\nDoD: Xác định đúng thủ phạm chiếm > 70% thời gian DB."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: VACUUM thường vs VACUUM FULL",
          "objective": "Tránh dùng nhầm lệnh gây downtime nặng.",
          "exercise": "1) Ghi rõ: VACUUM thường (không khóa đọc/ghi, tái sử dụng space), VACUUM FULL (khóa ACCESS EXCLUSIVE, viết lại bảng), và pg_repack thay thế.\nDoD: Không bao giờ chạy VACUUM FULL trên bảng nóng prod."
        }
      ]
    },
    "29": {
      "readings": [
        [
          "Use The Index, Luke! — Clustering & Partial Results",
          "https://use-the-index-luke.com/"
        ],
        [
          "SQL Antipatterns Vol. 1 — Index Shotgun & Implicit Columns",
          ""
        ]
      ],
      "codeHint": "-- W29: Tìm index thừa chưa bao giờ dùng (idx_scan = 0) & tránh N+1\nSELECT s.relname AS tbl, s.indexrelname AS idx,\n       s.idx_scan, pg_size_pretty(pg_relation_size(s.indexrelid)) AS size\nFROM pg_stat_user_indexes s\nJOIN pg_index i ON s.indexrelid = i.indexrelid\nWHERE s.idx_scan = 0 AND NOT i.indisunique AND NOT i.indisprimary\nORDER BY pg_relation_size(s.indexrelid) DESC;",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Quy trình 6 bước \"Phòng khám hiệu suất\"",
          "objective": "Chuẩn hóa cách triage lỗi chậm thay vì đoán mò.",
          "exercise": "1) Vẽ quy trình: Symptom → pg_stat_statements → EXPLAIN (ANALYZE, BUFFERS) → Root Cause → Hypothesis → Measure Before/After.\nDoD: Ghi thành checklist đầu trang w29/."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Bệnh án #1 — Dashboard quét 3M dòng",
          "objective": "Sửa câu báo cáo nặng bằng pre-aggregation / Materialized View.",
          "exercise": "1) Chạy query tổng hợp doanh thu danh mục theo tháng trên 3M order_items (chậm).\n2) Dựng bảng summary ngày hoặc Materialized View có unique index (REFRESH CONCURRENTLY).\nDoD: Latency giảm từ hàng giây xuống < 10ms."
        },
        {
          "title": "Thực hành chuyên sâu 1: Bệnh án #2 — Diệt tận gốc N+1 Query",
          "objective": "Triệt tiêu thảm họa 1 query cha kéo theo 100 query con.",
          "exercise": "1) Mô phỏng script Python lặp qua 100 đơn và query order_items từng cái một (đo tổng thời gian).\n2) Gộp thành 1 query JOIN hoặc WHERE order_id = ANY($1).\nDoD: Thời gian và round-trip giảm mạnh (> 20×)."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Bệnh án #3 — Connection Churn & Pooling",
          "objective": "Hiểu chi phí fork process nặng của PostgreSQL khi mở kết nối liên tục.",
          "exercise": "1) Đo benchmark script liên tục mở/đóng connection vs dùng connection pool cố định 10–20 kết nối (hoặc PgBouncer transaction mode).\nDoD: Ghi nhận sự khác biệt throughput rõ rệt."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Bệnh án #4 — SELECT * & dọn index thừa",
          "objective": "Giảm băng thông, mất Index-Only Scan và chi phí ghi dư thừa.",
          "exercise": "1) So sánh EXPLAIN giữa SELECT * vs chỉ lấy 3 cột cần thiết.\n2) Chạy query tìm index idx_scan = 0 (bỏ qua PK/UNIQUE) và kiểm tra lý do trước khi drop.\nDoD: Dọn ít nhất 1 index trùng/không dùng."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn thiện 5 \"Bệnh án Hiệu suất\"",
          "objective": "Đóng gói case study thực tế có bằng chứng số đo.",
          "exercise": "1) Viết w29/performance_cases.md gồm Symptom, Plan Before, Nguyên nhân, Sửa đổi, Plan After, % cải thiện cho 5 case (thêm case implicit cast/missing FK index).\nDoD: Đủ 5/5 bệnh án có số liệu thật."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Runbook 10 bước khi DB CPU chạm 95%",
          "objective": "Sẵn sàng ứng cứu sự cố production.",
          "exercise": "1) Viết checklist ngắn: kiểm tra pg_stat_activity → long queries → locks → replication/autovacuum → IO wait → cancel/kill an toàn → hot index.\nDoD: Lưu dùng ngay khi cần."
        }
      ]
    },
    "30": {
      "readings": [
        [
          "PostgreSQL Official Docs — Ch. 20.4 (Resource Consumption)",
          "https://www.postgresql.org/docs/current/runtime-config-resource.html"
        ],
        [
          "Use The Index, Luke! — tổng hợp Tuning",
          "https://use-the-index-luke.com/"
        ]
      ],
      "codeHint": "-- W30: So sánh cấu hình SSD tiêu chuẩn & Materialized View REFRESH CONCURRENTLY\nSHOW shared_buffers;\nSHOW effective_cache_size;\nSHOW work_mem;\nSHOW random_page_cost; -- SSD hiện đại thường đặt 1.1 thay vì 4.0 (HDD)\n\nCREATE UNIQUE INDEX uq_mv_daily_rev ON core.mv_daily_revenue(rev_date);\nREFRESH MATERIALIZED VIEW CONCURRENTLY core.mv_daily_revenue;",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: 4 tham số RAM/I/O quan trọng nhất trên SSD",
          "objective": "Biết cách tính tham số cơ bản thay vì giữ cấu hình mặc định nhỏ xíu.",
          "exercise": "1) Đọc PG Docs Ch.20.4 về shared_buffers (~25% RAM), effective_cache_size (~50–75% RAM), work_mem, random_page_cost (1.1 cho SSD).\nDoD: Giải thích được tác động từng tham số tới Planner."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Script benchmark đo p50 / p95 / p99 / TPS",
          "objective": "Đo phân vị thay vì giá trị trung bình dễ che giấu điểm chậm.",
          "exercise": "1) Viết script Python (hoặc pgbench) chạy 5 query trọng yếu lặp 200 lần và xuất p50, p95, p99, TPS.\nDoD: Có bảng output CSV/Markdown tự động."
        },
        {
          "title": "Thực hành chuyên sâu 1: A/B Test cấu hình bộ nhớ & chi phí SSD",
          "objective": "Kiểm chứng tác động tinh chỉnh dựa trên số đo thực tế.",
          "exercise": "1) Chạy benchmark trước (mặc định Docker) vs sau (tăng shared_buffers, work_mem, random_page_cost=1.1).\n2) So sánh sự thay đổi của p95 và plan choice.\nDoD: Kết luận khách quan cấu hình nào có lợi thật."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Đánh đổi phi chuẩn hóa có kiểm soát",
          "objective": "Biết khi nào nên lưu sẵn cột tổng hợp thay vì tính lại mỗi lần đọc.",
          "exercise": "1) So sánh lưu orders.item_count/total_amount (cập nhật lúc ghi) vs SUM(order_items) lúc đọc trên 1M đơn.\n2) Nêu quy tắc chống lệch số (cập nhật chung 1 TX + đối soát định kỳ).\nDoD: Có bảng so sánh đọc nhanh hơn vs rủi ro đồng bộ."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Chốt migrations V5 & V6 tối ưu",
          "objective": "Đưa toàn bộ cải tiến Q3 vào mã nguồn migrations chuẩn.",
          "exercise": "1) Gom index chuẩn thành V5__perf_indexes.sql và Materialized Views thành V6__mat_views.sql.\n2) Đảm bảo CREATE INDEX dùng CONCURRENTLY (ghi chú khi chạy ngoài block TX).\nDoD: Chạy sạch trên bản DB benchmark."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn thiện MP07 — Báo cáo Phòng khám Hiệu suất",
          "objective": "Đóng gói trọn bộ sản phẩm thực hành Tháng 7 (MP07).",
          "exercise": "1) Xuất w30/mp07_performance_clinic.md tổng hợp toàn bộ Before/After, p50/p95/p99, top fixes và bài học.\nDoD: Nghiệm thu xong 3/3 checklist MP07."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Rà soát ROI từng index đã thêm",
          "objective": "Tránh để lại index tốn đĩa không phục vụ query nào.",
          "exercise": "1) Với từng index trong V5, ghi rõ câu query nào dùng nó và tốc độ ghi giảm bao nhiêu %.\nDoD: Không tồn tại index \"để đó cho chắc\"."
        }
      ]
    },
    "31": {
      "readings": [
        [
          "DDIA (Martin Kleppmann) — Ch. 2 (Data Models & Query Languages)",
          "https://dataintensive.net/"
        ],
        [
          "PostgreSQL Official Docs — Ch. 8.14 (JSON/JSONB Types)",
          "https://www.postgresql.org/docs/current/datatype-json.html"
        ]
      ],
      "codeHint": "-- W31: JSONB Containment (@>) tăng tốc bằng GIN jsonb_path_ops\nCREATE INDEX idx_products_specs_gin\n  ON core.products_ext USING gin (specs jsonb_path_ops);\n\nSELECT product_id, specs->>'cpu' AS cpu\nFROM core.products_ext\nWHERE specs @> '{\"brand\": \"Apple\", \"ram_gb\": 16}'::jsonb;",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: 4 họ NoSQL & bài toán Polyglot Persistence",
          "objective": "Chọn mô hình dữ liệu theo access pattern thay vì chạy theo xu hướng.",
          "exercise": "1) Đọc DDIA Ch.2.\n2) Lập bảng so sánh 5 mô hình: Relational, Document, Key-Value, Wide-Column, Graph (1 use-case chuẩn & 1 anti-pattern cho mỗi loại).\nDoD: Nắm vững thế mạnh/yếu từng mô hình."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Thực hành truy vấn PostgreSQL JSONB",
          "objective": "Dùng thành thạo JSONB cho thông số động sản phẩm đa ngành hàng.",
          "exercise": "1) Nạp 300k sản phẩm vào products_ext(specs JSONB) gồm laptop/áo/sách.\n2) Chạy truy vấn dùng ->, ->>, @>, ?, ?| và jsonb_set().\nDoD: Phân biệt rõ -> (trả JSONB) vs ->> (trả TEXT)."
        },
        {
          "title": "Thực hành chuyên sâu 1: GIN Index (jsonb_ops vs jsonb_path_ops)",
          "objective": "Tối ưu tìm kiếm sâu bên trong tài liệu JSONB.",
          "exercise": "1) So sánh kích thước đĩa & EXPLAIN tốc độ @> giữa không index, GIN mặc định và GIN jsonb_path_ops.\n2) Kiểm chứng jsonb_path_ops nhỏ hơn và nhanh hơn cho @> nhưng không hỗ trợ toán tử ?.\nDoD: Có số đo cụ thể cả 3 trường hợp."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Benchmark JSONB vs bảng quan hệ",
          "objective": "Đánh giá khách quan hiệu năng khi dữ liệu cần JOIN hoặc cập nhật thường xuyên.",
          "exercise": "1) Chạy 3 bài test trên 300k SP: (a) lọc 2 thuộc tính, (b) tính AVG giá theo thương hiệu, (c) UPDATE 1 field nhỏ.\n2) Ghi nhận chi phí rewrite TOAST/JSONB khi cập nhật.\nDoD: Báo cáo rõ khi nào dùng Hybrid (cột cứng + JSONB)."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Dựng cây danh mục ltree & kiểm chứng schema JSON",
          "objective": "Áp dụng công cụ chuyên biệt PostgreSQL để giải bài toán phân cấp/validation.",
          "exercise": "1) Thử extension ltree (path kiểu electronics.laptops.gaming) và so sánh truy vấn con cháu với Recursive CTE.\n2) Thêm CHECK kiểm tra các khóa bắt buộc trong JSONB (specs ? 'brand').\nDoD: Chạy truy vấn con cháu dưới vài ms."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Ma trận chọn DB cho 5 tính năng shop_lab",
          "objective": "Ra quyết định kiến trúc có luận cứ cho hệ thống đa chức năng.",
          "exercise": "1) Lập w31/polyglot_matrix.md cho: Giỏ hàng, Đơn hàng, Thông số SP, Log sự kiện, Gợi ý bạn bè/sản phẩm.\n2) Chốt rõ công nghệ + lý do không chọn phương án khác.\nDoD: Tài liệu thuyết phục, không chạy theo hype."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Khi nào nên giữ 100% ở PostgreSQL?",
          "objective": "Tránh phức tạp hóa vận hành quá sớm (premature polyglot).",
          "exercise": "1) Liệt kê 3 chi phí ẩn khi thêm 1 DB mới (backup, monitoring, consistency, kỹ năng team).\nDoD: Có nguyên tắc rõ ràng để phản biện kiến trúc."
        }
      ]
    },
    "32": {
      "readings": [
        [
          "DDIA — Ch. 3 (Storage & Retrieval: LSM-Tree vs B-Tree)",
          "https://dataintensive.net/"
        ],
        [
          "Database Internals — Ch. 6–7 (LSM-Trees, SSTables, Compaction)",
          "https://www.databass.dev/"
        ]
      ],
      "codeHint": "# W32: Mô phỏng so sánh Read/Write/Space Amplification giữa B-Tree và LSM-Tree\n# Workload: Ghi log 100.000 events/giây (append-only) vs cập nhật số dư ngẫu nhiên\n# - B-Tree (PG Heap + Index): Update-in-place/MVCC -> đọc nhanh, random write nhiều\n# - LSM-Tree (RocksDB/Cassandra): MemTable -> flush tuần tự SSTable + Bloom Filter -> ghi cực nhanh",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Kiến trúc LSM-Tree (MemTable, WAL, SSTable)",
          "objective": "Hiểu tại sao NoSQL ghi cực nhanh nhờ biến ghi ngẫu nhiên thành ghi tuần tự.",
          "exercise": "1) Đọc DDIA Ch.3.\n2) Vẽ sơ đồ: Write → WAL + MemTable → Immutable MemTable → SSTable L0/L1/L2 + Compaction.\nDoD: Hiểu 2 chiến lược Compaction: Size-Tiered vs Leveled."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Cơ chế Bloom Filter tránh đọc đĩa vô ích",
          "objective": "Nắm nguyên lý cấu trúc xác suất không có False Negative.",
          "exercise": "1) Vẽ/mô tả 1 Bloom Filter 10 bit với 3 hàm hash.\n2) Tự kiểm chứng xác suất False Positive và lý do LSM tra Bloom Filter trước khi mở SSTable.\nDoD: Trả lời chuẩn \"có thể tồn tại\" vs \"chắc chắn không có\"."
        },
        {
          "title": "Thực hành chuyên sâu 1: Viết Bitcask mini Append-Only bằng Python",
          "objective": "Tự tay xây engine lưu trữ Key-Value tối giản để hiểu sâu bản chất.",
          "exercise": "1) Viết w32/mini_bitcask.py hỗ trợ set(k, v) ghi nối file + hash index in-memory (key → offset), get(k) seek trực tiếp, và compact().\n2) Test ghi/đọc/xóa (tombstone) 1.000 khóa.\nDoD: Khôi phục được hash index sau khi khởi động lại script."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: 3 hệ số Amplification (RUM Conjecture)",
          "objective": "So sánh trade-off toán học giữa B-Tree và LSM-Tree.",
          "exercise": "1) Lập bảng đánh giá Read / Write / Space Amplification của B-Tree vs LSM-Tree.\n2) Giải thích vì sao range query trên nhiều tầng SSTable chậm hơn B+Tree.\nDoD: Đủ 3 tiêu chí có dẫn chứng."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Thực nghiệm Write-heavy trên PG & Python",
          "objective": "Kiểm chứng lợi thế I/O tuần tự bằng số đo thực tế.",
          "exercise": "1) Đo tốc độ ghi 50k bản ghi trên mini_bitcask (append) vs bảng PG có 3 B-Tree index.\n2) Đo dung lượng đĩa trước và sau compact().\nDoD: Ghi chú kết quả khách quan kèm giải thích fsync."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Tài liệu w32/storage_engines_compare.md",
          "objective": "Đúc kết góc nhìn internels phục vụ chọn DB & thiết kế log.",
          "exercise": "1) Tổng hợp sơ đồ LSM, bảng RUM, benchmark Bitcask vs PG và danh sách DB dùng B-Tree/LSM (PG, MySQL InnoDB vs Cassandra, RocksDB, ClickHouse).\nDoD: Hoàn thiện đầy đủ và dễ tra cứu."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Giải thích Tombstone trong LSM-Tree",
          "objective": "Hiểu tại sao lệnh DELETE trong LSM lại tốn thêm đĩa trước compaction.",
          "exercise": "1) Viết ngắn 5 dòng giải thích Tombstone & rủi ro đọc chậm khi quét qua hàng triệu tombstone.\nDoD: Không nhầm với VACUUM của PostgreSQL."
        }
      ]
    },
    "33": {
      "readings": [
        [
          "DDIA — Ch. 5 (Replication: Leader-Follower, Lag & Failover)",
          "https://dataintensive.net/"
        ],
        [
          "PostgreSQL Official Docs — Ch. 27 (High Availability & Streaming Replication)",
          "https://www.postgresql.org/docs/current/high-availability.html"
        ]
      ],
      "codeHint": "-- W33: Kiểm tra trạng thái Streaming Replication trên Primary & Lag trên Replica\n-- Trên Primary:\nSELECT application_name, state, sync_state,\n       pg_wal_lsn_diff(pg_current_wal_lsn(), replay_lsn) AS replay_lag_bytes\nFROM pg_stat_replication;\n\n-- Trên Replica:\nSELECT pg_is_in_recovery(), now() - pg_last_xact_replay_timestamp() AS lag;",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Streaming Replication (Sync vs Async)",
          "objective": "Hiểu rõ luồng nhân bản WAL và đánh đổi giữa độ trễ và mất mát dữ liệu.",
          "exercise": "1) Đọc DDIA Ch.5 & PG Docs Ch.27.2.\n2) Vẽ sơ đồ Primary → walsender → network → walreceiver → Replica (apply WAL).\nDoD: Phân biệt Async, Sync (quorum) và nguy cơ Split-Brain."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Dựng Primary + 1 Read Replica bằng Docker",
          "objective": "Tự tay vận hành cụm nhân bản PostgreSQL 18 thật trên máy cá nhân.",
          "exercise": "1) Viết docker-compose.yml gồm pg_primary và pg_replica (pg_basebackup + primary_conninfo + hot_standby=on).\n2) Khởi chạy và kiểm tra pg_stat_replication trên Primary.\nDoD: state = streaming, ghi ở Primary đọc thấy ngay ở Replica."
        },
        {
          "title": "Thực hành chuyên sâu 1: Kiểm chứng Read-Only & đo Replication Lag",
          "objective": "Quan sát trực tiếp độ trễ nhân bản khi có tải ghi lớn.",
          "exercise": "1) Thử INSERT trên Replica → xác nhận bị từ chối (read-only transaction).\n2) Bơm 200k dòng vào Primary trong khi terminal khác lặp query lag bytes/seconds.\nDoD: Lưu số liệu lag đỉnh điểm."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: 3 dị thường Replication Lag & cách xử lý",
          "objective": "Biết cách bảo vệ trải nghiệm người dùng khi Replica bị trễ.",
          "exercise": "1) Tóm tắt: Read-your-own-writes (vừa sửa xong F5 mất), Monotonic reads (nhảy lùi thời gian), Consistent prefix reads.\n2) Ghi cách giải (đọc từ primary cho owner trong X giây, sticky session).\nDoD: Áp dụng được vào luồng tạo đơn shop_lab."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Diễn tập Failover thủ công (Promote Replica)",
          "objective": "Nắm quy trình cứu hệ thống khi Primary chết thật.",
          "exercise": "1) Dừng container pg_primary.\n2) Promote pg_replica bằng SELECT pg_promote(); và thử ghi đơn hàng mới vào Replica vừa lên Primary.\nDoD: Hệ thống nhận ghi trở lại bình thường."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Runbook Replication & phòng chống Split-Brain",
          "objective": "Đóng gói tài liệu HA cơ bản vào repo.",
          "exercise": "1) Viết w33/replication_runbook.md (Docker Compose, lệnh kiểm lag, promote, fencing/STONITH tránh 2 primary).\nDoD: Người khác dựng lại được cụm từ file hướng dẫn."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Replication Slot làm đầy đĩa Primary?",
          "objective": "Nhận diện rủi ro vận hành kinh điển khi Replica sập lâu ngày.",
          "exercise": "1) Giải thích max_slot_wal_keep_size và lý do phải cảnh báo replication lag.\nDoD: Đưa vào checklist vận hành."
        }
      ]
    },
    "34": {
      "readings": [
        [
          "DDIA — Ch. 6 (Partitioning / Sharding & Hot Spots)",
          "https://dataintensive.net/"
        ],
        [
          "PostgreSQL Official Docs — Ch. 5.12 (Table Partitioning)",
          "https://www.postgresql.org/docs/current/ddl-partitioning.html"
        ]
      ],
      "codeHint": "-- W34: Range Partitioning bảng events theo tháng trên PostgreSQL 18\nCREATE TABLE core.events (\n  event_id BIGINT GENERATED ALWAYS AS IDENTITY,\n  user_id BIGINT NOT NULL,\n  event_type TEXT NOT NULL,\n  payload JSONB NOT NULL DEFAULT '{}'::jsonb,\n  created_at TIMESTAMPTZ NOT NULL,\n  PRIMARY KEY (event_id, created_at)\n) PARTITION BY RANGE (created_at);\n\nCREATE TABLE core.events_2026_11 PARTITION OF core.events\n  FOR VALUES FROM ('2026-11-01 00:00+07') TO ('2026-12-01 00:00+07');",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Partitioning nội bộ vs Sharding phân tán",
          "objective": "Phân biệt rõ chia bảng trên 1 node (PostgreSQL Partitioning) vs chia ra nhiều máy (Sharding).",
          "exercise": "1) Đọc PG Docs Ch.5.12 & DDIA Ch.6.\n2) Liệt kê 3 kiểu Partition: Range, List, Hash và giới hạn PK/UNIQUE phải chứa partition key.\nDoD: Giải thích được khi nào thực sự cần shard."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Chia bảng events 5M dòng theo tháng",
          "objective": "Tối ưu quản lý vòng đời dữ liệu log/sự kiện lớn.",
          "exercise": "1) Tạo bảng events PARTITION BY RANGE (created_at) gồm 12 partition tháng + 1 DEFAULT partition.\n2) Nạp 5M dòng rải đều 12 tháng bằng generate_series.\nDoD: Dữ liệu vào đúng partition con (kiểm tra tableoid::regclass)."
        },
        {
          "title": "Thực hành chuyên sâu 1: Kiểm chứng Partition Pruning & Archive tức thì",
          "objective": "Thấy sức mạnh loại bỏ 11/12 phân vùng và xóa dữ liệu cũ trong 1ms.",
          "exercise": "1) Chạy EXPLAIN (ANALYZE, BUFFERS) lọc 1 tháng cụ thể (chỉ quét 1 partition) vs không lọc ngày.\n2) Test DETACH PARTITION CONCURRENTLY cho tháng cũ nhất (so với DELETE hàng trăm nghìn dòng).\nDoD: Chụp plan chứng minh Pruning hoạt động."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Chọn Shard Key & tránh Hot Partition",
          "objective": "Thiết kế chiến lược chia cụm không bị lệch tải (skew).",
          "exercise": "1) Đánh giá 3 ứng viên shard key cho shop_lab (created_at, customer_id, order_id) về độ đều, scatter-gather query và hotspot Flash Sale.\n2) Thiết kế Consistent Hashing ring trên giấy/Python để giảm di chuyển dữ liệu khi thêm node.\nDoD: Chọn rõ shard key tối ưu kèm phương án chống hot celebrity key."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Global vs Local Secondary Index khi Sharding",
          "objective": "Hiểu khó khăn lớn nhất khi phải query không kèm shard key.",
          "exercise": "1) Tóm tắt Local Index (scatter-gather khi đọc, ghi nhanh) vs Global Index (đọc 1 shard, ghi phân tán chậm).\n2) Ghi chú lưu ý khi nào dùng Redis/OpenSearch làm read index ngoài.\nDoD: Trả lời thuyết phục trong thiết kế hệ thống."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Tài liệu w34/sharding_design.md",
          "objective": "Hoàn thiện bằng chứng Partitioning thật + bản thiết kế Sharding.",
          "exercise": "1) Ghép code partition 5M dòng, EXPLAIN pruning, detach benchmark và sơ đồ 4-shard + Consistent Hashing.\nDoD: Lưu gọn gàng lên Git."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Rủi ro quá nhiều partition con",
          "objective": "Không chia nhỏ quá mức làm planner tốn thời gian lập kế hoạch.",
          "exercise": "1) Ghi chú ngưỡng thực tế (tránh hàng nghìn partition trên 1 node, giữ Planning Time nhỏ) và tự động tạo partition tháng tiếp theo (pg_partman).\nDoD: Hiểu trọn vẹn mặt lợi/hại."
        }
      ]
    },
    "35": {
      "readings": [
        [
          "DDIA — Ch. 9 (Consistency & Consensus: Linearizability, CAP, Quorum)",
          "https://dataintensive.net/"
        ],
        [
          "PostgreSQL Official Docs — Ch. 27 (HA Architecture)",
          "https://www.postgresql.org/docs/current/high-availability.html"
        ]
      ],
      "codeHint": "# W35: Công thức Quorum N-W-R & bảng phân loại CP vs AP cho shop_lab\n# Strong overlap condition: W + R > N (ví dụ N=3, W=2, R=2)\n# - Inventory / Payment Balance -> ưu tiên CP (tránh oversell / chi tiêu đúp)\n# - Shopping Cart / Product View Count / Feed -> ưu tiên AP (sẵn sàng cao, eventual)\n# - Order Read Status -> Eventual vài giây chấp nhận được",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: CAP Theorem, PACELC & Strong vs Eventual",
          "objective": "Hiểu đúng CAP (chỉ xảy ra khi đứt mạng Partition) và mở rộng PACELC.",
          "exercise": "1) Đọc DDIA Ch.9 (phần đầu).\n2) Vẽ ví dụ tình huống 2 datacenter bị cắt cáp: chọn dừng ghi (CP) hay cho ghi lệch rồi hòa giải (AP).\nDoD: Hết hiểu lầm \"chọn 2 trong 3 lúc bình thường\"."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Mô phỏng Quorum N=3, W=2, R=2",
          "objective": "Kiểm chứng bằng code Python khi nào đảm bảo đọc thấy bản ghi mới nhất.",
          "exercise": "1) Viết w35/quorum_sim.py mô phỏng 3 replica, cho phép cấu hình W, R và 1 node lỗi/trễ.\n2) Thử cặp (W=1, R=1) thấy stale read vs (W=2, R=2) luôn giao nhau 1 node mới nhất.\nDoD: Minh họa rõ ràng kèm version timestamp."
        },
        {
          "title": "Thực hành chuyên sâu 1: Phân loại CP/AP cho 8 luồng shop_lab",
          "objective": "Đưa lý thuyết phân tán vào quyết định kinh doanh thực tế.",
          "exercise": "1) Phân tích 8 luồng: Thanh toán, Trừ tồn kho, Áp voucher, Tạo đơn, Xem danh mục, Giỏ hàng, Đánh giá sao, Đếm lượt xem.\n2) Ghi rõ: yêu cầu độ trễ, chấp nhận stale không, CP hay AP, cơ chế hòa giải.\nDoD: Đủ 8 dòng có lập luận chặt chẽ."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Đồng hồ vật lý (NTP Skew) vs Logical Clock",
          "objective": "Tại sao không bao giờ tin timestamp máy khác cho Last-Write-Wins.",
          "exercise": "1) Đọc lại bẫy clock skew trong DDIA Ch.8–9.\n2) Minh họa 2 sự kiện A xảy ra trước B nhưng máy B chậm giờ → LWW xóa mất B; giới thiệu Lamport/Vector Clock hoặc fencing token.\nDoD: Nêu được hậu quả dùng đồng hồ tường giải xung đột."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Chốt Architecture Benchmark & Partition",
          "objective": "Kiểm tra tổng thể toàn bộ tài liệu Q3 trước khi đóng gói MP08.",
          "exercise": "1) Kiểm tra lại docker-compose replica (W33), script partition 5M dòng (W34) và JSONB bench (W31).\nDoD: Toàn bộ lab Q3 chạy tái lập sạch."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn thiện MP08 & gắn tag v3.0-q3",
          "objective": "Đóng gói trọn bộ sản phẩm thực hành Tháng 8 (MP08).",
          "exercise": "1) Xuất w35/mp08_distributed_data_summary.md + bảng CP/AP + kết luận PACELC.\nDoD: Nghiệm thu xong 3/3 checklist MP08 và Gate Q3."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Nghiệm thu Gate Q3",
          "objective": "Chốt hoàn thành Quý 3 (Tối ưu & Phân tán).",
          "exercise": "1) Tích đủ q3_a1..q3_a3 trong tab Tổng quan & 5 Quý.\nDoD: Sẵn sàng bước sang Quý 4 (Caching, Streaming & Microservices)."
        }
      ]
    },
    "36": {
      "readings": [
        [
          "Redis Official Documentation — Data Types & Eviction Policies",
          "https://redis.io/docs/latest/develop/use/patterns/"
        ],
        [
          "DDIA — Ch. 1 (Reliability, Scalability & Latency Percentiles)",
          "https://dataintensive.net/"
        ]
      ],
      "codeHint": "# W36: Cache-Aside có TTL + Jitter chống Cache Avalanche (Python + redis-py)\nimport json, random\ndef get_product(pid: int):\n    key = f\"prod:{pid}\"\n    if (cached := r.get(key)) is not None:\n        return json.loads(cached) # \"\" -> negative cache miss\n    row = fetch_product_from_pg(pid)\n    ttl = 300 + random.randint(0, 60) # Jitter tránh hết hạn đồng loạt\n    r.setex(key, ttl if row else 30, json.dumps(row))\n    return row",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: 4 mẫu Caching & cấu trúc dữ liệu Redis",
          "objective": "Phân biệt Cache-Aside, Read-Through, Write-Through, Write-Behind.",
          "exercise": "1) Dựng Redis container qua Docker Compose.\n2) Vẽ sơ đồ luồng Cache-Aside & Write-Behind (nêu rủi ro mất dữ liệu Write-Behind) và 5 kiểu Redis (String, Hash, List, Set, ZSet).\nDoD: Nắm rõ khi nào chọn Hash vs String JSON."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Thực hành Cache-Aside cho API đọc SP",
          "objective": "Gắn lớp tăng tốc đọc trước PostgreSQL 18.",
          "exercise": "1) Viết script Python lấy thông tin product từ Redis → miss → đọc PG → ghi Redis có TTL 300s.\n2) Dùng lệnh Redis CLI MONITOR/INFO stats quan sát keyspace_hits & misses.\nDoD: Tỷ lệ Hit > 90% sau warm-up."
        },
        {
          "title": "Thực hành chuyên sâu 1: Redis Rate Limiter & Leaderboard ZSet",
          "objective": "Tận dụng tốc độ RAM của Redis ngoài bài toán cache đơn thuần.",
          "exercise": "1) Cài Sliding Window/Fixed Window Rate Limiter bằng INCR + EXPIRE (hoặc Lua atomic).\n2) Dùng ZADD/ZREVRANGE làm bảng xếp hạng Top-10 sản phẩm bán chạy theo ngày.\nDoD: Cả 2 demo chạy chuẩn xác."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: 3 thảm họa Cache & cách phòng vệ",
          "objective": "Xử lý triệt để Penetration, Breakdown (Stampede) và Avalanche.",
          "exercise": "1) Test Penetration (query id=-1 liên tục) → chặn bằng negative caching/Bloom filter.\n2) Test Breakdown (hot key hết hạn bị 50 request đập xuống DB) → mutex lock/singleflight.\n3) Test Avalanche (hết hạn đồng loạt) → TTL + random jitter.\nDoD: Tái hiện và vá đủ 3 kịch bản."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Cache Invalidation & Eviction Policy",
          "objective": "Giải bài toán khó nhất: đồng bộ dữ liệu khi sản phẩm đổi giá.",
          "exercise": "1) So sánh cập nhật cache trước DB vs xóa cache sau khi COMMIT DB (cả race condition).\n2) Kiểm tra cấu hình maxmemory và chính sách allkeys-lru vs volatile-ttl.\nDoD: Hiểu rõ vì sao \"Update DB then Delete Cache\" phổ biến nhất."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Benchmark Cache vs PG trực tiếp",
          "objective": "Đo lường hiệu quả thật khi gánh 500–1.000 request đồng thời.",
          "exercise": "1) Bắn tải đọc 500 SP nóng (ZIPF distribution) qua Redis vs đánh thẳng PG.\n2) Xuất p50/p95/CPU PG vào w36/redis_bench.md.\nDoD: Thể hiện rõ mức giảm tải DB."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Rà soát Big Key & Memory Fragmentation",
          "objective": "Tránh làm đứng single-thread Redis vì lệnh nặng.",
          "exercise": "1) Ghi nhớ cấm dùng KEYS * trên production (dùng SCAN), tránh Hash/List hàng triệu phần tử.\nDoD: Checklist 5 quy tắc an toàn Redis."
        }
      ]
    },
    "37": {
      "readings": [
        [
          "DDIA — Ch. 11 (Stream Processing, Logs, Partitioned Brokers)",
          "https://dataintensive.net/"
        ],
        [
          "Apache Kafka Documentation — Quickstart & Consumer Groups",
          "https://kafka.apache.org/documentation/"
        ]
      ],
      "codeHint": "# W37: Kafka Topic & Consumer Group nguyên tắc (1 partition -> tối đa 1 consumer/group)\n# Topic: orders.events (3 partitions, key = order_id -> đảm bảo thứ tự theo đơn)\n# Consumer Group A (\"inventory-svc\"): 3 consumers -> song song 3x\n# Consumer Group B (\"email-svc\"): 1 consumer -> đọc độc lập toàn bộ 3 partitions\n# Commit offset SAU KHI xử lý & lưu DB thành công (At-least-once + Idempotent consumer)",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Message Queue (RabbitMQ) vs Log Broker (Kafka)",
          "objective": "Hiểu đúng khác biệt căn bản để không chọn sai công cụ.",
          "exercise": "1) Đọc DDIA Ch.11 (phần đầu).\n2) Lập bảng so sánh: push/pop xóa message (Queue) vs append-only log replayable (Kafka), routing, retention, throughput.\nDoD: Biết rõ khi nào chọn RabbitMQ vs Kafka."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Dựng Broker (Kafka/Redpanda hoặc RabbitMQ)",
          "objective": "Khởi động hàng đợi sự kiện cục bộ sẵn sàng nối với PG.",
          "exercise": "1) Thêm Kafka (KRaft mode/Redpanda nhẹ RAM) vào Docker Compose.\n2) Tạo topic orders.events (3 partitions) và thử gửi/nhận bằng CLI.\nDoD: Cluster lên healthy, produce/consume thông suốt."
        },
        {
          "title": "Thực hành chuyên sâu 1: Partition Key & Consumer Group",
          "objective": "Đảm bảo thứ tự sự kiện của từng đơn hàng khi scale nhiều worker.",
          "exercise": "1) Viết Producer gửi 30 sự kiện CREATED/PAID/SHIPPED dùng key = order_id.\n2) Chạy 2–3 Consumer chung group theo dõi phân chia partition và thử thêm Consumer thứ 4 (idle!).\nDoD: Đảm bảo events của cùng order_id luôn vào 1 partition theo đúng thứ tự."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Ngữ nghĩa Delivery & Idempotent Consumer",
          "objective": "Thiết kế consumer an toàn với message trùng lặp (at-least-once).",
          "exercise": "1) Giải thích At-most-once, At-least-once, Effectively-once.\n2) Dùng bảng processed_events(event_id PK) trong PG để consumer bỏ qua event xử lý rồi (tắt auto-commit offset).\nDoD: Gửi lại event cũ 3 lần nhưng DB chỉ cộng doanh thu đúng 1 lần."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Retry có Backoff & Dead Letter Queue (DLQ)",
          "objective": "Không để 1 message lỗi (poison pill) làm kẹt toàn bộ consumer.",
          "exercise": "1) Cố ý gửi 1 payload hỏng (JSON sai hoặc thiếu field).\n2) Retry 3 lần với exponential backoff rồi đẩy sang topic orders.events.dlq để không nghẽn luồng chính.\nDoD: Message hợp lệ phía sau vẫn đi qua bình thường."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Worker cập nhật bảng tồn kho/báo cáo bất đồng bộ",
          "objective": "Kết nối luồng PG → Broker → Consumer → Read Table.",
          "exercise": "1) Lưu w37/kafka_worker_demo/ gồm producer, idempotent consumer, DLQ handler và hướng dẫn chạy.\nDoD: Test kill consumer giữa chừng rồi bật lại không mất event."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Vì sao Offset Commit sớm gây mất dữ liệu?",
          "objective": "Chốt nguyên tắc an toàn xử lý bất đồng bộ.",
          "exercise": "1) Vẽ timeline so sánh commit trước vs sau khi ghi DB, và nêu tình huống duplicate cần idempotency.\nDoD: Rõ ràng trade-off giữa duplicate và data loss."
        }
      ]
    },
    "38": {
      "readings": [
        [
          "Debezium Documentation — PostgreSQL Connector & Outbox Pattern",
          "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
        ],
        [
          "DDIA — Ch. 11 (Change Data Capture & Dual Writes)",
          "https://dataintensive.net/"
        ]
      ],
      "codeHint": "-- W38: Bảng outbox_events để Debezium CDC đọc từ WAL (wal_level = logical)\nCREATE TABLE core.outbox_events (\n  event_id UUID PRIMARY KEY,\n  aggregate_type TEXT NOT NULL,   -- 'order'\n  aggregate_id TEXT NOT NULL,     -- order_id\n  event_type TEXT NOT NULL,       -- 'OrderCreated'\n  payload JSONB NOT NULL,\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);\n-- Ghi orders + outbox_events trong CÙNG 1 transaction PostgreSQL!",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Lỗi Dual-Write & giải pháp CDC từ WAL",
          "objective": "Hiểu tại sao gọi DB.save() rồi Kafka.send() luôn có khả năng lệch dữ liệu.",
          "exercise": "1) Đọc DDIA Ch.11 (CDC) & Debezium Docs.\n2) Vẽ 2 kịch bản sập giữa chừng gây dữ liệu ma (DB có nhưng Kafka mất, hoặc ngược lại).\nDoD: Hiểu lý do CDC biến DB transaction log thành nguồn sự thật duy nhất."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Bật wal_level = logical trên PG 18",
          "objective": "Chuẩn bị hạ tầng giải mã logic WAL (pgoutput).",
          "exercise": "1) Cấu hình wal_level=logical, max_replication_slots, max_wal_senders trên Docker PG.\n2) Tạo bảng outbox_events và PUBLICATION cho Debezium.\nDoD: Kiểm tra SHOW wal_level; trả về logical."
        },
        {
          "title": "Thực hành chuyên sâu 1: Dựng Debezium Connect bắt biến động PG → Kafka",
          "objective": "Chứng kiến từng INSERT/UPDATE/DELETE chảy sang topic trong tích tắc.",
          "exercise": "1) Đăng ký Debezium PostgreSQL connector qua REST API trỏ vào bảng outbox_events.\n2) INSERT 1 đơn + 1 dòng outbox trong 1 TX và đọc event xuất hiện trên Kafka.\nDoD: Event JSON xuất hiện đúng payload, schema rõ ràng."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Tác động Schema Change & Backpressure",
          "objective": "Xử lý an toàn khi thêm/đổi tên cột hoặc CDC dừng lâu.",
          "exercise": "1) Test thêm 1 cột mới vào bảng và xem payload Debezium thay đổi thế nào.\n2) Giải thích cấu trúc envelope (before, after, op, ts_ms) và rủi ro slot làm đầy WAL nếu Connect chết.\nDoD: Ghi chú cách dùng Outbox ổn định contract hơn bắn raw table row."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Dọn dẹp Outbox & Consumer Replay",
          "objective": "Giữ bảng outbox nhỏ gọn và chứng minh khả năng phát lại lịch sử.",
          "exercise": "1) Dựng cron/job xóa hoặc partition outbox_events đã xử lý xong (hoặc Debezium Event Router).\n2) Reset consumer group offset về earliest để xây lại bảng báo cáo từ đầu.\nDoD: Bảng rebuild khớp 100% số đơn."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn chỉnh ống dẫn PG → Debezium → Kafka → Read",
          "objective": "Kết nối liền mạch hệ thống event-driven đầu tiên.",
          "exercise": "1) Chạy thử end-to-end 50 đơn hàng; kiểm chứng 0 mất mát kể cả khi restart consumer.\n2) Lưu config JSON connector vào w38/debezium_setup/.\nDoD: Tài liệu tái lập được trên máy khác."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: CDC bảng nghiệp vụ trực tiếp vs CDC bảng Outbox",
          "objective": "Chọn đúng pattern cho microservices lâu dài.",
          "exercise": "1) Lập bảng so sánh 4 tiêu chí (coupling schema, ngữ nghĩa event nghiệp vụ, chi phí dev, refactor bảng).\nDoD: Khẳng định Outbox giảm coupling vượt trội."
        }
      ]
    },
    "39": {
      "readings": [
        [
          "DDIA — Ch. 10 (Batch Processing & Dataflow)",
          "https://dataintensive.net/"
        ],
        [
          "DDIA — Ch. 11 (Stream Processing, Windowing, Late Events)",
          "https://dataintensive.net/"
        ]
      ],
      "codeHint": "# W39: So sánh 3 kiểu cửa sổ thời gian & xử lý Late Event (Watermark)\n# 1. Tumbling Window (5p không chồng): [10:00-10:05), [10:05-10:10)\n# 2. Hopping/Sliding Window (5p bước 1p): [10:00-10:05), [10:01-10:06)\n# 3. Session Window (gap timeout 30p): gom chuỗi click cùng phiên khách\n# Watermark = max(event_time) - allowed_lateness (vd 2 phút)",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Batch vs Stream, Event Time vs Processing Time",
          "objective": "Hiểu nguồn gốc sai lệch báo cáo thời gian thực do mạng trễ.",
          "exercise": "1) Đọc DDIA Ch.10 & Ch.11 (Time & Windows).\n2) Giải thích bằng ví dụ khách bấm mua lúc 23:59 (event time) nhưng server nhận lúc 00:02 (processing time).\nDoD: Phân biệt rõ Tumbling, Hopping, Session Window."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Stream Aggregator doanh thu 1 phút",
          "objective": "Tự code bộ gom nhóm dòng sự kiện để nắm cơ chế Watermark.",
          "exercise": "1) Viết Python consumer gom orders.events theo Tumbling Window 1 phút (event_time).\n2) Ghi kết quả window hoàn tất vào bảng streaming_rev_1m trong PG.\nDoD: Output chính xác theo event_time của message."
        },
        {
          "title": "Thực hành chuyên sâu 1: Kiểm thử sự kiện đến muộn (Late Event)",
          "objective": "Cân bằng giữa độ trễ hiển thị và độ chính xác số liệu.",
          "exercise": "1) Bơm 1 event có event_time trễ 3 phút vào stream.\n2) Cài Watermark + allowed_lateness = 5 phút: cập nhật bù window cũ; nếu quá 5 phút thì đẩy sang late-events log.\nDoD: Không mất âm thầm event trễ."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Job Đối soát Batch cuối ngày (Reconciliation)",
          "objective": "Đảm bảo số liệu stream nhanh nhưng luôn khớp sổ cái kế toán.",
          "exercise": "1) Viết script SQL Batch chạy cuối ngày quét thẳng bảng orders/payments gốc (Lambda-style speed + batch check).\n2) Tự động tìm độ lệch giữa streaming_rev_1m và orders gốc; xuất cảnh báo/bù số.\nDoD: Cố ý sửa sai 1 dòng stream → job phát hiện và sửa đúng."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Sơ đồ kiến trúc dữ liệu Mini-Pipeline",
          "objective": "Kết nối toàn bộ M09 (Cache + Broker + CDC + Stream + Batch).",
          "exercise": "1) Vẽ sơ đồ tổng thể bằng Mermaid gồm: Client → Redis → PG (+Outbox) → Debezium → Kafka → Stream Aggregator + DLQ + Nightly Batch Reconciliation.\nDoD: Sơ đồ chỉ rõ format event và nơi idempotent."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn thiện MP09 — Data Pipeline E2E",
          "objective": "Đóng gói trọn bộ sản phẩm thực hành Tháng 9 (MP09).",
          "exercise": "1) Chạy thử end-to-end 1.000 sự kiện (có trùng, có lỗi, có đến muộn) → đối soát cuối ngày độ lệch = 0.\n2) Lưu w39/mp09_pipeline_report.md.\nDoD: Nghiệm thu xong 3/3 checklist MP09."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Lambda vs Kappa Architecture",
          "objective": "Biết xu hướng đơn giản hóa hạ tầng streaming hiện đại.",
          "exercise": "1) Tóm tắt điểm mạnh/yếu của Lambda (2 codebase batch+stream) vs Kappa (1 stream replayable) và vai trò đối soát tài chính.\nDoD: Trả lời gãy gọn."
        }
      ]
    },
    "40": {
      "readings": [
        [
          "Building Microservices 2nd Ed (Sam Newman) — Ch. 1–2 (What & How to Model)",
          "https://www.oreilly.com/library/view/building-microservices-2nd/9781492034018/"
        ],
        [
          "Microservices.io — Decomposition Patterns",
          "https://microservices.io/patterns/"
        ]
      ],
      "codeHint": "# W40: Context Map cho shop_lab (Domain-Driven Design)\n# Bounded Contexts:\n#   1. Catalog  (products, skus, categories, specs)    -> owner: catalog_db\n#   2. Inventory(warehouses, stock, reservations)      -> owner: inventory_db\n#   3. Order    (orders, order_items_snapshot, status) -> owner: order_db\n#   4. Payment  (payments, refunds, ledger)            -> owner: payment_db\n#   5. Identity (users, roles, addresses)              -> owner: identity_db",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Monolith vs Modular Monolith vs Microservices",
          "objective": "Tránh tách microservices theo cảm tính khi đội ngũ và bài toán chưa cần.",
          "exercise": "1) Đọc Building Microservices Ch.1.\n2) Lập bảng đánh đổi 5 tiêu chí: độ phức tạp vận hành, giao dịch ACID, tốc độ deploy, ranh giới team, chi phí mạng.\nDoD: Nêu rõ điều kiện nên dừng ở Modular Monolith."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Event Storming rút trích sự kiện nghiệp vụ",
          "objective": "Khám phá luồng domain shop_lab bằng chuỗi sự kiện quá khứ.",
          "exercise": "1) Liệt kê ~18 domain events (ProductPublished, StockReserved, OrderPlaced, PaymentSucceeded, PaymentFailed, OrderShipped, RefundIssued...).\n2) Nhóm sự kiện theo vòng đời và người kích hoạt.\nDoD: Không bỏ sót nhánh lỗi (fail/cancel/return)."
        },
        {
          "title": "Thực hành chuyên sâu 1: Xác định 5 Bounded Context & Context Map",
          "objective": "Phân định rõ trách nhiệm và ngôn ngữ chung (Ubiquitous Language).",
          "exercise": "1) Khoanh 5 context: Identity, Catalog, Inventory, Order, Payment (có thể thêm Shipping/Notification).\n2) Vẽ Context Map bằng Mermaid thể hiện quan hệ Upstream/Downstream & Customer/Supplier.\nDoD: Mỗi bảng trong shop_lab chỉ thuộc ĐÚNG 1 context."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Kiểm tra bẫy Distributed Monolith",
          "objective": "Phát hiện dấu hiệu tách sai khiến 1 feature phải sửa/deploy cả 4 service.",
          "exercise": "1) Chấm điểm thiết kế theo 3 dấu hiệu: vòng lặp phụ thuộc (A→B→C→A), gọi sync chuỗi dài, dùng chung database.\n2) Tách cắt chu trình bằng domain event bất đồng bộ.\nDoD: Context Map là DAG (không có chu trình đồng bộ)."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Gắn chặt Domain Ownership từng bảng",
          "objective": "Sẵn sàng tách DB vật lý ở W41 mà không mơ hồ quyền sở hữu.",
          "exercise": "1) Ánh xạ toàn bộ ~16 bảng shop_lab cũ vào đúng 5 context.\n2) Đánh dấu toàn bộ khóa ngoại (FK) bị \"cắt qua ranh giới\" giữa 2 context.\nDoD: Bảng ownership đầy đủ 100% bảng."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Xuất w40/domain_boundaries.md",
          "objective": "Đóng gói bản vẽ kiến trúc miền cho Tháng 10.",
          "exercise": "1) Gom Event Storming list, Context Map Mermaid, bảng ownership và danh sách cross-context FKs.\nDoD: Commit hoàn chỉnh lên repo."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Thử phản biện \"Vì sao không tách User & Profile?\"",
          "objective": "Rèn tư duy giữ cohesion cao, coupling thấp.",
          "exercise": "1) Tự đánh giá 2 ví dụ chia quá mịn (over-splitting) vs quá to (god service).\nDoD: Nắm chắc nguyên tắc \"High Cohesion, Loose Coupling\"."
        }
      ]
    },
    "41": {
      "readings": [
        [
          "Building Microservices 2nd Ed — Ch. 5 (Splitting the Monolith / Data)",
          "https://www.oreilly.com/library/view/building-microservices-2nd/9781492034018/"
        ],
        [
          "Microservices.io — Database per Service Pattern",
          "https://microservices.io/patterns/data/database-per-service.html"
        ]
      ],
      "codeHint": "-- W41: order_db KHÔNG được JOIN hay tạo FK tới catalog_db!\n-- Thay thế bằng cột ID tham chiếu logic + snapshot tại thời điểm đặt hàng:\nCREATE TABLE order_items (\n  order_item_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  order_id BIGINT NOT NULL REFERENCES orders(order_id),\n  sku_id BIGINT NOT NULL,                -- logical ID từ catalog_db\n  product_name_snapshot TEXT NOT NULL,   -- bất biến dù Catalog đổi tên\n  unit_price_snapshot NUMERIC(14,2) NOT NULL CHECK (unit_price_snapshot >= 0),\n  quantity INT NOT NULL CHECK (quantity > 0)\n);",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Mẫu Database-per-Service & bỏ cross-DB FK",
          "objective": "Hiểu tại sao chia sẻ DB làm sụp đổ tính độc lập của Microservices.",
          "exercise": "1) Đọc Building Microservices Ch.5.\n2) Liệt kê 4 cách xử lý dữ liệu dùng chung: API call, Event replication, Snapshot bất biến, Data composition (API composition).\nDoD: Nắm rõ khi nào snapshot tốt hơn gọi API lại."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Tách vật lý catalog_db & order_db",
          "objective": "Thực hiện bước tách rời đầu tiên trên Docker PostgreSQL.",
          "exercise": "1) Tạo 2 database/user riêng biệt (catalog_user chỉ có quyền catalog_db, order_user chỉ có quyền order_db).\n2) Nạp migration riêng cho từng DB; xác nhận không tồn tại cross-DB JOIN hay FK.\nDoD: Kết nối sai DB chéo bị từ chối quyền."
        },
        {
          "title": "Thực hành chuyên sâu 1: Kiểm chứng Snapshot giá & tên sản phẩm",
          "objective": "Bảo toàn lịch sử hóa đơn kế toán khi Catalog thay đổi.",
          "exercise": "1) Tạo đơn hàng có snapshot sku_id, product_name_snapshot, unit_price_snapshot.\n2) Đổi giá/xóa mềm SP bên catalog_db → đọc lại đơn bên order_db vẫn hiển thị đúng giá lúc mua.\nDoD: Test chứng minh lịch sử đơn bất biến 100%."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: 3 thay thế cho JOIN xuyên service",
          "objective": "Giải bài toán hiển thị danh sách đơn kèm tên khách & ảnh SP mới nhất.",
          "exercise": "1) Cài minh họa 3 mẫu: (a) API Composition tại BFF, (b) Read projection cache trong order_db đồng bộ qua event, (c) Batch lookup theo list ID.\n2) Lập bảng độ trễ/độ mới của 3 cách.\nDoD: Không câu nào dùng N+1 HTTP calls."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Dọn dẹp Shared Database Migration",
          "objective": "Đảm bảo Catalog và Order triển khai schema độc lập vòng đời.",
          "exercise": "1) Tách thư mục migrations/ thành catalog_service/migrations/ và order_service/migrations/.\n2) Thêm cột mới ở catalog_db và xác nhận order_service không bị ảnh hưởng.\nDoD: Zero coupling ở tầng schema."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Script kiểm chứng độc lập 2 DB",
          "objective": "Chứng minh tách thật chứ không chỉ tách tên gọi.",
          "exercise": "1) Viết w41/verify_db_isolation.py thử kết nối & query chéo thất bại, luồng snapshot thành công.\nDoD: Xuất báo cáo pass sạch."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Strangler Fig tách bảng an toàn trên Prod",
          "objective": "Nắm lộ trình 5 bước di trú thật thay vì Big Bang rewrite.",
          "exercise": "1) Vẽ 5 bước: Shadow read → Dual write/CDC → Verify parity → Cutover traffic → Drop FK/old table.\nDoD: Hiểu vì sao luôn có bước đối chiếu parity."
        }
      ]
    },
    "42": {
      "readings": [
        [
          "Building Microservices 2nd Ed — Ch. 4 (Microservice Communication Styles)",
          "https://www.oreilly.com/library/view/building-microservices-2nd/9781492034018/"
        ],
        [
          "OpenAPI 3.1 Specification & JSON Schema Docs",
          "https://swagger.io/specification/"
        ]
      ],
      "codeHint": "# W42: Event Contract Envelope v1 (JSON Schema chuẩn tiến hóa)\n{\n  \"event_id\": \"0194b1e0-...\",\n  \"event_type\": \"order.created\",\n  \"schema_version\": 1,\n  \"occurred_at\": \"2026-12-20T03:00:00Z\",\n  \"correlation_id\": \"req-98765\",\n  \"producer\": \"order-service\",\n  \"data\": { \"order_id\": 1001, \"customer_id\": 42, \"total_amount\": \"500000.00\", \"currency\": \"VND\" }\n}",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Sync (REST/gRPC) vs Async (Event) & Contract",
          "objective": "Chọn đúng giao thức cho từng cạnh của Context Map.",
          "exercise": "1) Đọc Building Microservices Ch.4.\n2) So sánh REST (OpenAPI), gRPC (Protobuf) và Event (JSON Schema/Avro) theo latency, coupling, binary size, browser support.\nDoD: Hiểu lệnh Command vs sự kiện Event vs truy vấn Query."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Viết đặc tả OpenAPI YAML cho 2 service",
          "objective": "Áp dụng thiết kế Contract-First trước khi viết code.",
          "exercise": "1) Viết w42/catalog_openapi.yaml (GET /skus, POST /reservations) và w42/order_openapi.yaml (POST /orders, GET /orders/{id}).\n2) Chuẩn hóa mã lỗi RFC 9457 (Problem Details) và header Idempotency-Key.\nDoD: Validate YAML sạch lỗi syntax."
        },
        {
          "title": "Thực hành chuyên sâu 1: Thiết kế JSON Schema cho Event Envelope v1",
          "objective": "Ngăn sự cố consumer crash do producer đổi cấu trúc JSON.",
          "exercise": "1) Định nghĩa 4 event schema: order.created.v1, order.cancelled.v1, payment.succeeded.v1, payment.failed.v1.\n2) Bắt buộc tiền tệ truyền dạng string decimal (không float), thời gian chuẩn ISO-8601 UTC.\nDoD: Viết Python jsonschema validator test pass cả 4 file."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Tương thích ngược (Schema Evolution)",
          "objective": "Kiểm tra quy tắc vàng thêm field optional, không xóa/đổi tên field cũ.",
          "exercise": "1) Mô phỏng tạo order.created.v2 thêm field optional coupon_code.\n2) Test consumer v1 vẫn đọc được v2 và consumer v2 vẫn đọc được v1 (default null); tạo 1 case breaking change (đổi int → string) để thấy lỗi.\nDoD: Phân biệt Backward / Forward / Full compatibility."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Gắn correlation_id truy vết liên service",
          "objective": "Theo dấu 1 đơn hàng đi xuyên qua HTTP và Kafka.",
          "exercise": "1) Truyền header X-Correlation-ID từ request HTTP vào Outbox/Event envelope và log structured JSON.\n2) Grep theo 1 correlation_id thấy trọn chuỗi 3 bước xử lý.\nDoD: Log mẫu sạch, dễ tra cứu."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn thiện MP10 — Catalog & Order tách rời",
          "objective": "Đóng gói trọn bộ sản phẩm thực hành Tháng 10 (MP10).",
          "exercise": "1) Nối Catalog API ↔ Order API qua Contract + Kafka event + 2 DB độc lập + test validator.\n2) Viết w42/mp10_service_split.md.\nDoD: Nghiệm thu xong 3/3 checklist MP10."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Khi nào dùng gRPC thay vì REST?",
          "objective": "Nắm rõ biên ứng dụng của 2 giao thức đồng bộ.",
          "exercise": "1) Trình bày 2 case phù hợp gRPC (internal high-QPS, streaming) và 2 case giữ REST (public web/partner API).\nDoD: Quyết định ngắn gọn, thực tế."
        }
      ]
    },
    "43": {
      "readings": [
        [
          "Building Microservices 2nd Ed — Ch. 5 & 6 (Distributed Transactions & Sagas)",
          "https://www.oreilly.com/library/view/building-microservices-2nd/9781492034018/"
        ],
        [
          "Microservices.io — Saga Pattern",
          "https://microservices.io/patterns/data/saga.html"
        ]
      ],
      "codeHint": "# W43: State Machine cho Orchestration Saga đặt hàng\n# States: PENDING -> INVENTORY_RESERVED -> PAYMENT_CHARGED -> CONFIRMED\n# Failure path (bù trừ theo thứ tự ngược lại):\n#   If PAYMENT_FAILED:\n#     -> run compensate: release_inventory(order_id)\n#     -> transition status: FAILED_COMPENSATED (idempotent!)",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Vì sao 2PC không hợp & bản chất Saga",
          "objective": "Hiểu đánh đổi giữa khóa phân tán (2PC/XA) và nhất quán cuối cùng kèm bù trừ.",
          "exercise": "1) Đọc Building Microservices Ch.6 (Saga).\n2) So sánh Choreography (tự phát event) vs Orchestration (có nhạc trưởng điều phối) cho 3 bước vs 7 bước.\nDoD: Giải thích rõ Semantic Lock (trạng thái PENDING/RESERVING)."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Vẽ State Machine & Compensating Actions",
          "objective": "Thiết kế đầy đủ đường xuôi lẫn đường lùi trước khi code.",
          "exercise": "1) Vẽ bảng 4 bước: CreateOrder (cancelOrder), ReserveStock (releaseStock), ChargePayment (refundPayment), ConfirmOrder (none — pivot!).\n2) Đánh dấu Pivot Transaction và Retryable Transactions.\nDoD: Sơ đồ rõ mọi chuyển trạng thái hợp lệ."
        },
        {
          "title": "Thực hành chuyên sâu 1: Code Orchestration Saga 3 service",
          "objective": "Tự xây bộ điều phối bền vững lưu trạng thái vào bảng saga_instances.",
          "exercise": "1) Viết w43/order_saga.py điều phối Order → Inventory → Payment (mock/DB thật).\n2) Lưu từng step vào DB để nếu orchestrator restart giữa chừng vẫn biết tiếp tục từ bước nào.\nDoD: Happy path chạy đến CONFIRMED."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Bơm lỗi bước Thanh toán → Tự bù trừ",
          "objective": "Kiểm chứng hệ thống không bị giam hàng tồn vô ích.",
          "exercise": "1) Giả lập Payment trả FAIL hoặc TIMEOUT.\n2) Quan sát Saga tự động chạy ngược release_inventory(), trả lại đúng số lượng tồn kho và chuyển đơn về CANCELLED.\nDoD: Stock cuối cùng == Stock ban đầu."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Idempotency cho cả bước xuôi lẫn bù trừ",
          "objective": "Chống hoàn kho/hoàn tiền 2 lần khi mạng retry.",
          "exercise": "1) Gọi lại hàm release_inventory(order_id) 3 lần liên tiếp.\n2) Nhờ khóa (order_id, step_name) UNIQUE trong saga_steps, tồn kho chỉ được cộng trả đúng 1 lần.\nDoD: Không bị tình trạng \"tồn kho tự phình to\"."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Bộ 5 kịch bản test Saga đầy đủ",
          "objective": "Chứng minh tính bền vững qua mọi trường hợp biên.",
          "exercise": "1) Test: (1) Happy path, (2) Hết hàng, (3) Lỗi thanh toán + bù trừ, (4) Orchestrator crash giữa bước 2-3 & resume, (5) Duplicate callback.\nDoD: 5/5 test PASS tự động."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Lack of Isolation trong Saga (ACD thiếu I)",
          "objective": "Nhận diện rủi ro người khác thấy đơn PENDING trước khi hủy.",
          "exercise": "1) Nêu 2 biện pháp giảm thiểu (semantic lock, countermeasure đọc bỏ qua status tạm).\nDoD: Hiểu trọn vẹn hạn chế thật của Saga."
        }
      ]
    },
    "44": {
      "readings": [
        [
          "Microservices.io — Transactional Outbox Pattern",
          "https://microservices.io/patterns/data/transactional-outbox.html"
        ],
        [
          "Microservices.io — Polling Publisher & Log Tailing",
          "https://microservices.io/patterns/data/transaction-log-tailing.html"
        ]
      ],
      "codeHint": "# W44: API Idempotency-Key chống double-charge khi client retry (POST /orders)\n# Bảng idempotency_keys: (idem_key PK, request_hash, response_code, response_body, created_at)\n# 1. BEGIN -> INSERT key ON CONFLICT DO NOTHING\n# 2. Nếu đã tồn tại & cùng request_hash -> trả lại cached response_body!\n# 3. Nếu đã tồn tại & KHÁC request_hash -> trả HTTP 422 Conflict!\n# 4. Nếu mới -> tạo order + outbox_events + lưu response -> COMMIT.",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: At-least-once Delivery & Atomic Outbox",
          "objective": "Chốt quy luật vàng: trên mạng thực tế không tồn tại \"exactly-once transport\".",
          "exercise": "1) Vẽ 3 thành phần phối hợp: Transactional Outbox (bên gửi) + Broker (at-least-once) + Idempotent Receiver/Inbox (bên nhận).\n2) So sánh Polling Publisher vs Debezium Log Tailing.\nDoD: Giải thích được khi nào Polling đơn giản đủ dùng."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Cài bảng outbox_events & Relay Worker",
          "objective": "Đóng gói Outbox thành module tái sử dụng cho Order Service.",
          "exercise": "1) Trong 1 DB Transaction: INSERT orders + INSERT outbox_events (status='PENDING').\n2) Viết Polling Relay dùng FOR UPDATE SKIP LOCKED đẩy lên Kafka và đánh dấu PUBLISHED.\nDoD: Chạy 2 relay song song không bắn trùng do SKIP LOCKED."
        },
        {
          "title": "Thực hành chuyên sâu 1: Cài Inbox Deduplication (processed_events)",
          "objective": "Đảm bảo phía Consumer an toàn tuyệt đối trước gửi lặp.",
          "exercise": "1) Tạo bảng inbox_events(event_id UUID PRIMARY KEY, processed_at TIMESTAMPTZ).\n2) Trong 1 TX ở Inventory/Notification: chèn event_id ON CONFLICT DO NOTHING; chỉ xử lý nghiệp vụ nếu row count = 1.\nDoD: Gửi lặp 1 event 5 lần → chỉ tác động đúng 1 lần."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Cài Idempotency-Key cho API POST /orders",
          "objective": "Ngăn khách hàng bấm nút Thanh toán 2 lần hoặc mạng retry tạo 2 đơn.",
          "exercise": "1) Cài bảng idempotency_keys lưu key + SHA256(body) + response.\n2) Test gửi 2 request song song cùng key (1 tạo, 1 chờ/trả kết quả cũ) và 1 request cùng key nhưng khác body (trả 422).\nDoD: Cả 3 ca hoạt động chính xác."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Giả lập Broker sập 30 giây & tự phục hồi",
          "objective": "Kiểm chứng Zero Data Loss khi hạ tầng chập chờn.",
          "exercise": "1) Dừng container Kafka/RabbitMQ.\n2) Vẫn tạo thêm 20 đơn hàng qua API → xác nhận orders + outbox_events lưu đủ.\n3) Bật lại Broker → Relay tự đẩy hết 20 event sang consumer.\nDoD: Tổng đơn đích == Tổng đơn nguồn."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Dọn rác Outbox & Idempotency TTL",
          "objective": "Tránh 2 bảng kỹ thuật phình to vô hạn sau vài tháng.",
          "exercise": "1) Viết job xóa outbox PUBLISHED cũ hơn 7 ngày (theo batch LIMIT 1000) và idempotency_keys cũ hơn 24–48 giờ.\nDoD: Lưu mã nguồn w44/outbox_inbox_lab/."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Thứ tự lỗi \"Publish thành công nhưng crash trước khi update Outbox\"",
          "objective": "Chứng minh hệ thống tự chữa lành.",
          "exercise": "1) Giải thích: Relay sẽ gửi lại event → Inbox bên nhận chặn trùng → kết quả vẫn chính xác tuyệt đối.\nDoD: Rõ ràng luồng end-to-end."
        }
      ]
    },
    "45": {
      "readings": [
        [
          "Microservices.io — CQRS & Event Sourcing Patterns",
          "https://microservices.io/patterns/data/cqrs.html"
        ],
        [
          "DDIA — Ch. 11 (Derived Data, Event Logs & Materialized Views)",
          "https://dataintensive.net/"
        ]
      ],
      "codeHint": "-- W45: CQRS Read Model denormalized phục vụ trang Lịch sử đơn siêu nhanh\nCREATE TABLE order_summary_read (\n  order_id BIGINT PRIMARY KEY,\n  customer_id BIGINT NOT NULL,\n  status TEXT NOT NULL,\n  item_count INT NOT NULL,\n  total_amount NUMERIC(14,2) NOT NULL,\n  primary_product_name TEXT,\n  last_event_version BIGINT NOT NULL, -- chống out-of-order overwrite!\n  updated_at TIMESTAMPTZ NOT NULL\n);",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Phân biệt CQRS vs Event Sourcing",
          "objective": "Gỡ bỏ hiểu lầm phổ biến \"dùng CQRS bắt buộc phải dùng Event Sourcing\".",
          "exercise": "1) Đọc Microservices.io (CQRS & Event Sourcing).\n2) Lập bảng so sánh 4 tiêu chí: nguồn sự thật (state table vs event log), độ khó debug/GDPR, lợi ích audit, use-case phù hợp (ledger/ngân hàng vs CRUD thường).\nDoD: Nắm rõ có thể dùng CQRS một mình trên PG + Read Model."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Thiết kế Write Model & Read Model CQRS",
          "objective": "Tách biệt luồng ghi chuẩn hóa và luồng đọc tối ưu giao diện.",
          "exercise": "1) Write side: orders + order_items + outbox_events (3NF nghiêm ngặt).\n2) Read side: order_summary_read (phi chuẩn hóa phẳng) và có thể thêm bản index tìm kiếm OpenSearch/GIN.\nDoD: Trang danh sách đơn chỉ query 1 bảng, 0 JOIN."
        },
        {
          "title": "Thực hành chuyên sâu 1: Dựng Event Projector xử lý out-of-order",
          "objective": "Tránh event cũ đến sau ghi đè làm lùi trạng thái đơn hàng.",
          "exercise": "1) Viết consumer đọc order.created/paid/shipped và upsert vào order_summary_read kèm điều kiện WHERE excluded.last_event_version > order_summary_read.last_event_version.\n2) Cố ý bơm event PAID (v2) rồi CREATED (v1) → xác nhận trạng thái giữ nguyên PAID.\nDoD: Đạt monotonic projection."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Diễn tập Rebuild Read Model từ số 0",
          "objective": "Sức mạnh lớn nhất của CQRS/Event-driven: tự sửa lỗi hoặc thêm cột mới không mất dữ liệu.",
          "exercise": "1) TRUNCATE TABLE order_summary_read (giả lập mất sạch/đổi schema read DB).\n2) Chạy script replay toàn bộ event từ đầu (hoặc snapshot) → bảng được dựng lại.\nDoD: Đối soát checksum Write vs Read khớp 100%."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Mô phỏng Event Sourcing cho Ví tiền (Ledger)",
          "objective": "Hiểu ứng dụng chuẩn xác của Event Sourcing ở miền tài chính.",
          "exercise": "1) Tạo bảng wallet_events (Deposited, Debited, Refunded) append-only + snapshot định kỳ sau mỗi 100 events.\n2) Viết hàm tính số dư tại thời điểm bất kỳ (Time-travel query) và chặn chi âm.\nDoD: Chứng minh không có lệnh UPDATE/DELETE trên ledger."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Đo Latency Query Read Model vs JOIN Write Model",
          "objective": "Đo số liệu khách quan chứng minh lợi ích CQRS.",
          "exercise": "1) Bơm dữ liệu thử nghiệm và đo EXPLAIN (ANALYZE, BUFFERS) cho màn hình \"Đơn hàng của tôi\" ở cả 2 mô hình.\n2) Lưu báo cáo vào w45/cqrs_es_lab.md.\nDoD: Thấy rõ mức giảm buffer reads & p95 latency."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Xử lý GDPR \"Right to be Forgotten\" trong ES",
          "objective": "Biết mặt trái lớn nhất của Event Log bất biến.",
          "exercise": "1) Ghi chú 2 kỹ thuật xử lý: Crypto-shredding (mã hóa PII bằng key riêng của user rồi xóa key) và tách PII ra lookup table.\nDoD: Trả lời sắc bén câu hỏi senior."
        }
      ]
    },
    "46": {
      "readings": [
        [
          "Building Microservices 2nd Ed — Ch. 9, 10 & 12 (Testing, Resiliency & Gateway)",
          "https://www.oreilly.com/library/view/building-microservices-2nd/9781492034018/"
        ],
        [
          "Microservices.io — API Gateway & Circuit Breaker Patterns",
          "https://microservices.io/patterns/apigateway.html"
        ]
      ],
      "codeHint": "# W46: Resilience Policy Stack (Timeout -> Retry w/ Jitter -> Circuit Breaker)\n# - Timeout: 2s (fail-fast, giải phóng thread pool)\n# - Retry: max 2 lần (CHỈ cho lỗi transient & request idempotent!) + exp backoff + jitter\n# - Circuit Breaker: mở mạch khi error rate > 50% / 10 calls -> cooldown 15s -> Half-Open",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: API Gateway, BFF & chống Cascading Failure",
          "objective": "Hiểu tại sao 1 service phụ chậm lại có thể đánh sập toàn hệ thống.",
          "exercise": "1) Đọc Building Microservices Ch.12 (Resiliency).\n2) Phân biệt Reverse Proxy, API Gateway (auth, rate limit, routing) và BFF (gom dữ liệu riêng cho Web/Mobile).\nDoD: Giải thích hiệu ứng domino hết thread pool khi thiếu timeout."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Dựng API Gateway bằng Nginx / Caddy",
          "objective": "Đưa toàn bộ service ra sau 1 điểm vào chuẩn xác.",
          "exercise": "1) Thêm Gateway vào Docker Compose route /api/catalog/* và /api/orders/*.\n2) Thêm rate limiting cơ bản và header X-Request-ID.\nDoD: Client gọi duy nhất qua cổng Gateway."
        },
        {
          "title": "Thực hành chuyên sâu 1: Code Circuit Breaker (Closed/Open/Half-Open)",
          "objective": "Ngắt mạch bảo vệ hệ thống khi đối tác thanh toán gặp sự cố.",
          "exercise": "1) Viết w46/circuit_breaker.py + timeout 1s + retry có exponential backoff & jitter.\n2) Kiểm thử đủ 3 trạng thái: Closed (bình thường) → Open (trả fallback nhanh) → Half-Open (thăm dò phục hồi).\nDoD: Log in rõ thời điểm chuyển state."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Chống Retry Storm & phân biệt lỗi retry được",
          "objective": "Không tự DDoS chính mình khi hệ thống đang yếu.",
          "exercise": "1) Lập bảng lỗi retry được (503, network timeout trên GET/idempotent POST) vs cấm retry (400, 401, 403, 409, POST không có idempotency key).\n2) Áp dụng retry budget tối đa & jitter.\nDoD: Kiểm chứng không có vòng lặp retry vô hạn."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Bulkhead & Graceful Degradation",
          "objective": "Cô lập tài nguyên để lỗi 1 tính năng không kéo sập giỏ hàng.",
          "exercise": "1) Tách connection pool/worker pool riêng cho gọi Payment vs gọi Recommendation.\n2) Cài fallback: Recommendation chết → trả list Top-bán-chạy từ Redis cache.\nDoD: Checkout vẫn chạy ngon khi tắt service phụ."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn thiện MP11 — Resilience & Microservices",
          "objective": "Đóng gói trọn bộ sản phẩm thực hành Tháng 11 (MP11).",
          "exercise": "1) Ghép Saga (W43) + Outbox/Inbox (W44) + CQRS (W45) + Gateway/Circuit Breaker (W46).\n2) Giả lập tắt Catalog/Payment và quay lại log hành vi graceful fallback.\nDoD: Nghiệm thu xong 3/3 checklist MP11."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Thứ tự lồng Timeout vs Retry vs Circuit Breaker",
          "objective": "Đảm bảo tổng timeout bao ngoài hợp lý.",
          "exercise": "1) Tự vẽ sơ đồ lồng nhau: Request Budget (5s) → Retry (2 lần) → Circuit Breaker → Call Timeout (1.5s).\nDoD: Hiểu lý do tránh đặt timeout 30s bên trong retry 3 lần."
        }
      ]
    },
    "47": {
      "readings": [
        [
          "Building Microservices 2nd Ed — Ch. 10 (Observability: Logs, Metrics, Traces)",
          "https://www.oreilly.com/library/view/building-microservices-2nd/9781492034018/"
        ],
        [
          "OpenTelemetry Documentation — Concepts",
          "https://opentelemetry.io/docs/concepts/"
        ]
      ],
      "codeHint": "# W47: Structured JSON Log chuẩn có correlation_id / trace_id\n{\n  \"ts\": \"2026-12-20T03:15:22.412Z\", \"level\": \"INFO\",\n  \"service\": \"order-service\", \"trace_id\": \"4bf92f3577b34da6a3ce929d0e0e4736\",\n  \"order_id\": 10045, \"event\": \"order_created\", \"latency_ms\": 42\n}",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: 3 trụ cột Observability & SLI/SLO/Error Budget",
          "objective": "Vận hành dựa trên chỉ số thay vì \"chắc hệ thống đang ổn\".",
          "exercise": "1) Đọc Building Microservices Ch.10.\n2) Định nghĩa 3 cặp SLI/SLO cho shop_lab: Availability (99.9%), Checkout p95 latency (< 300ms), Event lag (< 5s); tính Error Budget tháng (43.8 phút!).\nDoD: Phân biệt rõ Logs vs Metrics vs Traces."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Chuẩn hóa Structured JSON Logging",
          "objective": "Thay thế print text tự do bằng log có thể tìm kiếm máy móc.",
          "exercise": "1) Sửa logger trong demo order/catalog xuất JSON kèm ts, level, service, trace_id, span_id, order_id, latency_ms.\n2) Xác nhận che toàn bộ password/card/token khỏi log.\nDoD: Parse sạch bằng jq trên terminal."
        },
        {
          "title": "Thực hành chuyên sâu 1: Dựng Prometheus + Grafana theo dõi PG",
          "objective": "Quan sát trực quan sức khỏe CSDL và ứng dụng theo thời gian thực.",
          "exercise": "1) Thêm prometheus, grafana và postgres_exporter vào Docker Compose.\n2) Tạo dashboard gồm 4 chỉ số vàng (RED/USE): Connections, TPS, Cache Hit Ratio, Deadlocks/Replication Lag.\nDoD: Bắn tải thấy biểu đồ nhảy thực tế."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Trace phân tán xuyên HTTP + Queue",
          "objective": "Xác định chính xác chặng nào chiếm 80% thời gian xử lý.",
          "exercise": "1) Thử truyền W3C traceparent hoặc gắn OpenTelemetry SDK/Jaeger (hoặc Jaeger all-in-one container).\n2) Mở UI trace xem thác nước Gateway → Order → PG → Kafka → Inventory.\nDoD: Nhìn thấy rõ thời gian từng span."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Tránh High Cardinality trong Metrics",
          "objective": "Không làm nổ RAM Prometheus vì gắn sai nhãn.",
          "exercise": "1) Liệt kê label NÊN dùng (status_code, method, service) vs CẤM dùng (user_id, order_id, email).\n2) Viết 3 Alert Rules cơ bản (Error rate > 2%, p95 > 500ms, Replica/Consumer lag > 60s).\nDoD: Quy tắc alert tránh đánh thức giả (alert fatigue)."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Bộ 10 SLI/SLO & Dashboard Observability",
          "objective": "Đóng gói giám sát chuẩn production cho dự án.",
          "exercise": "1) Xuất w47/observability_spec.md + file provisioning/compose của Grafana/Prometheus.\nDoD: Có thể kiểm tra ngay khi chạy tải ở Capstone."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Health Check /livez vs /readyz",
          "objective": "Phân biệt sống/chết tiến trình vs sẵn sàng nhận traffic.",
          "exercise": "1) Ghi chú: /livez KHÔNG được check DB (tránh restart loop cả cụm khi DB chập chờn); /readyz kiểm tra kết nối DB/broker.\nDoD: Đưa thẳng vào thiết kế Capstone."
        }
      ]
    },
    "48": {
      "readings": [
        [
          "Building Microservices 2nd Ed — Ch. 11 (Security & Least Privilege)",
          "https://www.oreilly.com/library/view/building-microservices-2nd/9781492034018/"
        ],
        [
          "PostgreSQL Official Docs — Ch. 22 & 5.9 (Roles & Row-Level Security)",
          "https://www.postgresql.org/docs/current/ddl-rowsecurity.html"
        ]
      ],
      "codeHint": "-- W48: Row-Level Security (RLS) cô lập dữ liệu đa tenant trên PostgreSQL 18\nALTER TABLE core.orders ENABLE ROW LEVEL SECURITY;\nCREATE POLICY orders_tenant_isolation ON core.orders\n  USING (tenant_id = current_setting('app.current_tenant')::bigint);\n\n-- Mỗi request từ backend đặt: SET LOCAL app.current_tenant = '42';",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Zero-Trust, Least Privilege & OWASP cơ bản",
          "objective": "Không bao giờ chạy backend bằng tài khoản superuser postgres.",
          "exercise": "1) Đọc PG Docs Ch.22 & Ch.5.9.\n2) Lập bảng tách biệt 3 role: app_migrator (DDL), app_rw (chỉ CRUD bảng cần), app_ro (chỉ đọc báo cáo masked view).\nDoD: Chặn rủi ro lộ 1 endpoint kéo sập cả DB."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Tạo Role & phân quyền chặt trên PG 18",
          "objective": "Áp dụng ngay nguyên tắc đặc quyền tối thiểu.",
          "exercise": "1) Tạo script SQL thu hồi quyền PUBLIC, cấp đúng SELECT/INSERT/UPDATE cần thiết cho app_rw.\n2) Test app_rw cố chạy DROP TABLE hoặc TRUNCATE → bị chặn quyền.\nDoD: Pass kiểm tra security role matrix."
        },
        {
          "title": "Thực hành chuyên sâu 1: Cô lập dữ liệu Multi-tenant bằng RLS",
          "objective": "Bảo vệ cấp dòng ngay tại database đề phòng dev quên WHERE tenant_id = ?.",
          "exercise": "1) Bật ENABLE ROW LEVEL SECURITY trên orders, viết policy dựa trên current_setting('app.current_tenant').\n2) Đăng nhập app_rw đặt tenant=1 chỉ thấy đơn tenant 1; đặt tenant=2 chỉ thấy đơn tenant 2.\nDoD: Test cố tình SELECT * không có WHERE vẫn không lộ chéo dữ liệu."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Kiểm thử chống SQL Injection & Secrets",
          "objective": "Xác nhận 100% query dùng parameterized queries.",
          "exercise": "1) Tạo 1 query nối chuỗi lỗi để thử payload ' OR 1=1 --, sau đó sửa bằng placeholder ($1 / %s).\n2) Kiểm tra Git repo không commit mật khẩu/JWT secret (dùng .env.example + .gitignore).\nDoD: Quét toàn repo sạch secrets."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Audit Trail & mã hóa kết nối TLS/mật khẩu",
          "objective": "Đáp ứng tiêu chuẩn bảo mật ứng dụng doanh nghiệp.",
          "exercise": "1) Rà soát bảng customers dùng hash mật khẩu Argon2id/bcrypt (không lưu plaintext/MD5).\n2) Kiểm tra trigger/bảng audit_logs (append-only, app_rw chỉ được INSERT không được DELETE).\nDoD: Chứng minh không thể tự xóa vết thao tác nhạy cảm."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn thiện w48/security_hardening.sql",
          "objective": "Đóng gói gói bảo mật sẵn sàng bê nguyên vào Capstone.",
          "exercise": "1) Gom role SQL, RLS policy, audit_logs, parameterized test và checklist bảo mật 12 mục.\nDoD: Chạy test từ DB sạch pass toàn bộ."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Rủi ro RLS với Connection Pooling",
          "objective": "Bẫy rò rỉ tenant nếu quên dùng SET LOCAL.",
          "exercise": "1) Ghi nhớ BẮT BUỘC dùng SET LOCAL bên trong transaction thay vì SET session-level để PgBouncer không chuyển nhầm tenant cho request sau.\nDoD: Nắm vững bảo mật thực tế."
        }
      ]
    },
    "49": {
      "readings": [
        [
          "Building Microservices 2nd Ed — Ch. 13 (Bringing It All Together)",
          "https://www.oreilly.com/library/view/building-microservices-2nd/9781492034018/"
        ],
        [
          "ADR GitHub — Architecture Decision Records",
          "https://adr.github.io/"
        ]
      ],
      "codeHint": "# W49: Checklist Capstone PRD & NFR định lượng (không viết \"nhanh\", \"ổn định\")\n# FR-01..FR-08: Đặt hàng, giữ kho chống bán âm, thanh toán idempotent, tra cứu lịch sử...\n# NFR:\n#   - Availability: 99.9% (checkout path)\n#   - Latency: POST /orders p95 < 250ms; GET /products p95 < 50ms\n#   - Throughput: 200 RPS đọc / 50 TPS đặt hàng sustained (200 TPS burst)\n#   - Consistency: Stock = CP (0 oversell); Order list = eventual < 2s\n#   - Recovery: RPO <= 5 phút, RTO <= 30 phút",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Chốt đề bài Capstone & người dùng mục tiêu",
          "objective": "Chọn 1 đề tài đủ sâu để áp dụng toàn bộ 48 tuần đã học.",
          "exercise": "1) Chốt 1 trong 3 đề tài: (A) E-Commerce & Kho vận phân tán (mở rộng shop_lab), (B) Ví điện tử & Sổ cái Ledger, hoặc (C) Đặt vé Flash Sale chịu tải cao.\n2) Viết Scope In/Out rõ ràng không lan man.\nDoD: 1 đề tài duy nhất được chốt dứt khoát."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Viết PRD — Functional Requirements (FR)",
          "objective": "Định nghĩa hành vi hệ thống dưới dạng user stories có tiêu chí nghiệm thu.",
          "exercise": "1) Viết 8–10 yêu cầu chức năng cốt lõi (FR-01..10) kèm luồng lỗi (hết hàng, trùng request, timeout cổng thanh toán, hủy đơn).\nDoD: Mỗi FR gắn tiêu chí đo kiểm Pass/Fail."
        },
        {
          "title": "Thực hành chuyên sâu 1: Định lượng NFR & SLI/SLO cụ thể",
          "objective": "Mọi quyết định thiết kế đều phải xuất phát từ con số NFR.",
          "exercise": "1) Ghi rõ mục tiêu QPS đọc/ghi (bình thường & peak 5×), độ trễ p95/p99, kích thước dữ liệu năm 1 & năm 3, yêu cầu CP/AP, RPO/RTO, bảo mật.\nDoD: Tuyệt đối không dùng từ mơ hồ \"nhanh/mạnh/tối ưu\"."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Ước tính Back-of-the-Envelope ban đầu",
          "objective": "Kiểm tra sơ bộ tính khả thi về RAM, đĩa và băng thông.",
          "exercise": "1) Tính Storage = rows/ngày × 365 × row_size × 1.5 (index) × replication factor.\n2) Tính peak RPS, QPS DB sau cache hit 80% và băng thông mạng.\nDoD: Lưu bảng công thức dễ điều chỉnh."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Sơ đồ rủi ro & Anti-goals",
          "objective": "Chủ động khoanh vùng những gì CHƯA giải quyết ở bản v1.",
          "exercise": "1) Liệt kê Top 5 rủi ro kỹ thuật (hot SKU flash sale, double charge, lag read model...) + biện pháp giảm thiểu.\n2) Viết rõ 3 Non-goals (vd: không làm multi-region active-active trong bản v1).\nDoD: Phạm vi thực tế, hoàn thành được trong 11 tuần."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Xuất docs/capstone_prd.md",
          "objective": "Đóng gói đề cương chính thức của đồ án tốt nghiệp.",
          "exercise": "1) Tổng hợp Đề tài, FR, NFR, Back-of-the-Envelope, Risks & Non-goals thành PRD hoàn chỉnh.\nDoD: Đọc lại dưới góc độ Tech Lead thấy logic xuyên suốt."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Đối chiếu đề cương với 5 trụ cột lộ trình",
          "objective": "Đảm bảo đồ án chạm đủ SQL, Design, Tuning, Distributed, Governance.",
          "exercise": "1) Map từng phần PRD với trụ cột tương ứng; bổ sung nếu còn thiếu trụ cột nào.\nDoD: Phủ đủ 5/5 trụ cột."
        }
      ]
    },
    "50": {
      "readings": [
        [
          "C4 Model Official Guide — Context & Container Diagrams",
          "https://c4model.com/"
        ],
        [
          "ADR GitHub — Architecture Decision Records",
          "https://adr.github.io/"
        ]
      ],
      "codeHint": "// W50: Phân rã C4 Container Diagram cho Capstone (Mermaid)\n/*\nflowchart LR\n  User --> GW[API Gateway / Rate Limit]\n  GW --> Cat[Catalog Service]\n  GW --> Ord[Order Service]\n  Cat --> R[(Redis Cache)]\n  Cat --> CDB[(catalog_db PG18)]\n  Ord --> ODB[(order_db PG18 + Outbox)]\n  ODB -->|Debezium CDC| K[[Kafka]]\n  K --> Inv[Inventory Consumer]\n  K --> RM[Read Projection Worker]\n*/",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Kiến trúc tổng thể & C4 Model Level 1–2",
          "objective": "Truyền đạt bức tranh lớn trực quan cho cả dev lẫn quản lý.",
          "exercise": "1) Đọc c4model.com.\n2) Vẽ C4 Level 1 (System Context: Users, External Payment/Shipping) và Level 2 (Containers: Gateway, Services, PG, Redis, Kafka, Monitoring).\nDoD: Ghi rõ giao thức trên từng mũi tên (HTTPS, TCP, WAL, Kafka)."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Vẽ Sequence Diagram 3 luồng chính",
          "objective": "Kiểm chứng luồng tương tác chi tiết không sót bước lỗi.",
          "exercise": "1) Vẽ 3 Mermaid Sequence Diagram: (1) Đọc SP qua Cache-aside, (2) Đặt hàng happy path + Outbox + Saga, (3) Thanh toán thất bại + bù trừ kho.\nDoD: Ghi rõ đâu là boundary transaction."
        },
        {
          "title": "Thực hành chuyên sâu 1: Thiết kế chiến lược Cache, Partition & Sharding",
          "objective": "Định hình rõ từng lớp tăng tốc và mở rộng.",
          "exercise": "1) Ghi key pattern Redis, TTL+jitter, cách invalidate.\n2) Xác định bảng nào Range Partition theo tháng và dự trù shard key nếu vượt 1 primary.\nDoD: Đính kèm thẳng vào doc kiến trúc."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Viết 3 bản ADR kiến trúc quan trọng",
          "objective": "Ghi lại tư duy đánh đổi như một Architect thực thụ.",
          "exercise": "1) ADR-001: Database-per-Service vs Shared DB.\n2) ADR-002: Orchestration Saga + Outbox vs 2PC/Choreography.\n3) ADR-003: PostgreSQL + Redis + Kafka (tại sao không dùng thêm Mongo/Cassandra ở v1).\nDoD: Đủ Context, Options, Decision, Consequences."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Review kiến trúc tìm Single Point of Failure",
          "objective": "Phát hiện điểm nghẽn trước khi viết dòng code đầu tiên.",
          "exercise": "1) Khoanh tròn mọi SPOF trên sơ đồ C4 (1 PG primary, 1 Redis, 1 Gateway, 1 Broker).\n2) Ghi rõ phương án HA (standby/cluster/sentinel) ở Phase 2.\nDoD: Có bảng đánh giá SPOF minh bạch."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Xuất docs/architecture.md & docs/adr/*",
          "objective": "Hoàn tất hồ sơ kiến trúc Capstone sẵn sàng duyệt.",
          "exercise": "1) Đưa C4 L1–L2, 3 Sequence Diagrams, Caching/Sharding plan, SPOF table và 3 ADR vào repo.\nDoD: Render Mermaid sạch trên GitHub."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Thử giải thích kiến trúc trong 5 phút",
          "objective": "Tập dượt kỹ năng trình bày system design rõ ràng, đúng trọng tâm.",
          "exercise": "1) Tự nói to đi theo thứ tự: NFR → High-level C4 → Data flow → Failure handling → Trade-offs.\nDoD: Trình bày gãy gọn dưới 5 phút."
        }
      ]
    },
    "51": {
      "readings": [
        [
          "DBML Official Documentation — Complete Reference",
          "https://dbml.dbdiagram.io/docs/"
        ],
        [
          "OpenAPI 3.1 Specification",
          "https://swagger.io/specification/"
        ]
      ],
      "codeHint": "# W51: Khung Contract & DB Design Freeze cho Capstone\n# 1. docs/erd/capstone.dbml        -> 15–22 bảng chia theo schema/DB service\n# 2. docs/openapi/capstone.yaml    -> 10–12 endpoint lõi + RFC 9457 error\n# 3. docs/events/*.schema.json     -> JSON Schema event v1 + envelope chung\n# 4. services/*/migrations/V1*.sql -> Tạo DB + role + RLS sạch từ 0",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Thiết kế ERD chi tiết cho từng Bounded Context",
          "objective": "Chuyển C4 container sang cấu trúc bảng chính xác (15–22 bảng).",
          "exercise": "1) Viết docs/erd/capstone.dbml chia nhóm TableGroup rõ ràng (Catalog, Inventory, Order, Payment, ReadModel).\n2) Kiểm tra tuyệt đối không có FK cắt ngang ranh giới service.\nDoD: Render sạch trên dbdiagram.io."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Data Dictionary, Index Plan & Partition",
          "objective": "Hoạch định ngay các index thiết yếu từ access pattern thay vì chờ chậm mới thêm.",
          "exercise": "1) Lập Data Dictionary cho toàn bộ bảng Capstone (cờ PII, kiểu NUMERIC/TIMESTAMPTZ).\n2) Lập bảng Access Pattern → Index đề xuất (ESR, partial, covering, keyset).\nDoD: Phủ 100% query lõi trong PRD."
        },
        {
          "title": "Thực hành chuyên sâu 1: Viết OpenAPI Specification đầy đủ",
          "objective": "Khóa chặt hợp đồng API cho frontend/test client.",
          "exercise": "1) Đặc tả 10–12 endpoint chính (auth, catalog, reserve, create order kèm Idempotency-Key, cancel, order list keyset pagination).\n2) Kèm request/response example và mã lỗi 400/401/403/409/422/429/503.\nDoD: Lint YAML sạch không lỗi."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Khóa Event Contracts & State Transitions",
          "objective": "Chống bug trạng thái không hợp lệ khi tích hợp async.",
          "exercise": "1) Xuất JSON Schema cho toàn bộ event v1 (OrderCreated, StockReserved, StockReleased, PaymentSucceeded, PaymentFailed, OrderConfirmed).\n2) Vẽ ma trận chuyển trạng thái hợp lệ (vd: CANCELLED không được sang SHIPPED).\nDoD: Validate toàn bộ JSON sample pass."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Viết bộ Migration V1 cho từng service DB",
          "objective": "Đưa toàn bộ bản vẽ thành SQL chạy được thật.",
          "exercise": "1) Tạo migration SQL tạo schema, bảng, PK/FK nội bộ, CHECK, Partial Index, outbox_events, inbox_events, idempotency_keys, RLS.\n2) Gắn README cách chạy migrate.\nDoD: Chạy 1 mạch sạch trên Docker PG 18."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn thiện MP12 — Đóng băng Design Baseline",
          "objective": "Đóng gói trọn bộ sản phẩm thực hành Tháng 12 (MP12).",
          "exercise": "1) Chốt Docker Compose cơ bản (PG, Redis, Kafka) + Security Roles (W48) + PRD + C4 + ERD + OpenAPI + Event Schemas + 3 ADRs.\nDoD: Nghiệm thu xong 3/3 checklist MP12."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Design Freeze Checklist",
          "objective": "Rà soát cuối trước khi bắt tay code Vertical Slice W52.",
          "exercise": "1) Xác nhận mọi FR trong PRD đều có bảng, endpoint và event tương ứng.\nDoD: Không sót mảnh ghép quan trọng nào."
        }
      ]
    },
    "52": {
      "readings": [
        [
          "PostgreSQL Official Docs — Ch. 13 (Transactions & Locking)",
          "https://www.postgresql.org/docs/current/mvcc.html"
        ],
        [
          "Microservices.io — Transactional Outbox",
          "https://microservices.io/patterns/data/transactional-outbox.html"
        ]
      ],
      "codeHint": "# W52: Lát cắt dọc (Vertical Slice) chạy thông qua Docker Compose\n# POST /api/orders -> Gateway -> Order Service\n#   -> Atomic TX (order_db): insert order + items snapshot + outbox_events + idempotency_key\n#   -> Call/Reserve Inventory (hoặc async Saga)\n#   -> Response HTTP 201 Created + X-Correlation-ID\n#   -> Verify bằng script integration test tự động!",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Lập khung dự án Vertical Slice Capstone",
          "objective": "Khởi động coding có cấu trúc sạch và tái lập bằng 1 lệnh.",
          "exercise": "1) Tạo repo Capstone chuẩn (services/catalog, services/order, gateway/, infra/docker-compose.yml, tests/).\n2) Nạp biến môi trường qua .env.example và kiểm tra healthcheck /livez, /readyz.\nDoD: docker compose up đưa toàn bộ infra lên healthy."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Implement Catalog Service + Seed dữ liệu",
          "objective": "Dựng mảnh đọc sản phẩm đầu tiên có Redis cache.",
          "exercise": "1) Triển khai API GET /products, GET /products/{id} kèm Redis cache-aside (TTL+jitter).\n2) Viết script seed 1.000 danh mục/SP/SKU kèm tồn kho.\nDoD: Response < 50ms khi cache hit."
        },
        {
          "title": "Thực hành chuyên sâu 1: Implement Order Service — POST /orders",
          "objective": "Hiện thực hóa trái tim nghiệp vụ ghi có tính nguyên tử.",
          "exercise": "1) Cài POST /orders (snapshot tên/giá, lưu orders + order_items + outbox_events trong 1 TX).\n2) Cài Idempotency-Key chống double-order ngay từ ngày đầu.\nDoD: Trả HTTP 201 và lưu đúng 1 outbox event."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Tích hợp Inventory Reserve chống bán âm",
          "objective": "Bảo đảm tính nhất quán CP cho tồn kho khi tranh chấp.",
          "exercise": "1) Cài API/logic giữ kho dùng atomic conditional UPDATE (stock >= qty) hoặc FOR UPDATE.\n2) Viết test 20 request song song mua 5 cái cuối → đúng 5 thành công, 15 báo 409 Conflict.\nDoD: 0 oversell."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Dựng Gateway & Smoke Test E2E",
          "objective": "Nối thông suốt Client → Gateway → Catalog/Order/DB.",
          "exercise": "1) Cấu hình API Gateway định tuyến cả 2 service kèm correlation_id.\n2) Viết script pytest/curl kiểm tra toàn chuỗi: lấy SP → đặt đơn → gọi lại cùng Idempotency-Key → đọc lại đơn.\nDoD: Smoke test pass 100%."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn chỉnh Vertical Slice v0.1",
          "objective": "Chốt mốc chạy thật đầu tiên (working software > slides).",
          "exercise": "1) Dựng demo từ volume trắng chỉ với 1 lệnh make up && make seed && make test-smoke.\n2) Cập nhật README.md hướng dẫn chạy nhanh.\nDoD: Gắn tag capstone-v0.1-slice."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Rà soát Structured Logs & SQL Queries",
          "objective": "Đảm bảo code sạch trước khi đắp thêm async pipeline ở W53.",
          "exercise": "1) Kiểm tra 100% SQL dùng tham số hóa, log có trace_id, không nuốt exception.\nDoD: 0 lỗi bảo mật/log rác."
        }
      ]
    },
    "53": {
      "readings": [
        [
          "Debezium Official Docs — Outbox Event Router",
          "https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html"
        ],
        [
          "Microservices.io — Saga & CQRS",
          "https://microservices.io/patterns/data/saga.html"
        ]
      ],
      "codeHint": "# W53: Outbox -> Broker -> Consumer Pipeline kiểm chứng toàn diện\n# 1. OrderCreated event -> Inventory Consumer / Payment Worker -> cập nhật saga state\n# 2. OrderUpdated event -> Read Model Projector -> order_summary_read (version check!)\n# 3. Poison pill event  -> Retry 3x -> Dead Letter Queue (orders.dlq)\n# 4. Nightly job        -> Đối soát order_db vs order_summary_read (diff = 0)",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Nối Outbox Relay / Debezium vào Capstone",
          "objective": "Biến bảng outbox_events đã ghi ở W52 thành luồng sự kiện sống.",
          "exercise": "1) Cài Debezium connector (hoặc Polling Relay SKIP LOCKED nếu giới hạn RAM máy).\n2) Xác nhận tạo đơn mới là thấy ngay message chuẩn Envelope v1 trên Kafka.\nDoD: Latency Outbox → Broker < 1–2 giây."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Implement Read Model Projector (CQRS)",
          "objective": "Tối ưu màn hình lịch sử đơn hàng & báo cáo.",
          "exercise": "1) Tạo bảng order_summary_read + endpoint GET /orders (Keyset Pagination).\n2) Viết consumer cập nhật read model idempotent (inbox_events) và chặn out-of-order bằng version.\nDoD: Đơn mới hiện trên trang đọc trong vài giây."
        },
        {
          "title": "Thực hành chuyên sâu 1: Implement luồng Saga Thanh toán & Bù trừ",
          "objective": "Hoàn thiện đầy đủ luồng đơn hàng (Confirmed vs Failed/Cancelled).",
          "exercise": "1) Viết Mock Payment Worker hỗ trợ cờ tỷ lệ lỗi/độ trễ để kiểm thử.\n2) Payment thất bại → phát event kích hoạt release_inventory() bù trừ kho và cập nhật read model về CANCELLED.\nDoD: Kiểm chứng tồn kho khớp chính xác sau hủy."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: DLQ, Poison Pill & Idempotent Replay",
          "objective": "Gia cố sức chịu đựng của tầng tiêu thụ event.",
          "exercise": "1) Bơm 1 event lỗi format → xác nhận tự retry và chuyển sang DLQ mà không chặn event kế tiếp.\n2) Replay toàn bộ event vào bảng order_summary_read đã TRUNCATE → dựng lại giống hệt 100%.\nDoD: Pass cả 2 bài test độ bền."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Cache Invalidation khi Catalog đổi giá",
          "objective": "Đảm bảo dữ liệu hiển thị sản phẩm không bị cũ quá lâu.",
          "exercise": "1) Khi gọi PUT /products/{id} cập nhật giá → DB commit → xóa key Redis tương ứng (kèm fallback TTL).\n2) Xác nhận đọc lại ngay thấy giá mới.\nDoD: 0 sai lệch giá trên trang chi tiết SP."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Suite Integration Tests tự động E2E Async",
          "objective": "Tự động hóa kiểm chứng cả happy path lẫn fail path.",
          "exercise": "1) Viết script tests/test_e2e_async.py chạy 6 kịch bản: happy path, duplicate key, out-of-order event, payment fail bù trừ, poison pill DLQ, rebuild read model.\nDoD: 6/6 test PASS."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Kiểm tra Job Đối soát số liệu Write vs Read",
          "objective": "Khóa an toàn tính đúng đắn dữ liệu phân tán.",
          "exercise": "1) Chạy SQL đối chiếu COUNT(*) và SUM(total_amount) giữa order_db.orders và order_summary_read.\nDoD: Chênh lệch = 0.00."
        }
      ]
    },
    "54": {
      "readings": [
        [
          "PostgreSQL Official Docs — Ch. 22, 26 & 28 (Security, Backup, Monitoring)",
          "https://www.postgresql.org/docs/current/backup.html"
        ],
        [
          "Building Microservices 2nd Ed — Ch. 10–11 (Observability & Security)",
          "https://www.oreilly.com/library/view/building-microservices-2nd/9781492034018/"
        ]
      ],
      "codeHint": "# W54: Chaos Checklist thực chiến trên Docker Compose\n# Test 1: docker stop redis        -> Catalog fallback đọc PG, không 500!\n# Test 2: docker stop kafka        -> POST /orders vẫn lưu DB + Outbox; bật lại tự xả!\n# Test 3: Payment timeout 5s       -> Circuit breaker Open -> Cancel/Retry an toàn!\n# Test 4: Xóa nhầm bảng / dòng     -> Chạy PITR restore -> Kiểm chứng RPO/RTO!",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Áp dụng RBAC, RLS & Audit vào Capstone",
          "objective": "Đưa toàn bộ thành quả bảo mật W48 vào sản phẩm cuối.",
          "exercise": "1) Chuyển kết nối app từ postgres superuser sang role app_rw/app_ro.\n2) Bật RLS theo tenant_id (dùng SET LOCAL) và audit_logs append-only.\nDoD: Xác minh chéo tenant bị chặn 100%."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Bật Prometheus/Grafana/Alerts cho Capstone",
          "objective": "Mắt thần quan sát sẵn sàng trước khi test chịu tải và chaos.",
          "exercise": "1) Thu thập metrics từ Gateway/Services/PG exporter.\n2) Mở dashboard hiển thị RPS, p95 latency, error rate, DB connections, cache hit, consumer lag.\nDoD: Mọi biểu đồ lên số liệu sống."
        },
        {
          "title": "Thực hành chuyên sâu 1: Chaos Test #1 — Tắt Redis & Kafka giữa luồng",
          "objective": "Chứng minh kiến trúc chịu lỗi thật chứ không chỉ trên giấy.",
          "exercise": "1) Tắt Redis trong lúc gửi traffic đọc → Catalog giảm tốc nhẹ nhưng vẫn trả 200 OK từ PG.\n2) Tắt Kafka trong lúc đặt 20 đơn → Outbox giữ đủ; bật lại Kafka → 20 đơn đồng bộ sang read model.\nDoD: Zero lost orders."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Chaos Test #2 — Payment Timeout & Fail-Fast",
          "objective": "Kiểm chứng Circuit Breaker bảo vệ tài nguyên máy chủ.",
          "exercise": "1) Bật chế độ mock Payment ngủ 10s → kiểm chứng request timeout sau 1.5–2s và Circuit Breaker nhảy Open.\n2) Tắt delay → đợi cooldown → mạch tự hồi phục Closed.\nDoD: Thread pool không bị treo kiệt."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Diễn tập Backup & Restore (PITR) Capstone",
          "objective": "Đo đúng RPO/RTO thực tế của chính hệ thống Capstone.",
          "exercise": "1) Chạy pg_basebackup cho order_db; cố tình xóa 50 đơn → thực hiện PITR khôi phục lại.\n2) Bấm giờ ghi rõ RTO (phút) và RPO (giây/phút).\nDoD: 50 đơn phục hồi đầy đủ nguyên vẹn."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Viết Runbook Sự cố docs/runbook.md",
          "objective": "Tài liệu cầm tay trực ca thực chiến cho 4 tình huống khẩn.",
          "exercise": "1) Đưa 4 mục: DB CPU/Lock spike, Consumer/CDC Lag tăng cao, Redis down, PITR Restore step-by-step.\nDoD: Lưu cùng log bằng chứng chaos test."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Quét bảo mật & dọn cấu hình cứng",
          "objective": "Đảm bảo repo sẵn sàng công khai trên GitHub làm portfolio.",
          "exercise": "1) Rà .gitignore, không còn password cứng, token, dump data nặng commit vào git.\nDoD: Repo sạch 100%."
        }
      ]
    },
    "55": {
      "readings": [
        [
          "Grafana k6 Documentation — Load Testing Guide",
          "https://grafana.com/docs/k6/latest/"
        ],
        [
          "Use The Index, Luke! — Performance Verification",
          "https://use-the-index-luke.com/"
        ]
      ],
      "codeHint": "// W55: Kịch bản tải Grafana k6 mẫu (docs/perf/load_test.js)\nimport http from 'k6/http';\nimport { check } from 'k6';\nexport const options = {\n  stages: [\n    { duration: '30s', target: 20 },  // warm-up\n    { duration: '2m',  target: 100 }, // sustained load\n    { duration: '30s', target: 0 },   // cool-down\n  ],\n  thresholds: { http_req_duration: ['p(95)<250'], http_req_failed: ['rate<0.01'] },\n};",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Lập kế hoạch tải sát thực tế Capstone",
          "objective": "Không đo benchmark kiểu vô nghĩa chỉ bắn 1 key lặp lại.",
          "exercise": "1) Chuẩn bị dữ liệu 1M–2M dòng orders, 50k SKU phân bố nóng/lạnh (Pareto 80/20).\n2) Thiết kế kịch bản trộn: 70% duyệt SP, 20% xem lịch sử đơn, 10% đặt hàng ghi DB.\nDoD: File seed & test plan rõ ràng."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Chạy Load Test vòng 1 (Baseline) bằng k6/pgbench",
          "objective": "Đo và bộc lộ điểm nghẽn thực sự dưới áp lực đồng thời.",
          "exercise": "1) Chạy tải tăng dần 20 → 100 → 200 VUs qua Gateway.\n2) Ghi p50, p95, p99, TPS, error rate, CPU/RAM container và Top queries từ pg_stat_statements.\nDoD: Lưu nguyên output baseline."
        },
        {
          "title": "Thực hành chuyên sâu 1: Sửa 3 nút thắt lớn nhất vừa phát hiện",
          "objective": "Áp dụng quy trình khoa học đo → sửa → đo lại.",
          "exercise": "1) Chạy EXPLAIN (ANALYZE, BUFFERS) cho Top 3 slow queries.\n2) Tối ưu: bổ sung Composite/Covering Index, chỉnh keyset pagination, tinh chỉnh connection pool/Redis TTL/shared_buffers.\nDoD: Mỗi thay đổi đều ghi chú lý do."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Chạy Stress/Spike Test kiểu Flash Sale",
          "objective": "Kiểm tra điểm gãy (breaking point) và khả năng tự hồi phục.",
          "exercise": "1) Bắn spike 300 request cùng 1 SKU có stock = 100 trong 5 giây.\n2) Xác nhận: 0 bán âm (stock cuối = 0, đúng 100 đơn), lỗi 409 rõ ràng, hệ thống ổn định lại sau spike.\nDoD: Không crash container nào."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Chạy Load Test vòng 2 (After Tuning)",
          "objective": "Đo lường khách quan mức cải thiện sau khi tối ưu.",
          "exercise": "1) Chạy đúng kịch bản vòng 1 trên cùng cấu hình máy.\n2) Vẽ bảng so sánh Before vs After (p50/p95/p99, TPS, DB CPU, Buffers read).\nDoD: Đối chiếu trực tiếp với NFR đã chốt ở W49."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn thiện MP13 — Slice, Chaos & Benchmark",
          "objective": "Đóng gói trọn bộ sản phẩm thực hành Tháng 13 (MP13).",
          "exercise": "1) Xuất docs/benchmark_report.md (kèm link Chaos/PITR W54 và Vertical Slice/Async W52–W53).\nDoD: Nghiệm thu xong 3/3 checklist MP13."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Trung thực kỹ thuật về giới hạn phần cứng laptop",
          "objective": "Nêu rõ nút thắt laptop vs cấu hình production thật.",
          "exercise": "1) Ghi chú cấu hình máy đo (CPU cores, RAM, SSD) và giải thích số liệu ngoại suy nào hợp lý/không hợp lý.\nDoD: Báo cáo mang tính kỹ sư chuẩn mực."
        }
      ]
    },
    "56": {
      "readings": [
        [
          "DDIA — Ch. 1 (Scalability, Load Parameters & Headroom)",
          "https://dataintensive.net/"
        ],
        [
          "Building Microservices 2nd Ed — Ch. 13 (Scaling Roadmap)",
          "https://www.oreilly.com/library/view/building-microservices-2nd/9781492034018/"
        ]
      ],
      "codeHint": "# W56: Khung Capacity Planning 1–3 năm (ví dụ bảng orders)\n# Giả định: 100k đơn/ngày (Năm 1), tăng 3x/năm (Năm 3: 900k đơn/ngày)\n# - Peak RPS (gấp 5x avg, 80% đọc): ~250 RPS (Năm 1) -> ~2.250 RPS (Năm 3)\n# - Storage thô 1 năm (Năm 1): 36.5M dòng * 450B * 1.5 (index) ~= 24.6 GB\n# - Cộng Replica (2x) + WAL/Backup (30%): ~64 GB; Headroom RAM (25% hot set) >= 16–32 GB",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Chuyển số đo Benchmark thành mô hình tăng trưởng",
          "objective": "Biết lập kế hoạch hạ tầng 1–3 năm thay vì đoán mò số server.",
          "exercise": "1) Học cách đặt Load Parameters (DDIA Ch.1): DAU, orders/day, peak-to-avg ratio (5×–10× flash sale), retention years.\n2) Tính hệ số dự phòng an toàn (headroom 40–50% trước khi scale).\nDoD: Có bộ giả định đầu vào minh bạch."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Bảng dự toán Dung lượng Storage 3 năm",
          "objective": "Tính toán chi tiết từ kích thước 1 dòng đo thật bằng pg_column_size.",
          "exercise": "1) Đo kích thước thật 1 dòng của orders, order_items, outbox, events, read_model bằng SQL.\n2) Nhân ra năm 1, năm 2, năm 3 kèm index overhead, replication factor, backup/WAL.\nDoD: Bảng tính rõ ràng bằng Excel/Markdown."
        },
        {
          "title": "Thực hành chuyên sâu 1: Dự toán CPU, RAM Working Set, IOPS & Băng thông",
          "objective": "Tránh mua thừa lãng phí hoặc mua thiếu sập giờ cao điểm.",
          "exercise": "1) Ước tính hot working set (30 ngày gần nhất) để chọn RAM đảm bảo shared_buffers/cache hit > 98%.\n2) Dự toán IOPS ghi (WAL + checkpoint + index) và băng thông Kafka/Redis.\nDoD: Đủ 4 cột CPU/RAM/IOPS/Network."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Xác định 4 Trigger Threshold cần scale",
          "objective": "Xây lộ trình nâng cấp từng nấc rõ ràng (không làm quá sớm).",
          "exercise": "1) Đặt ngưỡng kích hoạt: Phase 1 (Vertical/Tuning) → Phase 2 (Read Replica + Connection Pool) → Phase 3 (Partition/Archive) → Phase 4 (Sharding/Cluster).\n2) Ghi rõ con số CPU/lag/storage nào thì chuyển phase.\nDoD: Bản đồ tiến hóa kiến trúc 4 nấc."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Chiến lược Tiết kiệm chi phí & Data Lifecycle",
          "objective": "Giảm hóa đơn cloud bằng Retention & Tiered Storage.",
          "exercise": "1) Lập chính sách nóng/ấm/lạnh: 90 ngày gần nhất trên SSD NVMe, >1 năm nén/export Parquet lên Object Storage (S3/R2).\n2) Đánh giá chi phí giảm được bao nhiêu % dung lượng DB nóng.\nDoD: Chính sách retention rõ từng bảng."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn thiện docs/capacity_plan.md",
          "objective": "Đóng gói tài liệu lập kế hoạch công suất chuyên nghiệp.",
          "exercise": "1) Gom bảng giả định, storage 3 năm, compute/RAM/IOPS, trigger 4 phase và chiến lược archiving.\nDoD: Nhất quán 100% với số đo benchmark W55."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Kiểm tra \"Điểm gãy đầu tiên khi traffic tăng 10×\"",
          "objective": "Chuẩn bị trước cho câu hỏi kinh điển của System Design Interview.",
          "exercise": "1) Chỉ đích danh 2 điểm gãy đầu tiên (vd: write lock Hot SKU, single primary connections) và hướng xử lý.\nDoD: Trả lời sắc bén."
        }
      ]
    },
    "57": {
      "readings": [
        [
          "ADR GitHub — Documentation Templates",
          "https://adr.github.io/"
        ],
        [
          "DDIA — tổng hợp (Reliability, Scalability, Maintainability)",
          "https://dataintensive.net/"
        ]
      ],
      "codeHint": "# W57: Khung System Design Document (10 mục chuẩn Senior/Staff)\n# 1. Executive Summary & Goals/Non-goals      6. Consistency, Failures & Edge Cases\n# 2. Functional & Non-Functional Reqs         7. Security, RBAC/RLS & Compliance\n# 3. High-Level Architecture (C4 L1–L2)       8. Observability, SLI/SLO & Runbook\n# 4. Data Architecture (ERD, Index, Shard)    9. Benchmarks & Capacity Plan (1–3 yrs)\n# 5. API & Event Contracts / Workflows       10. ADRs, Trade-offs & Future Roadmap",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Cấu trúc System Design Document 10 mục",
          "objective": "Hợp nhất toàn bộ mảnh ghép tài liệu thành 1 bản báo cáo đẳng cấp.",
          "exercise": "1) Tạo docs/system_design_document.md theo khung 10 mục chuẩn.\n2) Lập mục lục ngắn gọn, dẫn link trực tiếp sang file ERD/ADR/OpenAPI/Runbook/Benchmark trong repo.\nDoD: Khung 10 mục rõ ràng."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Hoàn thiện mục 1–4 (Bối cảnh & Data)",
          "objective": "Viết súc tích, có sơ đồ và bảng thay cho văn dài dòng.",
          "exercise": "1) Chép chọn lọc PRD, NFR định lượng, C4 L1–L2, tổng quan ERD, Index Plan và Partitioning.\n2) Đảm bảo mọi hình ảnh/Mermaid hiển thị sạch.\nDoD: Đọc lướt 2 phút nắm ngay kiến trúc."
        },
        {
          "title": "Thực hành chuyên sâu 1: Hoàn thiện mục 5–7 (Workflow, Lỗi & Bảo mật)",
          "objective": "Chứng minh độ chín kỹ thuật qua cách xử lý trường hợp xấu.",
          "exercise": "1) Tổng hợp API/Event Contracts, Sequence Diagram Saga + Outbox/CQRS, ma trận Failure Modes (Redis/Kafka/Payment/DB fail) và RBAC/RLS/PII.\nDoD: Không né tránh điểm yếu/hạn chế."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Hoàn thiện mục 8–10 (SLO, Perf, ADRs)",
          "objective": "Chốt bằng chứng số đo và lộ trình tương lai.",
          "exercise": "1) Đính kèm SLO/Error budget, bảng Benchmark Before/After W55, Capacity Plan W56, tổng hợp ADR và 3 Trade-offs lớn nhất (ưu/nhược/điều kiện đổi ý).\nDoD: Tròn 10/10 mục hoàn chỉnh."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Dựng trang chủ README.md Portfolio",
          "objective": "Giúp người tuyển dụng/reviewer hiểu ngay giá trị dự án trong 30 giây.",
          "exercise": "1) Viết README.md gồm: tóm tắt 3 dòng, sơ đồ C4, bảng kết quả benchmark ấn tượng, lệnh 1-step Quickstart, cấu trúc repo và link đọc System Design Doc.\nDoD: Repo nhìn gọn, chuyên nghiệp."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Xuất PDF & tự kiểm tra liên kết",
          "objective": "Đảm bảo tài liệu đọc mượt trên cả GitHub lẫn khi gửi PDF.",
          "exercise": "1) Kiểm tra 100% đường dẫn tương đối, code block, sơ đồ Mermaid không lỗi cú pháp.\n2) Đọc lại soát chính tả & nhất quán thuật ngữ.\nDoD: Zero broken links."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Bài test \"Đọc như Reviewer khó tính\"",
          "objective": "Phát hiện lỗ hổng lập luận trước buổi diễn tập phản biện W58.",
          "exercise": "1) Tự đánh dấu 3 điểm trong SDD dễ bị chất vấn nhất và ghi thêm 2 dòng làm rõ/bằng chứng.\nDoD: Văn bản chặt chẽ, trung thực."
        }
      ]
    },
    "58": {
      "readings": [
        [
          "DDIA — Ôn tập các chương 3, 5, 6, 7, 8, 9, 11",
          "https://dataintensive.net/"
        ],
        [
          "Building Microservices 2nd Ed — Ôn tập Ch. 4–6, 10–12",
          "https://www.oreilly.com/library/view/building-microservices-2nd/9781492034018/"
        ]
      ],
      "codeHint": "# W58: 3 Nhóm câu hỏi phản biện System Design (5 câu / nhóm = 15 câu)\n# - Nhóm A (DB/SQL/Tuning): Page/MVCC bloat? Composite ESR? Keyset vs OFFSET? Write Skew? PITR?\n# - Nhóm B (Phân tán): Dual-write/Outbox? Hot shard key? Replication lag? Saga thiếu I? Cache Stampede?\n# - Nhóm C (Vận hành/Trade-off): Khi nào Monolith? Vì sao không NoSQL? SPOF lớn nhất? 10x traffic gãy đâu?",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Phản biện nhóm A — SQL, MVCC & Tuning (Câu 1–5)",
          "objective": "Rèn phản xạ trả lời sâu vào bản chất PostgreSQL.",
          "exercise": "1) Tự trả lời viết/nói 5 câu: (1) Vì sao MVCC gây bloat & chỉnh autovacuum? (2) Chọn thứ tự Composite Index? (3) Keyset vs OFFSET? (4) Tái hiện/chặn Write Skew? (5) PITR hoạt động nhờ gì?\nDoD: Gắn kèm bằng chứng từ lab Q1/Q3."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Phản biện nhóm B — Phân tán & Event (Câu 6–10)",
          "objective": "Tự tin bảo vệ các mẫu Outbox, Saga, Sharding, Caching.",
          "exercise": "1) Tự trả lời 5 câu: (6) Tại sao cần Outbox khi có Kafka? (7) Xử lý consumer nhận trùng/lệch thứ tự? (8) Chống Hot SKU / Cache Stampede? (9) Replication lag ảnh hưởng user ra sao? (10) Saga hủy tiền lỗi xử lý thế nào?\nDoD: Đều nêu rõ trade-off."
        },
        {
          "title": "Thực hành chuyên sâu 1: Phản biện nhóm C — Kiến trúc & Chi phí (Câu 11–15)",
          "objective": "Chứng minh tư duy cân bằng giữa kỹ thuật và bài toán kinh doanh.",
          "exercise": "1) Tự trả lời 5 câu: (11) Khi nào KHÔNG nên tách microservices? (12) Vì sao PG+Redis thay vì MongoDB? (13) SPOF lớn nhất hiện tại? (14) Traffic tăng 10× gãy ở đâu trước? (15) Điểm nào bạn muốn làm lại nếu có thêm 1 tháng?\nDoD: Đủ 15/15 câu trong docs/qa_defense.md."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Viết kịch bản Demo 15 phút sắc nét",
          "objective": "Tập trung trình diễn giá trị thật thay vì kéo chuột đọc từng file code.",
          "exercise": "1) Chia timeline 15p: 2p Bối cảnh/NFR → 3p Kiến trúc C4 → 6p Live Demo (đặt đơn idempotent, payment fail bù trừ, tắt Redis/Kafka tự hồi phục) → 2p Benchmark/Capacity → 2p Trade-offs.\nDoD: Không vượt 15 phút khi bấm giờ."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Diễn tập Demo thực tế từ DB trống",
          "objective": "Loại bỏ 100% rủi ro demo gãy do sót dữ liệu cũ hay quên bật service.",
          "exercise": "1) Reset toàn bộ container/volume → chạy script dựng & tập demo trọn 15 phút (quay màn hình hoặc ghi âm để tự xem lại).\nDoD: Demo mượt không vấp lỗi."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn chỉnh bộ Q&A 15 câu + slide/outline Demo",
          "objective": "Sẵn sàng bảo vệ trước bất kỳ buổi review kỹ thuật nào.",
          "exercise": "1) Chỉnh sửa lại các câu trả lời còn lan man (giới hạn 1.5–2 phút/câu theo công thức: Direct Answer → Mechanism → Trade-off → Lab Evidence).\nDoD: Commit docs/qa_defense.md."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Rà soát lại 3 điểm yếu nhất trong trả lời",
          "objective": "Củng cố ngay lỗ hổng cuối cùng trước tuần bàn giao.",
          "exercise": "1) Ôn nhanh lại 3 chủ đề cảm thấy chưa tự tin nhất từ danh sách 15 câu.\nDoD: Giải thích rành mạch không nhìn tài liệu."
        }
      ]
    },
    "59": {
      "readings": [
        [
          "System Design Document W57 & Capstone Repo Checklist",
          ""
        ],
        [
          "Building Microservices 2nd Ed — Ch. 13 (Operational Readiness)",
          "https://www.oreilly.com/library/view/building-microservices-2nd/9781492034018/"
        ]
      ],
      "codeHint": "# W59: Clean-Room Audit Checklist (mô phỏng người mới clone repo)\ngit clone <your-repo> /tmp/clean_check && cd /tmp/clean_check\ncp .env.example .env\nmake up && make migrate && make seed\nmake test-e2e && make test-chaos-quick\n# Kiểm tra: Không file thừa, không secret lộ, CI xanh, 100% doc links hoạt động!",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Chạy Clean-Room Verification từ máy/thư mục mới",
          "objective": "Đảm bảo ai clone repo của bạn về cũng chạy được ngay lần đầu.",
          "exercise": "1) Clone repo sang thư mục mới sạch hoàn toàn.\n2) Chỉ làm đúng theo README.md từ bước 1 đến test E2E.\nDoD: Ghi lại và sửa sạch mọi bước bị thiếu/mơ hồ."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Audit toàn bộ SQL Migrations & Seed",
          "objective": "Chắc chắn không còn lệch giữa tài liệu ERD và DB đang chạy.",
          "exercise": "1) Đối chiếu docs/erd/capstone.dbml vs pg_dump --schema-only.\n2) Xóa DB test và chạy V1 → cuối, kiểm tra negative tests & RLS.\nDoD: 100% khớp tài liệu."
        },
        {
          "title": "Thực hành chuyên sâu 1: Sửa lỗi nhỏ & dọn code chết (Tech Debt)",
          "objective": "Không thêm tính năng mới phút chót — chỉ làm chắc thứ đã có.",
          "exercise": "1) Xóa comment rác, console log thừa, endpoint không dùng, dependency thừa.\n2) Chạy formatter/linter chuẩn cho toàn bộ SQL/Python/YAML.\nDoD: Repo gọn gàng, sạch sẽ."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Viết Post-mortem cho 1 bug khó nhất đã gặp",
          "objective": "Thể hiện văn hóa kỹ thuật không đổ lỗi (blameless) và học từ sự cố.",
          "exercise": "1) Chọn 1 sự cố thật đã trải qua trong Capstone (vd deadlock, out-of-order, cache bug, CDC lag).\n2) Viết ngắn 1 trang docs/postmortem_sample.md (Impact, Timeline, Root Cause, Fix, Prevention).\nDoD: Chuyên nghiệp, sâu sắc."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Dựng Portfolio Showcase tóm tắt 60 tuần",
          "objective": "Biến hành trình 14 tháng thành bằng chứng năng lực thuyết phục.",
          "exercise": "1) Tạo docs/portfolio_index.md liệt kê 5 mốc nổi bật nhất Q1→Q5 kèm link trực tiếp tới bằng chứng (ERD, Benchmark, Isolation Lab, Pipeline, Capstone).\nDoD: Đọc 1 trang thấy toàn bộ chiều sâu kỹ thuật."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Hoàn thiện MP14 — Đóng gói Release Candidate",
          "objective": "Đóng gói trọn bộ sản phẩm thực hành Tháng 14 (MP14).",
          "exercise": "1) Kiểm tra 100% tiêu chí MP14 (Capacity Plan, SDD 10 mục, Demo, Q&A 15 câu, clean-room pass).\n2) Tạo Release Note chuẩn bị gắn tag cuối.\nDoD: Nghiệm thu xong 3/3 checklist MP14."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Khóa code freeze",
          "objective": "Giữ nhánh main tuyệt đối ổn định cho ngày tốt nghiệp W60.",
          "exercise": "1) Chỉ cho phép sửa typo/docs sau ngày hôm nay.\nDoD: Mọi test pass xanh."
        }
      ]
    },
    "60": {
      "readings": [
        [
          "DDIA — Tổng kết & định hướng đọc nâng cao (Papers / Production Ops)",
          "https://dataintensive.net/"
        ],
        [
          "Portfolio & Release Tag v5.0-graduation Checklist",
          ""
        ]
      ],
      "codeHint": "# W60: Đóng gói cột mốc tốt nghiệp 60 tuần\ngit tag -a v5.0-graduation -m \"Complete 60-week System & Database Engineering Roadmap\"\ngit push origin main --tags\n# Backup bản JSON từ nút Export trên Web Tracker lưu cùng repo docs/tracker_backup.json!",
      "days": [
        {
          "title": "Nền tảng & Kiến trúc: Chạy buổi nghiệm thu Demo cuối cùng",
          "objective": "Thực hiện bài trình bày 15 phút trọn vẹn và ghi nhận cảm giác thực tế.",
          "exercise": "1) Thực hiện demo end-to-end theo kịch bản W58 không ngắt quãng.\n2) Export file JSON tracker sao lưu kết quả toàn bộ 60 tuần.\nDoD: Hoàn thành 100% kịch bản demo."
        },
        {
          "title": "Cú pháp & Thiết kế cốt lõi: Gắn Release Tag v5.0-graduation",
          "objective": "Đánh dấu mốc lịch sử trên GitHub cho toàn bộ công trình.",
          "exercise": "1) Tạo GitHub Release v5.0-graduation đính kèm tóm tắt thành quả 5 Quý, bảng benchmark Before/After và link SDD.\nDoD: Trang GitHub Releases hiển thị đẹp, rõ ràng."
        },
        {
          "title": "Thực hành chuyên sâu 1: Tự chấm Rubric Năng lực 5 Quý",
          "objective": "Đánh giá khách quan điểm mạnh vượt trội và vùng cần rèn thêm.",
          "exercise": "1) Tự chấm thang 1–5 cho 10 năng lực: SQL & Window, Internals/MVCC, Modeling/3NF, Indexing/EXPLAIN, Lock/Concurrency, Replication/Partition, Caching/Streaming, Microservices/Saga, Observability/Security, System Design Comm.\nDoD: Ghi rõ dẫn chứng cho từng điểm số."
        },
        {
          "title": "Edge Cases & Bẫy thường gặp: Viết Bài tổng kết Retrospective 60 tuần",
          "objective": "Đúc rút kinh nghiệm học tập và kỹ thuật có giá trị dài lâu.",
          "exercise": "1) Ghi 3 điều làm tốt nhất, 3 sai lầm/bẫy tốn thời gian nhất, 5 bài học kỹ thuật thay đổi tư duy mãi mãi.\nDoD: Lưu docs/retrospective_60_weeks.md."
        },
        {
          "title": "Tối ưu, Kiểm thử & Vận hành: Xuất CV Highlights & Case Study Blog",
          "objective": "Chuyển hóa kiến thức đã làm thành giá trị nghề nghiệp cụ thể.",
          "exercise": "1) Soạn 4–5 bullet points CV chuẩn số liệu thật (vd: giảm p95 > 10× trên 1M–3M dòng, PITR diễn tập, Saga/Outbox 0 oversell/data loss).\n2) Lập dàn ý 1 bài blog kỹ thuật chia sẻ hành trình.\nDoD: Không viết chung chung không số đo."
        },
        {
          "title": "Mini-lab tổng hợp tuần: Chốt Roadmap Tiếp theo (6–12 tháng tới)",
          "objective": "Không dừng lại — xác định hướng tiến hóa chuyên sâu tiếp theo.",
          "exercise": "1) Chọn 1–2 hướng mở rộng: Cloud-Native DB/Kubernetes Operator, ClickHouse/Data Engineering OLAP, Multi-region consensus (Raft/Paxos), hoặc tích hợp full-stack Spring Boot / Java Backend thực chiến với Capstone.\nDoD: Có 3 mục tiêu quý tiếp theo rõ ràng."
        },
        {
          "title": "Tổng kết & Tự kiểm tra: Nghiệm thu Gate Q5 & Tốt nghiệp lộ trình 🎉",
          "objective": "Chúc mừng bạn đã đi trọn hành trình 60 tuần / 14 tháng / 5 quý / 420 ngày!",
          "exercise": "1) Kiểm tra 100% assessment q1_a1..q5_a3 và MP01..MP14 trên Tracker.\n2) Export file JSON sao lưu vĩnh viễn cùng repo GitHub.\nDoD: Chính thức hoàn thành Gate Q5 — sẵn sàng bước vào các dự án production lớn!"
        }
      ]
    }
  }
};
