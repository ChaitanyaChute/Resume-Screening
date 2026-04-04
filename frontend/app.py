import streamlit as st
from app.pipeline.pipeline import run_pipeline

st.title("AI Resume Screening Assistant")

jd = st.text_area("Enter Job Description")

if st.button("Screen Candidates"):
    results = run_pipeline(jd)

    for r in results:
        st.subheader(r["name"])
        st.write(r["analysis"])