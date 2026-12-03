"""Create local teaching CSVs from installed statistical packages."""
import argparse
p = argparse.ArgumentParser()
p.add_argument("dataset", choices=["diabetes", "heart"])
a = p.parse_args()
if a.dataset == "diabetes":
    from sklearn.datasets import load_diabetes
    data = load_diabetes(as_frame=True, scaled=False).frame.rename(columns={"target":"progression"})
    data["sex"] = data["sex"].astype(int)
else:
    import statsmodels.api as sm
    data = sm.datasets.heart.load_pandas().data
data.to_csv(a.dataset + ".csv", index=False)
print("Saved", a.dataset + ".csv")
