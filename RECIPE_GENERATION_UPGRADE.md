# Recipe Generation System Upgrade

## Overview
The recipe generation system has been upgraded to integrate Computer Vision capabilities with Google Gemini AI, replacing the previous Spoonacular API integration.

## New Features

### 1. Image Upload & Ingredient Detection
- **Image Upload**: Users can upload images of their ingredients (JPG, PNG, JPEG)
- **Computer Vision**: Gemini Vision API analyzes uploaded images to detect ingredients
- **Auto-fill**: Detected ingredients automatically populate the text input field
- **Image Preview**: Shows a preview of the uploaded image with option to remove

### 2. Enhanced Recipe Generation
- **Gemini AI Integration**: Uses Google Gemini AI for intelligent recipe generation
- **Structured Output**: Recipes include detailed information:
  - Recipe name and description
  - Ingredient list with quantities and units
  - Step-by-step cooking instructions
  - Cook time, prep time, and total time
  - Number of servings and difficulty level
  - Cuisine type and tags
  - Nutrition facts (calories, protein, carbs, fat, fiber)

### 3. Improved UI/UX
- **Dual Input Methods**: Support for both image upload and manual text input
- **Loading States**: Clear feedback during ingredient detection and recipe generation
- **Error Handling**: Comprehensive error handling for all operations
- **Responsive Design**: Mobile-friendly interface with modern styling
- **Visual Recipe Display**: Beautiful card layout for generated recipes

## Technical Implementation

### API Routes
1. **`/api/recipes/generate`** - Main recipe generation endpoint
   - Accepts ingredients text and optional image data
   - Uses Gemini AI (gemini-1.5-flash-001) for recipe generation
   - Returns structured recipe data

2. **`/api/recipes/detect-ingredients`** - Ingredient detection from images
   - Accepts base64 image data with MIME type
   - Uses Gemini Vision API (gemini-1.5-flash-001) for ingredient analysis
   - Returns comma-separated ingredient list

### Dependencies
- `@google/generative-ai@latest` - Google Gemini AI SDK (latest version)
- Existing Next.js, React, and TailwindCSS setup

### API Configuration
- Uses Google Gemini v1 API endpoint (not v1beta)
- Model: `gemini-1.5-flash-001` (stable version)
- Proper error handling for API responses

### Image Support
- Supports JPG, PNG, JPEG image formats
- Automatic MIME type detection and handling
- Base64 encoding with proper inlineData format

## Setup Instructions

### 1. Environment Variables
Create a `.env.local` file in the project root with:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Get your Gemini API key from: https://makersuite.google.com/app/apikey

### 2. Installation
The required package is already installed:
```bash
npm install @google/generative-ai
```

### 3. Usage
1. Navigate to `/recipe-generation`
2. Either:
   - Upload an image of ingredients and click "Detect Ingredients"
   - Manually enter ingredients in the text field
3. Click "Generate Recipe" to create a custom recipe
4. View the detailed recipe with ingredients, instructions, and nutrition facts

## File Structure
```
app/
├── api/
│   └── recipes/
│       ├── generate/
│       │   └── route.js          # Main recipe generation API
│       └── detect-ingredients/
│           └── route.js          # Ingredient detection API
└── recipe-generation/
    └── page.jsx                  # Updated UI with image upload
```

## Features Maintained
- **Backward Compatibility**: Existing text-based recipe generation still works
- **Legacy Support**: Old Spoonacular integration remains available as fallback
- **Ingredient Tags**: Quick ingredient selection buttons still available
- **Responsive Design**: Mobile-friendly interface maintained

## Error Handling
- File type validation (JPG, PNG, JPEG only)
- File size validation (max 5MB)
- API error handling with user-friendly messages
- Loading states for all async operations
- Graceful fallbacks for missing API keys

## Future Enhancements
- Recipe saving to user accounts
- Recipe sharing functionality
- Dietary preference integration
- Cooking timer integration
- Shopping list generation
- Recipe rating and reviews
