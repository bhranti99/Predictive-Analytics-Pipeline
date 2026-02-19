
from delta.tables import DeltaTable
from pyspark.sql import SparkSession

def optimize_delta_table(table_path):
    spark = SparkSession.builder \
        .appName("DeltaOptimizer") \
        .config("spark.sql.extensions", "io.delta.sql.DeltaSparkSessionExtension") \
        .getOrCreate()

    print(f"Optimizing table at {table_path}...")
    
    delta_table = DeltaTable.forPath(spark, table_path)
    
    # 1. Z-Ordering for faster queries on common filter columns
    delta_table.optimize().zOrder("timestamp", "user_id").executeCompaction()
    
    # 2. Vacuum old snapshots to save storage (older than 7 days)
    delta_table.vacuum(168)
    
    print("Optimization Complete.")

if __name__ == "__main__":
    optimize_delta_table("/mnt/delta/raw/transactions")
