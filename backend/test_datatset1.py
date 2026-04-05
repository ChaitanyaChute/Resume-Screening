from datasets import load_dataset

print("Loading Dataset 1: brackozi/Resume...")
ds = load_dataset("brackozi/Resume")

print("\n--- STRUCTURE ---")
print(ds)

print("\n--- FIRST RESUME ---")
print(ds['train'][0])

print("\n--- COLUMN NAMES ---")
print(ds['train'].column_names)

print("\n--- TOTAL RESUMES ---")
print(len(ds['train']))