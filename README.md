# FinPulse AI: Cloud-Native Predictive Analytics Pipeline

Highly scalable, cloud-native predictive analytics pipeline for financial data, designed for real-time anomaly detection and predictive maintenance in large-scale operations.

## Technical Highlights

- **Data Engineering**: Distributed ETL using Spark + Databricks, integrating batch and streaming data via Kafka and Azure Data Factory.
- **Advanced Feature Engineering**: Temporal, statistical, and frequency-domain features (FFT, rolling statistics, time-series decomposition).
- **Machine Learning**: LSTM deep learning architectures in PyTorch for sequence modeling and anomaly detection with Explainable AI (XAI).
- **Real-Time Deployment**: Models exposed via REST API and Azure ML endpoints with sub-second latency.
- **Observability**: Data quality checks, PII masking (GDPR), and comprehensive logging with Airflow orchestration.
- **Optimization**: Delta Lake Z-Ordering and partitioning for high-performance querying on >1TB datasets.

## Tech Stack
`Azure Data Factory` | `Databricks` | `Spark` | `Delta Lake` | `Python` | `PyTorch` | `scikit-learn` | `Azure ML` | `REST API` | `Kafka` | `Airflow`

## Project Structure
- `data/`: Schema definitions and sample datasets.
- `notebooks/`: Databricks/Jupyter notebooks for EDA and model prototyping.
- `ingestion/`: Kafka and Spark Streaming ingestion modules.
- `preprocessing/`: Feature engineering and signal processing logic.
- `models/`: ML model definitions and prediction services.
- `pipelines/`: Spark optimization scripts and Airflow DAGs.
- `deployment/`: Azure ML and REST API deployment configuration.
- `tests/`: Unit and integration tests for the pipeline.
- `web-app/`: (Current Root) React-based real-time observability dashboard.

## Getting Started
1. Install dependencies: `pip install -r requirements.txt`
2. Configure Azure credentials in `.env`.
3. Run the Spark job: `spark-submit pipelines/spark/delta_lake_optimizer.py`
4. Launch the dashboard to monitor live predictions.
