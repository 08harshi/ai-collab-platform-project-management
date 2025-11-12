# Arecanut Disease Detection - Setup Guide

## Project Overview
This is an AI-powered web application that detects diseases in arecanut plants using a Convolutional Neural Network (CNN). The system can identify 9 different classes including healthy and diseased states of leaves, nuts, and trunks.

## Project Structure
```
arecanut-diseases-detection-main/
├── api/                    # Backend (FastAPI + TensorFlow)
│   ├── main.py            # API server
│   └── install.txt        # Python dependencies
├── frontend/              # Frontend (React)
│   ├── src/
│   ├── public/
│   └── package.json
├── models/                # Pre-trained CNN model
│   └── 1/                # Model version 1
└── training/              # Training notebooks
```

## Prerequisites
- Python 3.8 or higher
- Node.js 22 (already available in sandbox)
- pip (Python package manager)

---

## Step-by-Step Setup Instructions

### STEP 1: Move Project to Working Directory
```bash
# Move the project to a cleaner location
mv /vercel/sandbox/uploads/arecanut-diseases-detection-main/arecanut-diseases-detection-main /vercel/sandbox/arecanut-disease-detection
cd /vercel/sandbox/arecanut-disease-detection
```

### STEP 2: Setup Backend (FastAPI + TensorFlow)

#### 2.1 Install pip (if not available)
```bash
# Check if pip is installed
python3 --version
python3 -m pip --version

# If pip is not installed, install it
curl https://bootstrap.pypa.io/get-pip.py -o get-pip.py
python3 get-pip.py
```

#### 2.2 Install Python Dependencies
```bash
cd /vercel/sandbox/arecanut-disease-detection/api

# Install required packages
pip3 install fastapi uvicorn python-multipart pillow tensorflow numpy
```

**Note**: The original requirements specify TensorFlow 2.5.0, but we'll use a compatible version available in the environment.

#### 2.3 Fix Model Path in main.py
The current code has a hardcoded Windows path. We need to update it:

**Original line 21:**
```python
MODEL = tf.keras.models.load_model("C:/Users/Admin/Desktop/models/1")
```

**Should be changed to:**
```python
MODEL = tf.keras.models.load_model("../models/1")
```

### STEP 3: Setup Frontend (React)

#### 3.1 Install Node Dependencies
```bash
cd /vercel/sandbox/arecanut-disease-detection/frontend

# Install all dependencies
npm install
```

This will install all required packages including:
- React and React DOM
- Material-UI components
- Axios (for API calls)
- React Router
- And other dependencies

### STEP 4: Start the Application

#### 4.1 Start Backend Server (Terminal 1)
```bash
cd /vercel/sandbox/arecanut-disease-detection/api
python3 main.py
```

The backend will start on: **http://localhost:8080**

#### 4.2 Start Frontend Server (Terminal 2)
```bash
cd /vercel/sandbox/arecanut-disease-detection/frontend
npm start
```

The frontend will start on: **http://localhost:3000**

### STEP 5: Test the Application

#### 5.1 Test Backend API
```bash
# Test if backend is alive
curl http://localhost:8080/ping
```

Expected response: `"Hello, I am alive"`

#### 5.2 Access Frontend
Open your browser and navigate to: **http://localhost:3000**

---

## How to Use the Application

1. **Upload Image**: Click on the upload area and select an image of an arecanut leaf, nut, or trunk
2. **Get Prediction**: The system will analyze the image and return:
   - Disease class (e.g., Mahali_Koleroga, Stem_bleeding, etc.)
   - Confidence score
   - Recommended treatment/medicine

## Disease Classes Detected

1. **Healthy_Leaf** - Healthy leaf condition
2. **Healthy_Nut** - Healthy nut condition
3. **Healthy_Trunk** - Healthy trunk condition
4. **Mahali_Koleroga** - Fungal disease
5. **Stem_bleeding** - Stem bleeding disease
6. **bud_borer** - Bud borer pest infestation
7. **healthy_foot** - Healthy foot/root condition
8. **stem cracking** - Stem cracking condition
9. **yellow leaf disease** - Yellow leaf disease

## Troubleshooting

### Issue 1: TensorFlow Installation Fails
```bash
# Try installing a specific compatible version
pip3 install tensorflow==2.13.0
```

### Issue 2: Model Not Found
- Ensure the `models/1` directory exists and contains the trained model files
- Check the path in `api/main.py` is correct (should be `../models/1`)

### Issue 3: Port Already in Use
```bash
# Backend - Change port in main.py (last line)
uvicorn.run(app, host="localhost", port=8081)  # Change 8080 to 8081

# Frontend - Set different port
PORT=3001 npm start
```

### Issue 4: CORS Errors
- Ensure backend is running before starting frontend
- Check that frontend URL is in the CORS origins list in `api/main.py`

---

## API Endpoints

### GET /ping
Health check endpoint
```bash
curl http://localhost:8080/ping
```

### POST /predict
Upload image for disease prediction
```bash
curl -X POST http://localhost:8080/predict \
  -F "file=@/path/to/image.jpg"
```

Response:
```json
{
  "class": "Mahali_Koleroga",
  "confidence": 0.95,
  "medicine": "Spray Bordeaux mixture (1%) or Copper Oxychloride (3 g/L)."
}
```

---

## Project Features

✅ **AI-Powered Detection**: Uses CNN model with 88.46% accuracy
✅ **9 Disease Classes**: Detects multiple disease types and healthy conditions
✅ **Treatment Recommendations**: Provides specific medicine/treatment for each disease
✅ **User-Friendly Interface**: React-based modern UI
✅ **Real-time Predictions**: Fast inference using TensorFlow
✅ **Image Upload**: Supports common image formats (JPG, PNG)

---

## Development Notes

- **Model Training**: The model was trained on 620 images with 80:20 train-test split
- **Image Size**: Model expects 256x256 RGB images
- **Framework**: TensorFlow/Keras for deep learning
- **Architecture**: 6 convolutional layers with max pooling

---

## Credits

Developed by students from Presidency University, Bengaluru:
- Prajwal A B
- Akash
- Kavyashree V Shetty
- Sushmashree P S

Supervised by: Dr. Yamanappa

---

## License
MIT License - See LICENSE file for details
