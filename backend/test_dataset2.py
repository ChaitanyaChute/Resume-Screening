from datasets import load_dataset

print("Loading Dataset 2: cnamuangtoun/resume-job-description-fit...")
ds = load_dataset("cnamuangtoun/resume-job-description-fit")

print("\n--- STRUCTURE ---")
print(ds)

print("\n--- FIRST ENTRY ---")
print(ds['train'][0])

print("\n--- COLUMN NAMES ---")
print(ds['train'].column_names)

print("\n--- TOTAL ENTRIES ---")
print(len(ds['train']))