import streamlit as st
from pathlib import Path
import google.generativeai as genai
from api_key import api_key
import time

# -------------------------------------------------------------
# ✅ Configure Gemini API
# -------------------------------------------------------------
genai.configure(api_key=api_key)

# Model configuration
generation_config = {
    "temperature": 0.9,
    "top_p": 0.95,
    "top_k": 40,
    "max_output_tokens": 8192,
    "response_mime_type": "text/plain",
}

safety_settings = [
    {"category": "HARM_CATEGORY_HARASSMENT", "threshold": "BLOCK_MEDIUM_AND_ABOVE"},
    {"category": "HARM_CATEGORY_HATE_SPEECH", "threshold": "BLOCK_MEDIUM_AND_ABOVE"},
    {"category": "HARM_CATEGORY_SEXUALLY_EXPLICIT", "threshold": "BLOCK_MEDIUM_AND_ABOVE"},
    {"category": "HARM_CATEGORY_DANGEROUS_CONTENT", "threshold": "BLOCK_MEDIUM_AND_ABOVE"},
]

# System prompt
system_prompt = """You are an advanced AI medical assistant.

Your responsibilities include:
1. **Detailed Analysis:** Carefully analyze the uploaded medical image for possible abnormalities.
2. **Findings Report:** List visible conditions or signs of disease.
3. **Recommendations:** Suggest further tests or next steps.
4. **Treatment Suggestions:** Recommend basic interventions if relevant.

Rules:
- Only respond if the image relates to human health.
- If the image is unclear, mention: 'Unable to determine based on provided image.'
- Always include: 'Consult a doctor before making any medical decisions.'
"""

# -------------------------------------------------------------
# ✅ Streamlit Page Configuration
# -------------------------------------------------------------
st.set_page_config(
    page_title="VitalImage Analytics",
    page_icon="🩺",
    layout="wide",
    initial_sidebar_state="expanded",
)

# Custom CSS
st.markdown("""
    <style>
        body { background: linear-gradient(145deg, #141e30, #243b55); color: white; }
        .stApp { background: linear-gradient(145deg, #141e30, #243b55); }
        .typing {
            font-size: 2.5rem; font-weight: bold; color: white;
            border-right: 4px solid white; white-space: nowrap;
            overflow: hidden; display: inline-block;
            animation: typing 4s steps(40, end), blink 0.75s step-end infinite;
        }
        @keyframes typing { from { width: 0 } to { width: 100% } }
        @keyframes blink { 50% { border-color: transparent } }
        .stButton > button {
            background-color: #ff5e7a; color: white; border: none;
            padding: 0.7rem 1.2rem; border-radius: 8px;
            transition: all 0.3s ease;
        }
        .stButton > button:hover {
            background-color: #d673c3;
            box-shadow: 0 4px 15px rgba(238,131,229,0.5);
        }
        h1, h2, h3, h4, h5, h6, p, label, li { color: #fff !important; }
    </style>
""", unsafe_allow_html=True)

# -------------------------------------------------------------
# ✅ UI Section
# -------------------------------------------------------------
st.markdown('<div class="typing">VitalImage Analytics - AI Medical Insights</div>', unsafe_allow_html=True)
st.title("Welcome to VitalImage Analytics")
st.subheader("Empowering healthcare through AI-driven insights into medical images")

uploaded_file = st.file_uploader("Upload a medical image (PNG, JPG, JPEG):", type=["png", "jpg", "jpeg"])
if uploaded_file:
    st.image(uploaded_file, caption="Uploaded Medical Image", use_column_width=False, width=300)

# -------------------------------------------------------------
# ✅ Processing Section
# -------------------------------------------------------------
if st.button("Generate Analysis"):
    if uploaded_file:
        try:
            image_data = uploaded_file.getvalue()

            # ✅ Build prompt (text first, then image)
            prompt_parts = [
                system_prompt,
                {"mime_type": uploaded_file.type, "data": image_data}
            ]

            # ✅ Use the correct model from your list
            model = genai.GenerativeModel(
                model_name="models/gemini-2.5-flash",
                generation_config=generation_config,
                safety_settings=safety_settings
            )

            with st.spinner("🧠 Analyzing medical image... please wait"):
                response = model.generate_content(prompt_parts)

            if response and hasattr(response, "text") and response.text.strip():
                st.success("✅ Analysis generated successfully!")
                st.markdown("### 🩺 Detailed Analysis")
                st.markdown(response.text)
            else:
                st.error("❌ Failed to generate a meaningful analysis. Try a clearer image.")

        except Exception as e:
            st.error(f"⚠️ Error generating analysis: {str(e)}")

    else:
        st.warning("⚠️ Please upload an image first.")
