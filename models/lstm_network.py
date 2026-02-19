
import torch
import torch.nn as nn

class FinanceLSTM(nn.Module):
    def __init__(self, input_size, hidden_size, num_layers, output_size):
        super(FinanceLSTM, self).__init__()
        self.hidden_size = hidden_size
        self.num_layers = num_layers
        
        self.lstm = nn.LSTM(input_size, hidden_size, num_layers, batch_first=True)
        self.fc = nn.Linear(hidden_size, output_size)
        self.dropout = nn.Dropout(0.2)
        
    def forward(self, x):
        # Initial hidden states
        h0 = torch.zeros(self.num_layers, x.size(0), self.hidden_size).to(x.device)
        c0 = torch.zeros(self.num_layers, x.size(0), self.hidden_size).to(x.device)
        
        # Forward propagate LSTM
        out, _ = self.lstm(x, (h0, c0))
        
        # Decode the hidden state of the last time step
        out = self.fc(self.dropout(out[:, -1, :]))
        return out

def detect_anomaly(actual, predicted, threshold=2.5):
    """Z-score based anomaly detection on prediction residuals"""
    error = np.abs(actual - predicted)
    mean_error = np.mean(error)
    std_error = np.std(error)
    
    z_score = (error - mean_error) / (std_error + 1e-6)
    return z_score > threshold
