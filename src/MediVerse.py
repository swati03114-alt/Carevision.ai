import streamlit as st
import google.generativeai as genai
from api_key import api_key

# Configure Generative AI
genai.configure(api_key=api_key)

# Model generation config
generation_config = {
    "temperature": 0.7,
    "top_p": 0.8,
    "top_k": 30,
    "max_output_tokens": 1024,
    "response_mime_type": "text/plain",
}

# Streamlit page setup
st.set_page_config(
    page_title="Medicine Info",
    page_icon="💊",
    layout="centered",
    initial_sidebar_state="expanded",
)

# --- CSS Styling ---
st.markdown(
    """
    <style>
    * { color: #fff; }
    body { background-color: rgb(22,20,24); color: #eee; }
    .stApp {
        background: linear-gradient(0deg, rgba(40,44,52,1) 0%, rgba(17,0,32,0.5) 100%);
        text-align: center;
    }
    .stButton>button {
        background-color: #ee83e5;
        color: #fff;
        border: none;
        border-radius: 0.5rem;
        padding: 0.6rem 1.5rem;
        transition: 0.3s;
    }
    .stButton>button:hover {
        background-color: #d673c3;
        box-shadow: 0 4px 15px rgba(238,131,229,0.5);
    }
    .nft-card {
        max-width: 400px;
        margin: 2rem auto;
        background-color: rgba(40,44,52,0.85);
        border-radius: 1rem;
        box-shadow: 0 7px 20px 5px rgba(0,0,0,0.7);
        padding: 2rem;
    }
    </style>
    """,
    unsafe_allow_html=True,
)

st.markdown('<div class="nft-card"><h2>💊 Medicine Info</h2></div>', unsafe_allow_html=True)
st.write("Enter the name of the medicine to get **general educational information** (not medical advice).")

medicine_name = st.text_input("Enter Medicine Name:")
if st.button("Get Info") and medicine_name:
    try:
        prompt = f"""
        Provide general educational information about the medicine '{medicine_name}'.
        Include these sections:
        1. Description — What it is and what it's used for.
        2. Advantages — Key benefits and effectiveness.
        3. Disadvantages — Common side effects or risks.
        4. Recommended Times — Typical times or conditions for use.
        Always include a disclaimer: "Consult a healthcare professional before use."
        """

        model = genai.GenerativeModel(
            model_name="models/gemini-2.5-flash",  # faster + stable
            generation_config=generation_config,
        )

        with st.spinner("Generating medicine information..."):
            response = model.generate_content([prompt])

        # ✅ SAFETY CHECK for valid text parts
        if (
            hasattr(response, "candidates")
            and len(response.candidates) > 0
            and response.candidates[0].content.parts
        ):
            raw_text = ""
            for part in response.candidates[0].content.parts:
                if hasattr(part, "text"):
                    raw_text += part.text

            raw_text = raw_text.strip()

            if raw_text:
                st.success("✅ Information retrieved successfully!")
                st.markdown(raw_text)
            else:
                st.warning("⚠️ The AI could not generate content. Try another medicine name.")
        else:
            st.warning("⚠️ No valid content returned. Try a simpler or more general medicine name.")

    except Exception as e:
        st.error(f"❌ An error occurred: {e}")
