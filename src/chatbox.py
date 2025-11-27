import streamlit as st
import google.generativeai as genai
from api_key import api_key

# ---------------------------------------------------------
# 🔧 Configure Google Generative AI with your API key
# ---------------------------------------------------------
genai.configure(api_key=api_key)

# Model generation configuration
generation_config = {
    "temperature": 0.7,
    "top_p": 0.8,
    "top_k": 30,
    "max_output_tokens": 512,
    "response_mime_type": "text/plain",
}

# ---------------------------------------------------------
# 🏥 Streamlit Page Setup
# ---------------------------------------------------------
st.set_page_config(
    page_title="Health Analysis Chatbot",
    page_icon="🏥",
    layout="centered",
    initial_sidebar_state="expanded",
)

# ---------------------------------------------------------
# 🎨 CSS Styling
# ---------------------------------------------------------
st.markdown(
    """
    <style>
    * { color: #fff; }
    body {
        background-color: rgb(22,20,24);
        color: #eee;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
        margin: 0;
    }
    .stApp {
        background: linear-gradient(0deg, rgba(40,44,52,1) 0%, rgba(17,0,32,0.5) 100%);
        text-align: center;
    }
    .nft-card {
        max-width: 420px;
        margin: 2rem auto;
        background-color: rgba(40,44,52,0.85);
        border-radius: 1rem;
        box-shadow: 0 7px 20px 5px rgba(0,0,0,0.7);
        padding: 2rem;
        text-align: center;
    }
    .stButton>button {
        background-color: #ee83e5;
        color: #fff;
        padding: 0.6rem 1.5rem;
        border: none;
        border-radius: 0.5rem;
        cursor: pointer;
        transition: 0.3s;
    }
    .stButton>button:hover {
        background-color: #d673c3;
        box-shadow: 0 4px 15px rgba(238,131,229,0.5);
    }
    .bg {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 10rem;
        color: rgba(150, 72, 112, 0.1);
        font-weight: bold;
        z-index: -1;
    }
    </style>
    """,
    unsafe_allow_html=True,
)

# ---------------------------------------------------------
# 🧱 Background overlay text and header
# ---------------------------------------------------------
st.markdown('<div class="bg">Health</div>', unsafe_allow_html=True)
st.markdown('<div class="nft-card"><h2>💬 Health Analysis Chatbot</h2></div>', unsafe_allow_html=True)
st.write("Enter your symptoms to receive a **general health overview** (not medical advice).")

# ---------------------------------------------------------
# 🧠 Input section
# ---------------------------------------------------------
symptoms = st.text_input("Enter your symptoms (e.g., headache, nausea):")

if st.button("Analyze"):
    if not symptoms.strip():
        st.warning("⚠️ Please enter some symptoms before analyzing.")
    else:
        try:
            # 🧾 Prompt for the model
            prompt = f"""
            You are an AI health assistant. Based on the symptoms "{symptoms}", provide:

            1. Disease and Description — a short summary of possible conditions.
            2. Treatment — simple home or professional treatments.
            3. Medication — common over-the-counter options.
            4. Workout — light physical activities suitable for this condition.
            5. Diet — foods to eat and avoid.

            ⚠️ End with: "This is not medical advice. Consult a qualified doctor."
            """

            # ---------------------------------------------------------
            # 🧩 Use Gemini 2.0 Flash model (stable and supported)
            # ---------------------------------------------------------
            model = genai.GenerativeModel(
                model_name="models/gemini-2.0-flash",
                generation_config=generation_config,
            )

            with st.spinner("Analyzing your symptoms..."):
                response = model.generate_content([prompt])

            # ---------------------------------------------------------
            # ✅ Handle Gemini response safely
            # ---------------------------------------------------------
            if (
                hasattr(response, "candidates")
                and len(response.candidates) > 0
                and response.candidates[0].content.parts
            ):
                result_text = ""
                for part in response.candidates[0].content.parts:
                    if hasattr(part, "text"):
                        result_text += part.text

                result_text = result_text.strip()

                if result_text:
                    st.success("✅ Analysis Complete!")
                    st.markdown(result_text)
                else:
                    st.warning("⚠️ The AI did not return detailed content. Try again with more specific symptoms.")
            else:
                st.warning("⚠️ No valid response received. Please try different or clearer symptoms.")

        except Exception as e:
            st.error(f"❌ An error occurred: {e}")
