# Backend API Test

This file contains examples to test the API endpoints.

## Test 1: Health Check

```bash
curl http://localhost:8000/
```

Expected Response:
```json
{
  "status": "healthy",
  "service": "AyuRithm API",
  "version": "1.0.0",
  "nlp_method": "rule_based_extraction"
}
```

## Test 2: Extract Simple Allergies

```bash
curl -X POST http://localhost:8000/extract_allergies \
  -H "Content-Type: application/json" \
  -d "{\"text\": \"I am allergic to peanuts and dairy\"}"
```

Expected Response:
```json
{
  "extracted_allergens": ["Dairy", "Peanuts"],
  "original_text": "I am allergic to peanuts and dairy",
  "method": "pattern_matching"
}
```

## Test 3: Extract Indian Food Allergies

```bash
curl -X POST http://localhost:8000/extract_allergies \
  -H "Content-Type: application/json" \
  -d "{\"text\": \"I cannot eat chana dal and sesame seeds trigger reactions\"}"
```

Expected Response:
```json
{
  "extracted_allergens": ["Chana", "Dal", "Sesame"],
  "original_text": "I cannot eat chana dal and sesame seeds trigger reactions",
  "method": "pattern_matching"
}
```

## Test 4: Complex Sentence

```bash
curl -X POST http://localhost:8000/extract_allergies \
  -H "Content-Type: application/json" \
  -d "{\"text\": \"Sometimes strawberries and red wine cause issues\"}"
```

Expected Response:
```json
{
  "extracted_allergens": ["Strawberry", "Wine"],
  "original_text": "Sometimes strawberries and red wine cause issues",
  "method": "pattern_matching"
}
```

## Interactive Testing

Visit: **http://localhost:8000/docs**

This opens Swagger UI where you can:
1. See all available endpoints
2. Test requests directly in browser
3. View request/response schemas
4. Download OpenAPI specification

## Testing from React App

The React frontend automatically calls this API when you:
1. Complete the Prakriti test
2. Navigate to Diet & Allergy wizard
3. Type in the "Other allergy" text box
4. Click "Save & Continue"

Check browser console for:
```
🧠 Sending text to AI for allergy extraction...
✅ AI Extraction Result: {...}
```
