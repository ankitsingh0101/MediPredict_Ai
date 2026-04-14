import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import pickle
import os

# create model folder
os.makedirs("model", exist_ok=True)

# load dataset
df = pd.read_csv("data/Training.csv")

# split features and target
X = df.drop("prognosis", axis=1)
y = df["prognosis"]

# train model
model = RandomForestClassifier(n_estimators=100)
model.fit(X, y)

# save model
pickle.dump(model, open("model/model.pkl", "wb"))

# save column names (VERY IMPORTANT)
pickle.dump(X.columns.tolist(), open("model/columns.pkl", "wb"))

print("Model trained successfully on real dataset!")