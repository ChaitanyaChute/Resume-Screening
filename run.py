from app.pipeline.pipeline import run_pipeline

if __name__ == "__main__":
    jd = input("Enter job description: ")
    run_pipeline(jd)