"""Streamlit Community Cloud entrypoint.

Serves the pre-built React/Three.js portfolio (streamlit_build/index.html,
produced by `npm run build:streamlit`) full-screen inside the Streamlit page.
"""
from pathlib import Path

import streamlit as st

st.set_page_config(
    page_title="Prachika Agarwal",
    page_icon="🦊",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# Hide Streamlit chrome and stretch the component iframe over the whole viewport.
st.markdown(
    """
    <style>
      header, footer, #MainMenu, [data-testid="stToolbar"],
      [data-testid="stDecoration"], [data-testid="stStatusWidget"] {display: none !important;}
      .block-container, [data-testid="stMainBlockContainer"] {padding: 0 !important; max-width: 100% !important;}
      iframe {
        position: fixed; inset: 0;
        width: 100vw !important; height: 100vh !important;
        border: none; z-index: 999;
      }
    </style>
    """,
    unsafe_allow_html=True,
)

BUILD = Path(__file__).parent / "streamlit_build" / "index.html"


if not BUILD.exists():
    st.error("streamlit_build/index.html is missing. Run `npm run build:streamlit` and commit the result.")
else:
    st.iframe(BUILD, height=900)
