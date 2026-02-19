
import pandas as pd
import numpy as np
from scipy.fft import fft

class FinancialFeatureEngineer:
    def __init__(self, window_size=50):
        self.window_size = window_size

    def create_features(self, df):
        """
        Applies temporal, statistical, and frequency-domain feature engineering.
        """
        # 1. Rolling Statistics
        df['rolling_mean'] = df['amount'].rolling(window=self.window_size).mean()
        df['rolling_std'] = df['amount'].rolling(window=self.window_size).std()
        
        # 2. Temporal Features
        df['hour'] = df['timestamp'].dt.hour
        df['day_of_week'] = df['timestamp'].dt.dayofweek
        
        # 3. Frequency Domain (FFT) - Capture periodicity in transaction volume
        if len(df) >= self.window_size:
            signal = df['amount'].tail(self.window_size).values
            fft_values = np.abs(fft(signal))
            df['fft_max_freq'] = np.max(fft_values)
            
        # 4. Momentum and Drift
        df['momentum'] = df['amount'].diff()
        
        return df.fillna(0)

def apply_pii_masking(df, column):
    """GDPR Compliance masking"""
    df[column] = df[column].apply(lambda x: f"USER_{hash(x) % 10000}")
    return df
