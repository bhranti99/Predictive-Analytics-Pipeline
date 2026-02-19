
# System Architecture

## 1. Data Ingestion Layer
- **Source**: External Financial APIs + Banking Core DBs.
- **Kafka**: Acts as the message broker for streaming data.
- **Azure Data Factory**: Handles batch ingestion from legacy SQL sources.

## 2. Processing Layer (Medallion Architecture)
- **Bronze**: Raw data stored in Delta Lake.
- **Silver**: Feature-engineered data (FFT, Temporal Drift).
- **Gold**: Aggregated metrics for dashboard consumption.

## 3. Intelligence Layer
- **Model**: LSTM Recurrent Neural Network.
- **Explainability**: SHAP values calculated in Databricks to explain anomaly scores.
- **Serving**: Azure Machine Learning Managed Endpoints.

## 4. Monitoring & Observability
- **Prometheus/Grafana**: System level metrics (CPU, RAM).
- **React Dashboard**: Business level metrics (Live Anomaly detection).
