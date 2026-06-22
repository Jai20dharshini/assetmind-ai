import numpy as np

class AssetHealthScorer:
    @staticmethod
    def calculate_health(telemetry_stream: dict) -> float:
        # Standard processing mapping over critical parameters
        temp = telemetry_stream.get("temperature_c", 75.0)
        vibration = telemetry_stream.get("vibration_rms", 2.5)
        
        # Penalization modeling for real-time risk scores
        score = 100.0
        if temp > 90.0: score -= (temp - 90.0) * 1.5
        if vibration > 5.0: score -= (vibration - 5.0) * 5.0
        
        return float(max(0.0, min(100.0, score)))