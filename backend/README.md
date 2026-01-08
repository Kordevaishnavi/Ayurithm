# AyuRithm Python Backend

This FastAPI server provides AI-powered features for the AyuRithm application.

## Features

- **Allergy Extraction**: Uses rule-based pattern matching to extract food allergens from free text
- **CORS Enabled**: Allows React frontend to communicate
- **Auto-reload**: Development mode with hot reload
- **No ML Dependencies**: Works out of the box without spaCy/TensorFlow installation

## Setup

### 1. Create Virtual Environment

```bash
# Navigate to backend folder
cd backend

# Create virtual environment
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Run Server

```bash
python main.py
```

Server will start at: **http://localhost:8000**

## API Endpoints

### `GET /`
Health check endpoint

### `POST /extract_allergies`
Extract food allergens from text using pattern matching

**Request:**
```json
{
  "text": "I am allergic to strawberries and peanuts"
}
```

**Response:**
```json
{
  "extracted_allergens": ["Peanuts", "Strawberries"],
  "original_text": "I am allergic to strawberries and peanuts",
  "method": "pattern_matching"
}
```

### `GET /health`
Detailed health check with model status

### `GET /docs`
Interactive API documentation (Swagger UI)

## Development

The API uses:
- **FastAPI** - Modern Python web framework
- **Pattern Matching** - Rule-based extraction with 100+ food keywords
- **Uvicorn** - Lightning-fast ASGI server

## Supported Allergens

The system recognizes 100+ food items including:
- **Dairy**: milk, cheese, butter, yogurt, paneer, ghee
- **Nuts**: peanuts, almonds, walnuts, cashews
- **Grains**: wheat, gluten, flour
- **Seafood**: fish, shellfish, prawns
- **Indian Foods**: dal, chana, masoor, til, sarson
- **And many more...**

## Testing

Visit http://localhost:8000/docs for interactive API testing interface.

## Production Deployment

For production, consider:
- Using Gunicorn with Uvicorn workers
- Setting up environment variables
- Enabling HTTPS
- Rate limiting
- Authentication/Authorization

## Troubleshooting

**Port 8000 already in use:**
```bash
# Change port in main.py:
uvicorn.run("main:app", host="0.0.0.0", port=8001)
```

**CORS errors:**
Check `allow_origins` in main.py matches your React app URL.

## Why Not spaCy?

We initially planned to use spaCy NLP, but encountered Python 3.12 compatibility issues. The rule-based approach:
- ✅ Works immediately without model downloads
- ✅ No dependency conflicts
- ✅ Fast and efficient
- ✅ Easily customizable
- ✅ Covers 100+ food allergens
