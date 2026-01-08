"""
AyuRithm Backend API
FastAPI server for AI-powered features like allergy extraction
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import re

# Initialize FastAPI
app = FastAPI(
    title="AyuRithm API",
    description="AI-powered backend for Ayurvedic health recommendations",
    version="1.0.0"
)

# CORS Middleware (Allow React frontend to call this API)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- DATA MODELS ---

class AllergyInput(BaseModel):
    text: str

class AllergyOutput(BaseModel):
    extracted_allergens: List[str]
    original_text: str
    method: str

# --- FOOD ALLERGEN DICTIONARY ---
FOOD_ALLERGENS = {
    # Dairy
    'milk', 'dairy', 'cheese', 'butter', 'yogurt', 'yoghurt', 'cream', 'paneer', 'ghee', 'curd',
    
    # Eggs
    'egg', 'eggs',
    
    # Nuts
    'peanut', 'peanuts', 'almond', 'almonds', 'walnut', 'walnuts', 'cashew', 'cashews',
    'hazelnut', 'hazelnuts', 'pistachio', 'pistachios', 'nut', 'nuts', 'badam',
    
    # Grains
    'wheat', 'gluten', 'bread', 'flour', 'atta', 'maida', 'rye', 'barley',
    
    # Soy
    'soy', 'soya', 'tofu', 'soybean', 'soybeans',
    
    # Seafood
    'fish', 'salmon', 'tuna', 'cod', 'shellfish', 'shrimp', 'crab', 'lobster', 
    'prawn', 'prawns', 'seafood',
    
    # Fruits/Berries
    'strawberry', 'strawberries', 'berry', 'berries', 'apple', 'apples', 
    'orange', 'oranges', 'banana', 'bananas', 'mango', 'mangoes',
    
    # Alcohol
    'wine', 'alcohol', 'beer', 'vodka', 'whiskey',
    
    # Legumes (Indian)
    'legume', 'legumes', 'dal', 'daal', 'pulse', 'pulses',
    'chickpea', 'chickpeas', 'chana', 'chole',
    'lentil', 'lentils', 'masoor', 'moong', 'urad', 'rajma', 'kidney beans',
    
    # Seeds
    'sesame', 'til', 'mustard', 'sarson', 'rai',
    
    # Vegetables
    'brinjal', 'baingan', 'eggplant', 'aubergine',
    'tomato', 'tomatoes', 'potato', 'potatoes', 'aloo',
    'onion', 'onions', 'garlic', 'lehsun',
    
    # Spices
    'spice', 'spices', 'chili', 'chilli', 'pepper', 'mirch',
    
    # Other common allergens
    'mushroom', 'mushrooms', 'corn', 'maize'
}

# --- ROUTES ---

@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "AyuRithm API",
        "version": "1.0.0",
        "nlp_method": "rule_based_extraction"
    }

@app.post("/extract_allergies", response_model=AllergyOutput)
async def extract_allergies(data: AllergyInput):
    """
    Uses pattern matching to extract food items from free text.
    
    Example input: "I am allergic to strawberries and sometimes red wine"
    Example output: ["strawberries", "wine"]
    
    Args:
        data: AllergyInput with text field
        
    Returns:
        AllergyOutput with extracted allergens list
    """
    
    if not data.text or len(data.text.strip()) == 0:
        return AllergyOutput(
            extracted_allergens=[],
            original_text=data.text,
            method="empty_input"
        )
    
    # Convert to lowercase for matching
    text_lower = data.text.lower()
    
    # Remove common filler words to improve matching
    text_clean = re.sub(r'\b(am|is|are|was|were|be|been|being|have|has|had|do|does|did|will|would|should|could|may|might|must|can|the|a|an|to|of|in|on|at|for|with|by|from|about|as|into|through|during|before|after|above|below|between|under|over|again|further|then|once|here|there|when|where|why|how|all|both|each|few|more|most|other|some|such|no|nor|not|only|own|same|so|than|too|very|i|me|my|myself|we|our|ours|ourselves|you|your|yours|yourself|yourselves|he|him|his|himself|she|her|hers|herself|it|its|itself|they|them|their|theirs|themselves|what|which|who|whom|this|that|these|those)\b', ' ', text_lower)
    
    # Extract potential allergens
    found_allergens = set()
    
    # Method 1: Direct keyword matching
    for allergen in FOOD_ALLERGENS:
        # Create pattern that matches word boundaries
        pattern = r'\b' + re.escape(allergen) + r's?\b'  # Match singular and plural
        if re.search(pattern, text_lower):
            found_allergens.add(allergen.capitalize())
    
    # Method 2: Extract quoted words (user might put allergens in quotes)
    quoted = re.findall(r'"([^"]+)"', data.text)
    quoted.extend(re.findall(r"'([^']+)'", data.text))
    for item in quoted:
        if len(item.strip()) > 2:
            found_allergens.add(item.strip().capitalize())
    
    # Method 3: Extract words after common trigger phrases
    trigger_patterns = [
        r'allergic to (\w+)',
        r'allergy to (\w+)',
        r'intolerant to (\w+)',
        r'intolerance to (\w+)',
        r"can't eat (\w+)",
        r"cannot eat (\w+)",
        r'avoid (\w+)',
        r'sensitive to (\w+)',
    ]
    
    for pattern in trigger_patterns:
        matches = re.findall(pattern, text_lower)
        for match in matches:
            if match in FOOD_ALLERGENS:
                found_allergens.add(match.capitalize())
    
    # Convert to list and sort
    allergen_list = sorted(list(found_allergens))
    
    # If no allergens found, return the original text as a single item
    if len(allergen_list) == 0 and len(data.text.strip()) > 0:
        # Try to extract any food-like words (capitalized or after "to")
        words = re.findall(r'\b[A-Z][a-z]+\b', data.text)
        if words:
            allergen_list = list(set(words))
            method = "capitalized_words_fallback"
        else:
            allergen_list = [data.text.strip().capitalize()]
            method = "raw_text_fallback"
    else:
        method = "pattern_matching"
    
    return AllergyOutput(
        extracted_allergens=allergen_list,
        original_text=data.text,
        method=method
    )

@app.get("/health")
async def health_check():
    """Detailed health check"""
    return {
        "status": "healthy",
        "extraction_method": "rule_based_pattern_matching",
        "supported_allergens": len(FOOD_ALLERGENS),
        "endpoints": {
            "root": "/",
            "extract_allergies": "/extract_allergies (POST)",
            "health": "/health",
            "docs": "/docs"
        }
    }

# --- MAIN ---
if __name__ == "__main__":
    import uvicorn
    print("🚀 Starting AyuRithm Backend API...")
    print("🔍 Using rule-based allergy extraction (no ML dependencies)")
    print("🌐 API will be available at: http://localhost:8000")
    print("📖 API Docs available at: http://localhost:8000/docs")
    
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

# --- DATA MODELS ---

class AllergyInput(BaseModel):
    text: str

class AllergyOutput(BaseModel):
    extracted_allergens: List[str]
    original_text: str
    method: str

# --- ROUTES ---

@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "AyuRithm API",
        "version": "1.0.0",
        "nlp_loaded": nlp is not None
    }

@app.post("/extract_allergies", response_model=AllergyOutput)
async def extract_allergies(data: AllergyInput):
    """
    Uses NLP to extract food items from free text.
    
    Example input: "I am allergic to strawberries and sometimes red wine"
    Example output: ["strawberries", "red wine"]
    
    Args:
        data: AllergyInput with text field
        
    Returns:
        AllergyOutput with extracted allergens list
    """
    
    if not nlp:
        raise HTTPException(
            status_code=500, 
            detail="NLP model not loaded. Please install spaCy model."
        )
    
    if not data.text or len(data.text.strip()) == 0:
        return AllergyOutput(
            extracted_allergens=[],
            original_text=data.text,
            method="empty_input"
        )
    
    # Process text with spaCy
    doc = nlp(data.text.lower())
    
    potential_allergens = []
    
    # Common food-related words (expanded list)
    food_keywords = {
        'milk', 'dairy', 'cheese', 'butter', 'yogurt', 'cream',
        'egg', 'eggs',
        'peanut', 'peanuts', 'almond', 'almonds', 'walnut', 'walnuts', 'cashew', 'cashews', 'nut', 'nuts',
        'wheat', 'gluten', 'bread', 'flour',
        'soy', 'soya', 'tofu',
        'fish', 'salmon', 'tuna', 'cod',
        'shellfish', 'shrimp', 'crab', 'lobster', 'prawn', 'prawns',
        'strawberry', 'strawberries', 'berry', 'berries',
        'wine', 'alcohol', 'beer',
        'legume', 'legumes', 'dal', 'pulse', 'pulses',
        'chickpea', 'chickpeas', 'chana',
        'lentil', 'lentils', 'masoor',
        'urad', 'moong', 'rajma',
        'sesame', 'til',
        'mustard', 'sarson',
        'brinjal', 'baingan', 'eggplant',
        'tomato', 'tomatoes',
        'potato', 'potatoes',
        'onion', 'onions', 'garlic',
        'spice', 'spices', 'chili', 'pepper'
    }
    
    # Method 1: Extract noun chunks that might be food items
    for chunk in doc.noun_chunks:
        chunk_text = chunk.text.strip()
        
        # Check if chunk contains food keywords
        chunk_words = set(chunk_text.split())
        if chunk_words & food_keywords:  # Intersection
            if chunk_text not in potential_allergens:
                potential_allergens.append(chunk_text)
    
    # Method 2: Extract individual food keywords
    for token in doc:
        if token.lemma_ in food_keywords and token.pos_ in ["NOUN", "PROPN"]:
            word = token.text.strip()
            if word not in potential_allergens and len(word) > 2:
                potential_allergens.append(word)
    
    # Method 3: Look for patterns like "allergic to X" or "can't eat Y"
    allergy_patterns = []
    for i, token in enumerate(doc):
        if token.lemma_ in ['allergic', 'allergy', 'intolerant', 'intolerance']:
            # Look ahead for food items
            for j in range(i+1, min(i+6, len(doc))):
                if doc[j].lemma_ in food_keywords:
                    allergy_patterns.append(doc[j].text)
    
    potential_allergens.extend(allergy_patterns)
    
    # Remove duplicates and clean up
    unique_allergens = []
    seen = set()
    for allergen in potential_allergens:
        cleaned = allergen.strip().lower()
        if cleaned not in seen and len(cleaned) > 1:
            seen.add(cleaned)
            # Capitalize first letter for display
            unique_allergens.append(allergen.strip().capitalize())
    
    # If no allergens found, return the original text as a single item
    # (better than returning nothing)
    if len(unique_allergens) == 0 and len(data.text.strip()) > 0:
        unique_allergens = [data.text.strip().capitalize()]
        method = "raw_text_fallback"
    else:
        method = "nlp_extraction"
    
    return AllergyOutput(
        extracted_allergens=unique_allergens,
        original_text=data.text,
        method=method
    )

@app.get("/health")
async def health_check():
    """Detailed health check with NLP model status"""
    return {
        "status": "healthy",
        "nlp_model": "en_core_web_sm" if nlp else "not_loaded",
        "nlp_ready": nlp is not None,
        "endpoints": {
            "root": "/",
            "extract_allergies": "/extract_allergies (POST)",
            "health": "/health",
            "docs": "/docs"
        }
    }

# --- MAIN ---
if __name__ == "__main__":
    import uvicorn
    print("🚀 Starting AyuRithm Backend API...")
    print("📚 Make sure spaCy model is installed: python -m spacy download en_core_web_sm")
    print("🌐 API will be available at: http://localhost:8000")
    print("📖 API Docs available at: http://localhost:8000/docs")
    
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)
