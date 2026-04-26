# 🏦 Loan Status Prediction System

An end-to-end Machine Learning pipeline for predicting loan approval status using multiple models, MLflow tracking, and production-ready design.

---

## 🚀 Features

- Modular ML pipeline (OOP-based)
- Data preprocessing & feature engineering
- Handling missing values and categorical encoding
- Class imbalance handling using SMOTE
- Multiple model training:
  - Logistic Regression
  - Random Forest
  - SVM
  - XGBoost
- MLflow experiment tracking & model registry
- Model comparison using Accuracy, Precision, Recall, F1-score
- Cross-validation support
- Production-ready structure

---

## 📊 Model Performance

| Model | Accuracy | Precision | Recall | F1 Score |
|------|----------|----------|--------|----------|
| SVM (Scaled + SMOTE) | 0.8049 | 0.7961 | **0.9647** | **0.8723** |
| XGBoost | **0.8130** | **0.8444** | 0.8941 | 0.8686 |
| Random Forest | 0.7886 | 0.8315 | 0.8706 | 0.8506 |

### ✅ Selected Model for Production:
**XGBoost** (balanced performance with high precision and accuracy)

---

## 🧠 Key Design Decisions

- Used `StandardScaler` for distance-based models (SVM, Logistic Regression)
- Applied `SMOTE` to handle class imbalance
- Used `Imbalanced-learn Pipeline` to prevent data leakage
- Selected model based on F1-score + business context (precision vs recall tradeoff)
- MLflow used for experiment tracking and reproducibility

---

## 🏗️ Project Structure
pipeline/
│
├── data_loader.py
├── data_preprocessing.py
├── data_splitter.py
├── models.py
├── logger.py
├── train.py
│
├── Logs/
├── mlruns/

---

## ⚙️ Setup Instructions


### 1. Clone repository

git clone https://github.com/your-username/loan-status-prediction.git

cd loan-status-prediction

### 2. Create virtual environment

python -m venv venv
venv\Scripts\activate # Windows


### 3. Install dependencies

pip install -r requirements.txt


### 4. Run MLflow UI

mlflow ui


Access UI at:

http://127.0.0.1:5000


### 5. Run training pipeline

python -m pipeline.train


---

## 📦 Requirements

- Python 3.10+
- scikit-learn
- imbalanced-learn
- mlflow
- xgboost
- pandas
- numpy

---

## 🔮 Future Improvements

- FastAPI deployment for real-time predictions
- Docker containerization
- Airflow pipeline orchestration
- Hyperparameter tuning (Optuna)
- Model monitoring & drift detection

---

## 👨‍💻 Author

Nadun Sooriyaarachchi  
Undergraduate – University of Kelaniya  

---

## ⭐ If you found this useful, give it a star!
🚀 Bonus (recommended)

Create requirements.txt:

pip freeze > requirements.txt
