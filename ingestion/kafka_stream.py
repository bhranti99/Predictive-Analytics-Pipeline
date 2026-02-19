
from pyspark.sql import SparkSession
from pyspark.sql.functions import from_json, col
from pyspark.sql.types import StructType, StringType, DoubleType, TimestampType

def start_ingestion():
    spark = SparkSession.builder \
        .appName("FinPulseIngestion") \
        .getOrCreate()

    # Define schema for financial transaction data
    schema = StructType() \
        .add("transaction_id", StringType()) \
        .add("amount", DoubleType()) \
        .add("timestamp", TimestampType()) \
        .add("user_id", StringType())

    # Read from Kafka
    df = spark \
        .readStream \
        .format("kafka") \
        .option("kafka.bootstrap.servers", "localhost:9092") \
        .option("subscribe", "financial-transactions") \
        .load()

    # Parse JSON data
    parsed_df = df.selectExpr("CAST(value AS STRING)") \
        .select(from_json(col("value"), schema).alias("data")) \
        .select("data.*")

    # Write to Delta Lake
    query = parsed_df.writeStream \
        .format("delta") \
        .outputMode("append") \
        .option("checkpointLocation", "/mnt/delta/_checkpoints/transactions") \
        .start("/mnt/delta/raw/transactions")

    query.awaitTermination()

if __name__ == "__main__":
    start_ingestion()
