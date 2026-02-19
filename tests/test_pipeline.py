
import unittest
import numpy as np
from preprocessing.feature_engineer import FinancialFeatureEngineer

class TestPipeline(unittest.TestCase):
    def test_feature_creation(self):
        # Mock data
        import pandas as pd
        data = {
            'amount': np.random.rand(100) * 1000,
            'timestamp': pd.date_range('2023-01-01', periods=100, freq='H')
        }
        df = pd.DataFrame(data)
        
        engineer = FinancialFeatureEngineer(window_size=10)
        processed_df = engineer.create_features(df)
        
        self.assertIn('rolling_mean', processed_df.columns)
        self.assertEqual(len(processed_df), 100)

    def test_pii_masking(self):
        from preprocessing.feature_engineer import apply_pii_masking
        df = pd.DataFrame({'user': ['alice', 'bob']})
        masked_df = apply_pii_masking(df, 'user')
        self.assertNotEqual(masked_df['user'][0], 'alice')

if __name__ == '__main__':
    unittest.main()
