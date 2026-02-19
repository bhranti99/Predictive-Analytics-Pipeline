
from airflow import DAG
from airflow.operators.python import PythonOperator
from datetime import datetime, timedelta

default_args = {
    'owner': 'data_eng',
    'depends_on_past': False,
    'start_date': datetime(2023, 1, 1),
    'retries': 2,
    'retry_delay': timedelta(minutes=5),
}

def trigger_databricks_job():
    # Logic to trigger Databricks ETL job via API
    print("Triggering Databricks Spark Job...")

def run_ml_inference():
    # Logic to call Azure ML Endpoint
    print("Running batch ML inference...")

with DAG('finance_predictive_pipeline', default_args=default_args, schedule_interval='@hourly') as dag:
    
    etl_task = PythonOperator(
        task_id='run_etl_spark',
        python_callable=trigger_databricks_job
    )

    inference_task = PythonOperator(
        task_id='batch_inference',
        python_callable=run_ml_inference
    )

    etl_task >> inference_task
